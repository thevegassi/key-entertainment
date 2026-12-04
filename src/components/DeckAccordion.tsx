'use client';

import { useState, type ReactNode } from 'react';
import { Accordion as AccordionPrimitive } from 'radix-ui';
import { motion, useReducedMotion } from 'motion/react';
import { EASE_RESIZE } from '@/lib/motion';

/* Фирменный раскрывающийся блок: Radix Accordion (семантика, клавиатура) + motion для высоты.
   Высота анимируется до измеренного «auto» без CSS-переменных Radix (те давали рывок): 600 мс,
   симметричная кривая (.65,0,.35,1). Содержимое остаётся в DOM для SEO, закрытое скрывается
   (visibility) только после окончания анимации. При prefers-reduced-motion — мгновенно. */

export default function DeckAccordion({ title, children, className }: { title: ReactNode; children: ReactNode; className?: string }) {
  const [value, setValue] = useState('');
  const reduce = useReducedMotion();
  const open = value === 'item';

  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      value={value}
      onValueChange={setValue}
      className={className ? `deck-details ${className}` : 'deck-details'}
    >
      <AccordionPrimitive.Item value="item">
        <AccordionPrimitive.Header className="flex">
          <AccordionPrimitive.Trigger className="deck-acc__trigger">
            {title}
            <span className="deck-details__icon" aria-hidden="true" />
          </AccordionPrimitive.Trigger>
        </AccordionPrimitive.Header>
        <AccordionPrimitive.Content forceMount asChild>
          <motion.div
            data-slot="accordion-content"
            initial={false}
            animate={open ? { height: 'auto', visibility: 'visible' } : { height: 0, transitionEnd: { visibility: 'hidden' } }}
            transition={reduce ? { duration: 0 } : { duration: 0.6, ease: EASE_RESIZE }}
            style={{ overflow: 'hidden' }}
          >
            <div className="deck-acc__inner">{children}</div>
          </motion.div>
        </AccordionPrimitive.Content>
      </AccordionPrimitive.Item>
    </AccordionPrimitive.Root>
  );
}
