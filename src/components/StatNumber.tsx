'use client';

import { CountingNumber } from '@animate-ui/react/primitives/texts/counting-number';
import { BRAND_EASE } from '@/lib/motion';

type Props = { value: string; className?: string };

/* Число со счётом (animate-ui CountingNumber) на бренд-tween, без пружины. Итог "10+", "30M+" виден в SSR
   в скрытом тексте компонента для поисковиков и скринридеров, счёт идёт при появлении в экране; при prefers-reduced-motion число сразу итоговое. */
export default function StatNumber({ value, className }: Props) {
  const m = value.match(/^(\d+)(.*)$/);
  if (!m) return <span className={className}>{value}</span>;
  return (
    <span className={className}>
      <CountingNumber
        number={Number(m[1])}
        inView
        transition={{ type: 'tween', duration: 1.4, ease: BRAND_EASE }}
      />
      <span>{m[2]}</span>
    </span>
  );
}
