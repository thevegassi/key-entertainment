'use client';

import type { ReactNode } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

/* Фирменный раскрывающийся блок: shadcn Accordion + навигаторская плашка с «+» (.deck-details).
   Один пункт, закрыт по умолчанию. Содержимое остаётся в DOM для SEO. */
export default function DeckAccordion({ title, children, className }: { title: ReactNode; children: ReactNode; className?: string }) {
  return (
    <Accordion type="single" collapsible className={className ? `deck-details ${className}` : 'deck-details'}>
      <AccordionItem value="item" className="border-0">
        <AccordionTrigger className="deck-acc__trigger" icon={<span className="deck-details__icon" aria-hidden="true" />}>
          {title}
        </AccordionTrigger>
        <AccordionContent className="pt-3 pb-0">{children}</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
