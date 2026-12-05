/* Hero, вариант B (аудит R3): акцентный объект отдела внутри лаймового шара.
   Шар, ноты и таблетка — общая система; объект — единственное, что различает страницы. */
export type HeroObjectName = 'distribution' | 'label' | 'legal' | 'pr' | 'booking';

const common = { fill: 'none', stroke: 'var(--oxford)', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const SHAPES: Record<HeroObjectName, React.ReactNode> = {
  distribution: (
    <>
      <circle cx="60" cy="60" r="46" />
      <circle cx="60" cy="60" r="34" opacity=".45" />
      <circle cx="60" cy="60" r="22" opacity=".45" />
      <circle cx="60" cy="60" r="9" />
      <path d="M60 14a46 46 0 0 1 32 13" strokeWidth="6" />
    </>
  ),
  label: (
    <>
      <rect x="44" y="10" width="32" height="56" rx="16" />
      <path d="M30 54a30 30 0 0 0 60 0M60 84v22M44 106h32" />
      <path d="M44 30h32M44 42h32" opacity=".45" />
    </>
  ),
  legal: (
    <>
      <path d="M60 10l42 14v30c0 28-18 46-42 56C36 100 18 82 18 54V24z" />
      <path d="M40 60l14 14 28-30" strokeWidth="6" />
    </>
  ),
  pr: (
    <>
      <path d="M18 46v28h18l44 24V22L36 46z" />
      <path d="M36 74l8 28h14l-6-24" />
      <path d="M94 42a22 22 0 0 1 0 38M104 30a38 38 0 0 1 0 62" opacity=".55" />
    </>
  ),
  booking: (
    <>
      <path d="M12 38a8 8 0 0 0 0 16v18a8 8 0 0 0 8 8h80a8 8 0 0 0 8-8V54a8 8 0 0 1 0-16V28a8 8 0 0 0-8-8H20a8 8 0 0 0-8 8z" transform="translate(0 8)" />
      <path d="M78 28v72" strokeDasharray="4 8" />
      <path d="M40 58h24M40 74h16" opacity=".55" />
    </>
  ),
};

export default function HeroObject({ name }: { name: HeroObjectName }) {
  return (
    <div className={`deck-page-hero__object deck-page-hero__object--${name}`} aria-hidden="true">
      <svg viewBox="0 0 120 120" {...common}>{SHAPES[name]}</svg>
    </div>
  );
}
