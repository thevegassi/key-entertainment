import * as React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const TONES = {
  lime: 'bg-primary text-primary-foreground hover:bg-[#CEFF1A]',
  navy: 'bg-[#0C2350] text-white hover:bg-[#143A85]',
  white: 'bg-white text-[#0C2350] hover:bg-[#F1FFC9]',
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
      className={cn(
        'h-auto rounded-full px-7 py-3.5 text-[0.78rem] font-bold uppercase tracking-[0.16em] no-underline transition-colors duration-200 focus-visible:ring-[3px] focus-visible:ring-offset-2',
        TONES[tone],
        className,
      )}
    >
      <Link href={href}>{children}</Link>
    </Button>
  );
}
