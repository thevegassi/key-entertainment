import * as React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

/* sweep/ink — цвет заливки, которая «выезжает» снизу при hover, и цвет текста поверх неё (см. [data-cta] в globals.css). */
const TONES = {
  lime: { cls: 'bg-primary text-primary-foreground hover:text-white', sweep: '#0C2350' },
  navy: { cls: 'bg-[#0C2350] text-white hover:text-[#0C2350]', sweep: '#D3FF33' },
  white: { cls: 'bg-white text-[#0C2350] hover:text-[#0C2350]', sweep: '#D3FF33' },
} as const;

/* CTA-кнопка бренда на shadcn Button: pill, капс, трекинг. Цвета — токены сайта.
   Стили Tailwind генерируются только внутри src/components/ui (см. tailwind.css). */
export function CtaButton({
  href,
  children,
  tone = 'lime',
  className,
}: {
  href: string;
  children: React.ReactNode;
  tone?: keyof typeof TONES;
  className?: string;
}) {
  return (
    <Button
      asChild
      data-cta=""
      style={{ ['--sweep' as string]: TONES[tone].sweep }}
      className={cn(
        'h-auto rounded-full px-7 py-3.5 text-[0.78rem] font-bold uppercase tracking-[0.16em] no-underline transition-colors duration-300 focus-visible:ring-[3px] focus-visible:ring-offset-2',
        TONES[tone].cls,
        className,
      )}
    >
      <Link href={href}>{children}</Link>
    </Button>
  );
}
