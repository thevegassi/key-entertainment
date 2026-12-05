'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/* Аудит C5: бесконечные анимации (орбита, ленты, бегущие строки) играют только пока блок
   виден в окне. Вне экрана класс .is-offscreen ставит animation-play-state: paused. */
const SELECTOR = '.ticker, .cover-rows, .orbit, .deck-page-hero, .deck-navy-section, .deck-details';

export default function AmbientPause() {
  const path = usePathname();
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    /* M4: браузеры без scroll-driven анимаций получают то же раскрытие фото через IntersectionObserver */
    const photoIo = !CSS.supports('animation-timeline: view()')
      ? new IntersectionObserver(
          (entries) =>
            entries.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add('is-open');
                photoIo?.unobserve(e.target);
              }
            }),
          { threshold: 0.2 },
        )
      : null;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('is-offscreen', !e.isIntersecting)),
      { rootMargin: '120px 0px' },
    );
    const t = setTimeout(() => {
      document.querySelectorAll(SELECTOR).forEach((el) => io.observe(el));
      document.querySelectorAll('.blk__photo').forEach((el) => {
        if (!photoIo) return;
        el.classList.add('photo-armed');
        photoIo.observe(el);
      });
    }, 0);
    return () => {
      clearTimeout(t);
      io.disconnect();
      photoIo?.disconnect();
    };
  }, [path]);
  return null;
}
