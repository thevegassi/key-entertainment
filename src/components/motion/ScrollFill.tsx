'use client';

import { useEffect, useRef } from 'react';

type Props = { html: string; className?: string; style?: React.CSSProperties };

/* Заявление-слоган: слова «зажигаются» по мере прокрутки. Весь текст есть в SSR (SEO, no-JS, reduced-motion).
   html: строки через <br>, акцентная часть в <em>…</em>. */
export default function ScrollFill({ html, className = '', style }: Props) {
  const ref = useRef<HTMLParagraphElement | null>(null);

  const lines = html.split(/<br\s*\/?>/i).map((raw) => {
    const em = /<em>([\s\S]*?)<\/em>/i.exec(raw);
    const text = (em ? em[1] : raw).replace(/<[^>]+>/g, '').trim();
    return { text, em: !!em };
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>('[data-w]'));
    el.classList.add('is-armed');
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(Math.max((vh * 1.02 - r.top) / (vh * 0.5), 0), 1) * words.length;
      words.forEach((w, i) => {
        w.style.opacity = String(0.14 + 0.86 * Math.min(Math.max(p - i, 0), 1));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <p ref={ref} className={`scroll-fill ${className}`.trim()} style={style}>
      {lines.map((l, li) => (
        <span key={li} className={`scroll-fill__line${l.em ? ' scroll-fill__line--em' : ''}`}>
          {l.text.split(/\s+/).map((w, wi) => (
            <span key={wi} data-w>
              {w}{' '}
            </span>
          ))}
        </span>
      ))}
    </p>
  );
}
