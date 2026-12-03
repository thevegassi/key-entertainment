import type { ReactNode } from 'react';
import Link from 'next/link';
import Reveal from '@/components/Reveal';

type Tile = { title: string; text: string; tone: 'indigo' | 'blue' | 'lime'; icon?: ReactNode };

type Props = { title: ReactNode; tiles: Tile[]; cta?: { href: string; label: string } };

/* Пастельная мозаика со слайда 21 новой презентации: крупные строчные заголовки на цветных плитках. */
export default function BlockTiles({ title, tiles, cta }: Props) {
  return (
    <section className="blk-tiles">
      <h2 className="deck-display blk-tiles__title">{title}</h2>
      <div className="blk-tiles__grid">
        {tiles.map((t, i) => (
          <Reveal key={t.title} delay={i * 80} className={`blk-tile blk-tile--${t.tone}`}>
            <h3>{t.title}</h3>
            <p>{t.text}</p>
            {t.icon && <span className="blk-tile__ghost" aria-hidden="true">{t.icon}</span>}
          </Reveal>
        ))}
      </div>
      {cta && (
        <Link href={cta.href} className="blk__cta blk__cta--navy">
          {cta.label}
        </Link>
      )}
    </section>
  );
}
