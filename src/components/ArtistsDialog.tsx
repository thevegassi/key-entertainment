'use client';

import { useEffect, useRef, useState } from 'react';

type Artist = { name: string; handle: string; url: string };
type Group = { id: string; label: string; items: Artist[] };
type Props = { groups: Group[]; title: string; sub: string; closeLabel: string; ctaLabel: string; ctaHref: string };

export const OPEN_ARTISTS_EVENT = 'open-artists';

/* Список всех артистов с каналами и профилями: нативный <dialog> (фокус, Esc и фон — от браузера),
   вкладки YouTube / TikTok. Открывается событием из <ArtistsTrigger>. */
export default function ArtistsDialog({ groups, title, sub, closeLabel, ctaLabel, ctaHref }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState(groups[0]?.id);

  useEffect(() => {
    const open = (e: Event) => {
      const id = (e as CustomEvent<{ tab?: string }>).detail?.tab;
      if (id && groups.some((g) => g.id === id)) setTab(id);
      const d = ref.current;
      if (d && !d.open) d.showModal();
    };
    window.addEventListener(OPEN_ARTISTS_EVENT, open);
    return () => window.removeEventListener(OPEN_ARTISTS_EVENT, open);
  }, [groups]);

  const active = groups.find((g) => g.id === tab) ?? groups[0];

  return (
    <dialog
      ref={ref}
      className="artists-dialog"
      aria-labelledby="artists-dialog-title"
      onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}
    >
      <div className="artists-dialog__panel">
        <div className="artists-dialog__head">
          <div>
            <h2 id="artists-dialog-title">{title}</h2>
            <p>{sub}</p>
          </div>
          <button type="button" className="artists-dialog__close" onClick={() => ref.current?.close()} aria-label={closeLabel}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>
        <div className="artists-dialog__tabs" role="tablist">
          {groups.map((g) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              id={`artists-tab-${g.id}`}
              aria-selected={g.id === active.id}
              aria-controls="artists-panel"
              className={g.id === active.id ? 'is-active' : undefined}
              onClick={() => setTab(g.id)}
            >
              {g.label} <span>{g.items.length}</span>
            </button>
          ))}
        </div>
        <ul className="artists-dialog__list" id="artists-panel" role="tabpanel" aria-labelledby={`artists-tab-${active.id}`}>
          {active.items.map((a) => (
            <li key={a.handle}>
              <a href={a.url} target="_blank" rel="noopener noreferrer">
                <span className="artists-dialog__name" translate="no">{a.name}</span>
                <span className="artists-dialog__handle" translate="no">{a.handle}</span>
              </a>
            </li>
          ))}
        </ul>
        <a className="artists-dialog__cta" href={ctaHref}>{ctaLabel}</a>
      </div>
    </dialog>
  );
}
