import type { ReactNode } from 'react';

type Props = { meta: string; toc: { id: string; label: string }[]; children: ReactNode };

/* Юридические документы: слева липкая колонка (реквизиты версии + содержание),
   справа текст одной ширины — как в статьях. */
export default function LegalLayout({ meta, toc, children }: Props) {
  return (
    <div className="article-layout legal-layout">
      <aside className="article-aside">
        <p className="article-meta legal-meta">{meta}</p>
        <nav className="article-toc" aria-label="Contents">
          <ol>
            {toc.map((h) => (
              <li key={h.id}><a href={`#${h.id}`}>{h.label}</a></li>
            ))}
          </ol>
        </nav>
      </aside>
      <div className="legal-doc">{children}</div>
    </div>
  );
}
