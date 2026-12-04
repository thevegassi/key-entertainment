import { unstable_ViewTransition as ViewTransition } from 'react';

/* Смена страницы: template пересоздаётся при каждой навигации, поэтому <ViewTransition>
   получает enter/exit. Шапка и футер лежат в layout и остаются статичными (DESIGN.md §7.4).
   Стили — `::view-transition-*(.page-in/.page-out)` в globals.css. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition default="none" enter="page-in" exit="page-out">
      {children}
    </ViewTransition>
  );
}
