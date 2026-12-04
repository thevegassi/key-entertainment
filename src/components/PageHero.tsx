import type { ReactNode } from 'react';
import { CtaButton } from '@/components/ui/cta-button';
import Ticker from '@/components/Ticker';
import { Fade } from '@/components/animate-ui/primitives/effects/fade';

type Props = {
  /** Малая «таблетка» над заголовком (номер раздела / название). */
  num?: ReactNode;
  /** Строки заголовка; <h1> один на страницу. */
  lines?: string[];
  /** Заголовок как HTML из переводов (about, contacts, brand, blog). */
  titleHtml?: string;
  tagline?: ReactNode;
  cta?: { href: string; label: string };
  /** Бегущая строка под hero (текст через «✦»). */
  ticker?: string;
  /** Низкий hero для текстовых страниц (оферта, политика). */
  compact?: boolean;
};

/* Hero внутренних страниц по слайдам деки Figma (04, 08, 12–16): белый фон, строка нот,
   огромный navy-заголовок Inter 700 с трекингом −0.05em, подпись. */
export default function PageHero({ num, lines, titleHtml, tagline, cta, ticker, compact }: Props) {
  return (
    <>
    <section className={compact ? 'deck-page-hero deck-page-hero--compact' : 'deck-page-hero'}>
      <div className="deck-page-hero__notes" aria-hidden="true" />
      <div className="deck-page-hero__body">
        {num && (
          <Fade asChild>
            <p className="deck-page-hero__num">{num}</p>
          </Fade>
        )}
        <Fade asChild delay={120}>
          {titleHtml ? (
            <h1 className="deck-display" translate="no" dangerouslySetInnerHTML={{ __html: titleHtml.replace(/<\/?span[^>]*>/g, '') }} />
          ) : (
            <h1 className="deck-display" translate="no">
              {lines?.map((l, i) => (
                <span key={i}>{l}</span>
              ))}
            </h1>
          )}
        </Fade>
        {tagline && (
          <Fade asChild delay={240}>
            <p className="deck-page-hero__tag">{tagline}</p>
          </Fade>
        )}
        {cta && <CtaButton href={cta.href} tone="navy">{cta.label}</CtaButton>}
      </div>
    </section>
    {ticker && <Ticker text={ticker} />}
    </>
  );
}
