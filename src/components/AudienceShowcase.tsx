'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

type Props = {
  covers: string[];
  tabsLabel: string;
  tabs: { artists: string; companies: string };
  artists: { title: string; desc: string };
  companies: { title: string; desc: string; orbitLabel: string; nodes: string[] };
};

/* «Для кого мы работаем»: переключатель артисты/компании.
   Артисты — каскад обложек и три ленты, бегущие навстречу друг другу (пауза при наведении).
   Компании — орбита возможностей вокруг ядра с лого-маркой.
   Весь текст и все <img> есть в SSR; без JS и при reduced-motion блок статичен. DESIGN.md §7. */
export default function AudienceShowcase({ covers, tabsLabel, tabs, artists, companies }: Props) {
  const [tab, setTab] = useState<'artists' | 'companies'>('artists');
  const root = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.classList.add('aud--armed');
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          el.classList.add('is-in');
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const rows = [0, 1, 2].map((r) => covers.filter((_, i) => i % 3 === r));
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = tab === 'artists' ? 'companies' : 'artists';
    setTab(next);
    (document.getElementById(`aud-tab-${next}`) as HTMLElement | null)?.focus();
  };

  return (
    <div className="aud" ref={root}>
      <div className="aud__tabs" role="tablist" aria-label={tabsLabel}>
        {(['artists', 'companies'] as const).map((k) => (
          <button
            key={k}
            id={`aud-tab-${k}`}
            role="tab"
            type="button"
            aria-selected={tab === k}
            aria-controls={`aud-panel-${k}`}
            tabIndex={tab === k ? 0 : -1}
            className="aud__tab"
            onClick={() => setTab(k)}
            onKeyDown={onKey}
          >
            {tabs[k]}
          </button>
        ))}
      </div>

      <div className="aud__stage">
        <div id="aud-panel-artists" role="tabpanel" aria-labelledby="aud-tab-artists" className="aud__panel" data-active={tab === 'artists'}>
          <div className="aud__intro">
            <h3 className="aud__title">{artists.title}</h3>
            <p className="aud__desc">{artists.desc}</p>
          </div>
          <div className="cover-rows" aria-hidden="true">
            {rows.map((row, r) => (
              <div className="cover-row" key={r} style={{ ['--dir' as string]: r === 1 ? 'reverse' : 'normal', ['--dur' as string]: `${[170, 210, 190][r]}s` }}>
                <div className="cover-row__track">
                  {[0, 1].map((dup) => (
                    <div className="cover-row__run" key={dup}>
                      {row.map((src, i) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img key={`${dup}-${i}`} className="cover" src={src} alt="" width={200} height={200} loading="lazy" style={{ ['--i' as string]: i * 3 + r }} />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="aud-panel-companies" role="tabpanel" aria-labelledby="aud-tab-companies" className="aud__panel aud__panel--companies" data-active={tab === 'companies'}>
          <div className="aud__intro">
            <h3 className="aud__title">{companies.title}</h3>
            <p className="aud__desc">{companies.desc}</p>
          </div>
          <div className="orbit" role="group" aria-label={companies.orbitLabel}>
            <span className="orbit__path orbit__path--1" aria-hidden="true" />
            <span className="orbit__path orbit__path--2" aria-hidden="true" />
            <div className="orbit__core" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-mark-navy.svg" alt="" width={64} height={64} />
            </div>
            {[companies.nodes.slice(0, 3), companies.nodes.slice(3, 6)].map((ring, ri) => (
              <ul className={`orbit__ring orbit__ring--${ri + 1}`} key={ri}>
                {ring.map((label, i) => (
                  <li key={label} style={{ ['--a' as string]: `${i * 120 + ri * 60}deg` }}>
                    <span className="orbit__counter">
                      <span className="orbit__node">
                        <b aria-hidden="true">{String(ri * 3 + i + 1).padStart(2, '0')}</b>
                        {label}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
