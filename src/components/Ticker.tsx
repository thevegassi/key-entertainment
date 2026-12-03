type Props = { text: string; tone?: 'lime' | 'navy'; reverse?: boolean };

/* Бегущая строка страницы (из прежней версии сайта: услуги, площадки, кейсы).
   Декоративная: полный текст дублируется в sr-only. При prefers-reduced-motion не движется. */
export default function Ticker({ text, tone = 'lime', reverse = false }: Props) {
  const items = text.split('✦').map((s) => s.trim()).filter(Boolean);
  const run = (k: string) => (
    <span className="ticker__run" key={k} aria-hidden="true">
      {items.map((i, n) => (
        <span className="ticker__item" key={`${k}-${n}`}>
          {i}
          <i />
        </span>
      ))}
    </span>
  );
  return (
    <div className={`ticker ticker--${tone}${reverse ? ' ticker--reverse' : ''}`}>
      <span className="sr-only">{items.join(', ')}</span>
      <div className="ticker__track">
        {run('a')}
        {run('b')}
      </div>
    </div>
  );
}
