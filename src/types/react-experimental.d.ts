import 'react';

/* Next 15.5 + experimental.viewTransition: компонент отдаётся как unstable_ViewTransition,
   а @types/react его не объявляет — описываем нужное подмножество. */
declare module 'react' {
  export const unstable_ViewTransition: ExoticComponent<{
    children?: ReactNode;
    default?: string;
    enter?: string;
    exit?: string;
    update?: string;
    share?: string;
    name?: string;
  }>;
}
