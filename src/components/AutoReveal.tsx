'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/* Мягкое появление карточек, заголовков и форм по всему сайту (только opacity, бренд-fade).
   Работает после гидрации: что уже в экране — не трогаем (без вспышки), что ниже — скрываем и проявляем при прокрутке.
   Блоки с собственным Reveal/Fade и шапка/футер пропускаются. prefers-reduced-motion — CSS не скрывает ничего. */
const TARGETS = [
  '.section-heading', '.lead-text', '.service-card', '.solution-card', '.deck-card', '.deck-case',
  '.yt-card', '.pr-case', '.tt-hero', '.slide-head', '.artist-card', '.post-card', '.contact-form', '.brand-pattern', '.legal-doc h2',
  '.legal-doc .highlight', '.deck-cta-strip', '.deck-disclaimer', '.blk-cases', '.carousel-hint',
].join(',');
const SKIP = '.reveal, .top-nav, .site-footer, .ticker, .deck-page-hero, [data-slot], .nav-links';

export default function AutoReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const main = document.querySelector('main');
    if (!main) return;

    // Плавный вход новой страницы при переходе по ссылкам
    main.classList.remove('page-enter');
    void (main as HTMLElement).offsetWidth;
    main.classList.add('page-enter');

    const els = Array.from(main.querySelectorAll<HTMLElement>(TARGETS)).filter(
      (el) => !el.closest(SKIP) && !el.classList.contains('reveal'),
    );
    if (!els.length || typeof IntersectionObserver === 'undefined') return;

    const vh = window.innerHeight;
    const group = new Map<Element, number>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );

    const touched: HTMLElement[] = [];
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.95) return; // уже видно
      const parent = el.parentElement as Element;
      const idx = group.get(parent) ?? 0;
      group.set(parent, idx + 1);
      el.style.setProperty('--reveal-delay', `${Math.min(idx, 5) * 70}ms`);
      el.classList.add('reveal');
      touched.push(el);
      io.observe(el);
    });

    // страховка: блоки, которые «перепрыгнули» (якорь, End) — показываем по скроллу
    const onScroll = () => {
      touched.forEach((el) => {
        if (!el.classList.contains('is-in') && el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add('is-in');
          io.unobserve(el);
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      touched.forEach((el) => el.classList.remove('reveal', 'is-in'));
    };
  }, [pathname]);

  return null;
}
