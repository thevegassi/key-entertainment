'use client';

import { useEffect } from 'react';

/* Hero «живой»: шар и объект отдела мягко смещаются за курсором (в разные стороны, глубина).
   Только устройства с мышью и без prefers-reduced-motion; сглаживание — lerp в rAF, без пружин. */
export default function HeroParallax() {
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    if (!mq.matches) return;
    const hero = document.querySelector<HTMLElement>('.deck-page-hero');
    if (!hero) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, active = false;
    const loop = () => {
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      hero.style.setProperty('--mx', x.toFixed(3));
      hero.style.setProperty('--my', y.toFixed(3));
      if (active || Math.abs(tx - x) > 0.002 || Math.abs(ty - y) > 0.002) raf = requestAnimationFrame(loop);
      else raf = 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
    const onMove = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      active = true;
      kick();
    };
    const onLeave = () => { tx = 0; ty = 0; active = false; kick(); };
    hero.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave);
    return () => {
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
