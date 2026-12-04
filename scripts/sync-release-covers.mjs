#!/usr/bin/env node
/* Подтягивает обложки всех релизов для блока «Для кого мы работаем?» (Distribution).

   Вход: файл со списком UPC (по одному в строке; можно CSV — берётся первая колонка). Список выгружается из key-ecosystem:
     psql "$DATABASE_URL" -At -c "SELECT upc FROM release WHERE upc IS NOT NULL ORDER BY created_at" > upcs.txt
   Для каждого UPC: Deezer API /album/upc:{upc} → обложка (cover_big) → webp 480px в public/deck/img/releases/NNN.webp.
   Итог перезаписывает src/content/releases.ts (src, title, artist). Релизы, которых нет в Deezer, пропускаются и выводятся списком.

   Запуск:  node scripts/sync-release-covers.mjs upcs.txt            (или  npm run covers:sync -- upcs.txt)
   Опции:   --max=200   ограничить число обложек;   DEEZER_API=...  подменить адрес API (для тестов).
   Обложки отдаёт CDN Deezer (https, *.dzcdn.net); других адресов скрипт не принимает. Лимит Deezer — 50 запросов за 5 секунд, пауза 150 мс. */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const API = process.env.DEEZER_API || 'https://api.deezer.com';
const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith('--'));
const max = Number((args.find((a) => a.startsWith('--max=')) || '').split('=')[1]) || Infinity;
if (!file) {
  console.error('Укажите файл со списком UPC: node scripts/sync-release-covers.mjs upcs.txt');
  process.exit(1);
}

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const outDir = path.join(root, 'public/deck/img/releases');
const CDN = /^https:\/\/[a-z0-9.-]+\.dzcdn\.net\//;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const upcs = [...new Set(
  fs.readFileSync(file, 'utf8').split(/\r?\n/).map((l) => l.split(/[;,\t]/)[0].trim()).filter((u) => /^\d{12,14}$/.test(u)),
)].slice(0, max);
if (!upcs.length) {
  console.error('В файле нет корректных UPC (12–14 цифр).');
  process.exit(1);
}

async function getJson(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(10000) });
      const j = await r.json();
      if (j?.error?.code === 4) { await sleep(5000); continue; } // лимит окна Deezer
      return j;
    } catch { await sleep(1000 * (i + 1)); }
  }
  return null;
}

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const covers = [];
const missing = [];
for (const upc of upcs) {
  const album = await getJson(`${API}/album/upc:${upc}`);
  const url = album?.cover_big || album?.cover_medium;
  if (!album || album.error || !url || !CDN.test(url) && !process.env.DEEZER_API) { missing.push(upc); await sleep(150); continue; }
  try {
    const buf = Buffer.from(await (await fetch(url, { signal: AbortSignal.timeout(15000) })).arrayBuffer());
    const n = String(covers.length + 1).padStart(3, '0');
    await sharp(buf).resize(480, 480, { fit: 'cover' }).webp({ quality: 78 }).toFile(path.join(outDir, `${n}.webp`));
    covers.push({ src: `/deck/img/releases/${n}.webp`, title: album.title, artist: album.artist?.name });
  } catch { missing.push(upc); }
  await sleep(150);
}

const body = `/* Файл создаёт scripts/sync-release-covers.mjs — не править вручную. Обновлено: ${new Date().toISOString().slice(0, 10)}, обложек: ${covers.length}. */
export type ReleaseCover = { src: string; title?: string; artist?: string };

export const RELEASE_COVERS: ReleaseCover[] = ${JSON.stringify(covers, null, 2)};
`;
fs.writeFileSync(path.join(root, 'src/content/releases.ts'), body);
console.log(`Готово: ${covers.length} обложек из ${upcs.length} UPC.` + (missing.length ? ` Не найдены в Deezer (${missing.length}): ${missing.join(', ')}` : ''));
