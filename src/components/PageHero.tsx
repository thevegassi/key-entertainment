import type { CSSProperties, ReactNode } from 'react';
import { CtaButton } from '@/components/ui/cta-button';
import Ticker from '@/components/Ticker';
import HeroParallax from '@/components/HeroParallax';
import HeroObject, { type HeroObjectName } from '@/components/HeroObject';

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
  /** Акцентный объект отдела внутри шара (hero, вариант B). */
  object?: HeroObjectName;
};

/* Hero внутренних страниц по слайдам деки Figma (04, 08, 12–16): белый фон, строка нот,
   огромный navy-заголовок Inter 700 с трекингом −0.05em, подпись. */
const d = (ms: number) => ({ ['--d' as string]: `${ms}ms` }) as CSSProperties;

export default function PageHero({ num, lines, titleHtml, tagline, cta, ticker, compact, object }: Props) {
  return (
    <>
    <section className={compact ? 'deck-page-hero deck-page-hero--compact' : 'deck-page-hero'}>
      <div className="deck-page-hero__orb" aria-hidden="true" />
      {object && <HeroObject name={object} />}
      <HeroParallax />
      <div className="deck-page-hero__notes" aria-hidden="true" />
      <div className="deck-page-hero__body">
        {num && <p className="deck-page-hero__num hero-in" style={d(80)}>{num}</p>}
        {titleHtml ? (
          <h1 className="deck-display hero-clip" translate="no" dangerouslySetInnerHTML={{ __html: titleHtml.replace(/<\/?span[^>]*>/g, '') }} />
        ) : (
          <h1 className={lines && lines.length === 2 ? 'deck-display deck-display--duo' : 'deck-display'} translate="no">
            {lines?.map((l, i) => (
              <span key={i} className="hl" style={{ ['--i' as string]: i } as CSSProperties}>
                <span>{l}</span>
              </span>
            ))}
          </h1>
        )}
        {tagline && <p className="deck-page-hero__tag hero-in" style={d(520)}>{tagline}</p>}
        {cta && (
          <div className="hero-in" style={d(680)}>
            <CtaButton href={cta.href} tone="navy">{cta.label}</CtaButton>
          </div>
        )}
      </div>
    </section>
    {ticker && <Ticker text={ticker} />}
    </>
  );
}
