import type { ReactNode } from 'react';

type Props = {
  /** Малая «таблетка» над заголовком (номер раздела / название). */
  num?: ReactNode;
  /** Строки заголовка; <h1> один на страницу. */
  lines?: string[];
  /** Заголовок как HTML из переводов (about, contacts, brand, blog). */
  titleHtml?: string;
  tagline?: ReactNode;
};

/* Hero внутренних страниц по слайдам деки Figma (04, 08, 12–16): белый фон, строка нот,
   огромный navy-заголовок Inter 700 с трекингом −0.05em, подпись. */
export default function PageHero({ num, lines, titleHtml, tagline }: Props) {
  return (
    <section className="deck-page-hero">
      <div className="deck-page-hero__notes" aria-hidden="true" />
      <div className="deck-page-hero__body">
        {num && <p className="deck-page-hero__num">{num}</p>}
        {titleHtml ? (
          <h1 className="deck-display" translate="no" dangerouslySetInnerHTML={{ __html: titleHtml.replace(/<\/?span[^>]*>/g, '') }} />
        ) : (
          <h1 className="deck-display" translate="no">
            {lines?.map((l, i) => (
              <span key={i}>{l}</span>
            ))}
          </h1>
        )}
        {tagline && <p className="deck-page-hero__tag">{tagline}</p>}
      </div>
    </section>
  );
}
