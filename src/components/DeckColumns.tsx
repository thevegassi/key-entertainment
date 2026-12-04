import type { ReactNode } from 'react';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';

type Item = { title: string; text: string };

/* Колонки текста на navy — как слайды 12–17 деки: лаймовый подзаголовок Inter 600, белый мелкий текст,
   без карточек, рамок и иконок. Полноширинный navy-блок. */
export default function DeckColumns({ eyebrow, title, intro, items, cols = 3 }: { eyebrow?: ReactNode; title: ReactNode; intro?: ReactNode; items: Item[]; cols?: 2 | 3 }) {
  return (
    <section className="on-dark deck-navy-section deck-cols" style={{ padding: 'var(--space-16) 6%' }}>
      <SectionHeading eyebrow={eyebrow} on="dark">{title}</SectionHeading>
      {intro && <p className="deck-cols__intro">{intro}</p>}
      <div className={`deck-cols__grid deck-cols__grid--${cols}`}>
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 70} className="deck-cols__item">
            <h3>{it.title}</h3>
            <p>{it.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
