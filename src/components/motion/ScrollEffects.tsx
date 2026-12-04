'use client';

import { useEffect, useRef } from 'react';

/* Глобальные эффекты движения (Motion 2.0, см. DESIGN.md §7):
   1) полоса прогресса чтения вверху;
   2) бегущие строки (но не ленты обложек — те идут ровно сами) ускоряются от скорости скролла и тормозят сами;
   3) «магнитные» CTA-кнопки ([data-cta]) тянутся к курсору;
   4) «прожектор»: мягкий лаймовый свет под курсором на карточках .spot (только мышь).
   Всё отключается при prefers-reduced-motion; на тач-устройствах магнит не работает. */
export default function ScrollEffects() {
  const bar = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let lastY = window.scrollY;
    let lastT = performance.now();
    let boost = 0;
    let raf = 0;

    const tracks = () =>
      document
        .getAnimations()
        .filter((a) => {
          const t = (a as CSSAnimation).effect && ((a as CSSAnimation).effect as KeyframeEffect).target;
          return t instanceof HTMLElement && t.classList.contains('ticker__track');
        });

    const frame = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;

      const now = performance.now();
      const dy = Math.abs(window.scrollY - lastY);
      const v = dy / Math.max(now - lastT, 1); // px/ms
      lastY = window.scrollY;
      lastT = now;
      boost = Math.max(boost * 0.94, Math.min(v * 0.9, 1.6));
      const rate = 1 + boost;
      tracks().forEach((a) => (a.playbackRate = rate));
      if (boost > 0.02) raf = requestAnimationFrame(frame);
      else tracks().forEach((a) => (a.playbackRate = 1));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // магнитные кнопки
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let active: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.('[data-cta]') as HTMLElement | null;
      if (active && active !== el) active.style.transform = '';
      active = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      el.style.transform = `translate3d(${dx * 14}px, ${dy * 10}px, 0)`;
    };
    const leave = () => {
      if (active) active.style.transform = '';
      active = null;
    };
    // «прожектор» под курсором на карточках (.spot): координаты в CSS-переменные, свет рисует CSS
    const spot = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.('.spot') as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    if (fine) {
      document.addEventListener('pointermove', spot, { passive: true });
      document.addEventListener('pointermove', move, { passive: true });
      document.addEventListener('pointerleave', leave);
    }
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointermove', spot);
      document.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <i ref={bar as never} />
    </div>
  );
}
