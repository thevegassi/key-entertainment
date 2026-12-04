import type { ReactNode } from 'react';
import StatNumber from '@/components/StatNumber';
import { Fades } from '@/components/animate-ui/primitives/effects/fade';

type Props = { title: ReactNode; stats: { num: string; label: string }[] };

/* «В цифрах» со слайда 28: tropical indigo, крупные числа в сетке плиток с тонкими линиями. */
export default function BlockStats({ title, stats }: Props) {
  return (
    <section className="blk-stats">
      <h2 className="deck-display blk-stats__title">{title}</h2>
      <div className="blk-stats__grid">
        <Fades asChild inView inViewMargin="-8% 0px" holdDelay={110}>
          {stats.map(({ num, label }) => (
            <div key={num} className="blk-stats__cell">
            <StatNumber value={num} className="stat-num blk-stats__num" />
            <p dangerouslySetInnerHTML={{ __html: label }} />
            </div>
          ))}
        </Fades>
      </div>
    </section>
  );
}
