type Artist = { name: string; handle: string; url: string };

const initials = (name: string) =>
  name.replace(/[^\p{L}\p{N} ]/gu, '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join('');

/* Прокручиваемый список артистов: плейсхолдер фото (инициалы на брендовой плитке) + имя + хэндл.
   Реальное фото подставляется полем `photo` позже — размер и сетка уже под него. */
export default function ArtistsList({ items, label }: { items: (Artist & { photo?: string })[]; label: string }) {
  return (
    <ul className="artists-list" aria-label={label} tabIndex={0}>
      {items.map((a, i) => (
        <li key={a.handle} style={{ ['--i' as string]: i } as React.CSSProperties}>
          <a href={a.url} target="_blank" rel="noopener noreferrer">
            <span className={`artists-list__ph`} aria-hidden="true">
              {a.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={a.photo} alt="" loading="lazy" />
              ) : (
                initials(a.name)
              )}
            </span>
            <span>
              <span className="artists-list__name" translate="no">{a.name}</span>
              <span className="artists-list__handle" translate="no">{a.handle}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
