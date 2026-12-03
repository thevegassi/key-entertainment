import type { ReactNode } from 'react';
import Link from 'next/link';
import Reveal from '@/components/Reveal';

type Props = {
  tone: 'navy' | 'indigo' | 'lime' | 'pale';
  /** Фото слева (по умолчанию справа). */
  flip?: boolean;
  photo: string;
  title: ReactNode;
  intro?: ReactNode;
  items?: string[];
  note?: ReactNode;
  cta?: { href: string; label: string };
};

/* Блок «фото + текст» из новой презентации Figma (слайды 18–27):
   половина экрана — дуотон-фото, половина — заголовок, короткий абзац, плашки-списком, вывод. */
export default function BlockSplit({ tone, flip, photo, title, intro, items, note, cta }: Props) {
  return (
    <section className={`blk blk--${tone}${flip ? ' blk--flip' : ''}${tone === 'navy' || tone === 'indigo' ? ' on-dark' : ''}`}>
      <Reveal className="blk__text">
        <h2 className="deck-display blk__title">{title}</h2>
        {intro && <p className="blk__intro">{intro}</p>}
        {items && items.length > 0 && (
          <ul className="blk__pills">
            {items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        )}
        {note && <p className="blk__note">{note}</p>}
        {cta && (
          <Link href={cta.href} className="blk__cta">
            {cta.label}
          </Link>
        )}
      </Reveal>
      <div className="blk__photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} alt="" width={780} height={772} loading="lazy" />
      </div>
    </section>
  );
}
