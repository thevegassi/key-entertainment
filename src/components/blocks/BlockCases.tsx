import type { ReactNode } from 'react';
import Reveal from '@/components/Reveal';

type Props = { title: ReactNode; points: string[]; shots: { src: string; alt: string }[] };

/* Кейсы со слайда 12 деки: слева светлая колонка с тезисами, справа navy-панель со скриншотами профилей. */
export default function BlockCases({ title, points, shots }: Props) {
  return (
    <div className="blk-cases">
      <Reveal className="blk-cases__list">
        <h3>{title}</h3>
        <ul>
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </Reveal>
      <div className="blk-cases__shots">
        {shots.map((s, i) => (
          <Reveal key={s.src} delay={i * 60} className="blk-cases__shot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt={s.alt} width={520} height={400} loading="lazy" />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
