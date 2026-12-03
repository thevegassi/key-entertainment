import type { ReactNode } from 'react';
import CountUp from '@/components/CountUp';

type Props = { title: ReactNode; stats: { num: string; label: string }[] };

/* «В цифрах» со слайда 28: tropical indigo, крупные числа в сетке плиток с тонкими линиями. */
export default function BlockStats({ title, stats }: Props) {
  return (
    <section className="blk-stats">
      <h2 className="deck-display blk-stats__title">{title}</h2>
      <div className="blk-stats__grid">
        {stats.map(({ num, label }) => (
          <div key={num} className="blk-stats__cell">
            <CountUp value={num} className="stat-num blk-stats__num" />
            <p dangerouslySetInnerHTML={{ __html: label }} />
          </div>
        ))}
      </div>
    </section>
  );
}
