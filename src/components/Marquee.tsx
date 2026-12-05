import type { CSSProperties, ReactNode } from 'react';

/* Бегущие ряды (приём «ленты обложек»): элементы раскладываются по рядам, каждый ряд — две копии трека
   для бесшовной петли, чередование направления, без паузы по hover (решение владельца).
   Вторая копия скрыта от скринридеров; при prefers-reduced-motion ленты превращаются в обычную сетку (см. CSS). */
type Props = {
  items: ReactNode[];
  rows?: number;
  /** секунд на полный круг; для разных рядов чуть разные значения */
  duration?: number;
  className?: string;
  label?: string;
  /** сколько раз повторить элементы внутри одного прогона (короткие списки должны заполнять ширину экрана) */
  repeat?: number;
};

export default function Marquee({ items, rows = 3, duration = 180, className = '', label, repeat = 1 }: Props) {
  const lanes = Array.from({ length: rows }, (_, r) => items.filter((_, i) => i % rows === r));
  return (
    <div className={`cover-rows marquee-rows ${className}`} role={label ? 'group' : undefined} aria-label={label}>
      {lanes.map((lane, r) => (
        <div
          className="cover-row"
          key={r}
          style={{ ['--dir' as string]: r % 2 ? 'reverse' : 'normal', ['--dur' as string]: `${duration + r * 12}s` } as CSSProperties}
        >
          <div className="cover-row__track">
            {[0, 1].map((dup) => (
              <div className="cover-row__run" key={dup} aria-hidden={dup === 1 ? true : undefined}>
                {Array.from({ length: repeat }, (_, k) =>
                  lane.map((node, i) => (
                    <div className="marquee-item" key={`${dup}-${k}-${i}`} aria-hidden={k > 0 ? true : undefined}>{node}</div>
                  )),
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
