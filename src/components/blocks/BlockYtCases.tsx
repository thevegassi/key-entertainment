import type { ReactNode } from 'react';
import Icon from '@/components/icons/Icon';

type Card = { name: string; url: string; img: string; items: string[] };
type Extra = { name: string; url: string };
type Props = {
  title: string;
  badge: string;
  channelLabel: string;
  cards: Card[];
  extraTitle: string;
  extra: Extra[];
  andMore?: ReactNode;
};

/* Слайд «Case studies · YouTube-channels»: три светлые карточки (скрин шапки канала + тезисы с линиями)
   и тёмная карточка «Additional artists who received verification» с лаймовыми чипами. */
export default function BlockYtCases({ title, badge, channelLabel, cards, extraTitle, extra, andMore }: Props) {
  return (
    <div className="yt-cases">
      <div className="slide-head">
        <h3 className="slide-head__title">{title}</h3>
        <p className="slide-head__badge">
          <Icon name="TablerIconBrandYoutube" size={36} />
          <span>{badge}</span>
        </p>
      </div>
      <div className="yt-cases__grid">
        {cards.map((c) => (
          <article key={c.name} className="yt-card">
            <h4 className="yt-card__title">
              <span>{channelLabel}</span>
              <a href={c.url} target="_blank" rel="noopener noreferrer" translate="no">{c.name}</a>
            </h4>
            <a href={c.url} target="_blank" rel="noopener noreferrer" className="yt-card__shot" tabIndex={-1} aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/deck/img/${c.img}.webp`} alt="" width={383} height={108} loading="lazy" />
            </a>
            <ul className="yt-card__list">
              {c.items.map((html, i) => (
                <li key={i} dangerouslySetInnerHTML={{ __html: html }} />
              ))}
            </ul>
          </article>
        ))}
        <aside className="yt-card yt-card--extra">
          <h4 className="yt-card__title yt-card__title--solo">{extraTitle}</h4>
          <ul className="yt-chips">
            {extra.map((e) => (
              <li key={e.name}>
                <a href={e.url} target="_blank" rel="noopener noreferrer" translate="no">
                  {e.name}
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
                    <circle cx="12" cy="12" r="11" fill="#0C2350" />
                    <path d="M7.2 12.4l3.2 3.1 6.4-6.6" fill="none" stroke="#D3FF33" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </li>
            ))}
            {andMore && <li className="yt-chips__more">{andMore}</li>}
          </ul>
        </aside>
      </div>
    </div>
  );
}
