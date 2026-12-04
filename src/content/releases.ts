/* Обложки релизов для блока «Для кого мы работаем?» (Distribution).
   Сейчас — 30 обложек из каталога. Полный список подтягивается скриптом `npm run covers:sync -- upcs.txt`
   (см. scripts/sync-release-covers.mjs): он читает UPC-коды релизов, берёт обложки у Deezer и перезаписывает этот файл. */
export type ReleaseCover = { src: string; title?: string; artist?: string };

export const RELEASE_COVERS: ReleaseCover[] = Array.from({ length: 30 }, (_, i) => ({
  src: `/deck/img/cover-${String(i + 1).padStart(2, '0')}.webp`,
}));
