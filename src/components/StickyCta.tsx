'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { trackGoal } from '@/lib/analytics';

const LONG_PAGES = new Set(['', 'distribution', 'label', 'legal', 'pr', 'booking']);

/* Плавающий CTA на длинных страницах (DESIGN.md §5.4): появляется после первого экрана,
   прячется, когда в экране уже форма или футер. Ведёт к форме страницы, а если формы нет — на /contacts. */
export default function StickyCta() {
  const t = useTranslations();
  const locale = useLocale();
  const path = usePathname() || '';
  const slug = path.split('/').filter(Boolean).slice(1).join('/');
  const enabled = LONG_PAGES.has(slug);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setShown(false);
      return;
    }
    let pastHero = false;
    let nearTarget = false;
    let scrollingUp = false;
    let lastY = window.scrollY;
    let idle: ReturnType<typeof setTimeout> | undefined;
    const update = () => setShown(pastHero && !nearTarget && scrollingUp);
    const onScroll = () => {
      const y = window.scrollY;
      pastHero = y > window.innerHeight * 0.9;
      if (Math.abs(y - lastY) > 6) {
        scrollingUp = y < lastY;
        lastY = y;
      }
      /* кнопка не висит над контентом: после 2.5 с покоя уходит за край */
      clearTimeout(idle);
      idle = setTimeout(() => {
        scrollingUp = false;
        update();
      }, 2500);
      update();
    };
    const formSection = document.querySelector('form.contact-form')?.closest('section') ?? null;
    const watched = [formSection, document.querySelector('footer')].filter(Boolean) as Element[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) nearTarget = true;
        });
        nearTarget = watched.some((el) => {
          const r = el.getBoundingClientRect();
          return r.top < window.innerHeight * 0.85 && r.bottom > 0;
        });
        update();
      },
      { threshold: [0, 0.1, 0.4] },
    );
    watched.forEach((el) => io.observe(el));
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      io.disconnect();
      clearTimeout(idle);
      window.removeEventListener('scroll', onScroll);
    };
  }, [enabled, path]);

  if (!enabled) return null;

  const onClick = (e: React.MouseEvent) => {
    trackGoal('click_sticky_cta');
    const form = document.querySelector('form.contact-form')?.closest('section');
    if (form) {
      e.preventDefault();
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <a
      href={`/${locale}/contacts`}
      onClick={onClick}
      data-cta=""
      data-shown={shown}
      tabIndex={shown ? 0 : -1}
      aria-hidden={!shown}
      className="sticky-cta"
      style={{ ['--sweep' as string]: '#D3FF33' }}
    >
      {t('sticky_cta')} <span aria-hidden="true">→</span>
    </a>
  );
}
