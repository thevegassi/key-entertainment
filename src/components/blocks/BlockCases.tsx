import type { ReactNode } from 'react';
import Icon from '@/components/icons/Icon';
import Reveal from '@/components/Reveal';

type Shot = { src: string; alt: string; href?: string };
type Props = { title: ReactNode; badge?: string; badgeIcon?: string; points: string[]; shots: Shot[] };

/* Кейсы со слайда 11 деки: заголовок «CASES» + бейдж платформы; слева светлая колонка с тезисами
   (разделены линиями), справа navy-панель с карточками профилей 2×3. */
export default function BlockCases({ title, badge, badgeIcon, points, shots }: Props) {
  return (
    <div className="blk-cases-wrap">
      <div className="slide-head">
        <h3 className="slide-head__title">{title}</h3>
        {badge && (
          <p className="slide-head__badge">
            {badgeIcon && <Icon name={badgeIcon} size={36} />}
            <span>{badge}</span>
          </p>
        )}
      </div>
      <div className="blk-cases">
        <Reveal className="blk-cases__list">
          <ul>
            {points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Reveal>
        <div className="blk-cases__shots">
          {shots.map((s, i) => {
            const img = (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={s.src} alt={s.alt} width={564} height={203} loading="lazy" />
            );
            return (
              <Reveal key={s.src} delay={i * 60} className="blk-cases__shot">
                {s.href ? <a href={s.href} target="_blank" rel="noopener noreferrer">{img}</a> : img}
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
