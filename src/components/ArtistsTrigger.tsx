'use client';

import type { ReactNode } from 'react';
import { OPEN_ARTISTS_EVENT } from '@/components/ArtistsDialog';

/* Кнопка, открывающая общий список артистов (ArtistsDialog) на нужной вкладке. */
export default function ArtistsTrigger({ tab, className, children }: { tab: string; className?: string; children: ReactNode }) {
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_ARTISTS_EVENT, { detail: { tab } }))}
    >
      {children}
    </button>
  );
}
