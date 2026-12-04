/** Motion 2.0 (см. DESIGN.md §7). Сцена, а не подсветка: маски, выезд снизу 24–48px, одна expo-out кривая,
 *  ступенчатость, скролл-связанные эффекты как progressive enhancement.
 *  Запрещено: bounce, spring/overshoot, вращение больше ±10°, зацикленные эффекты внутри текста,
 *  любые эффекты при prefers-reduced-motion. Компоненты animate-ui приходят со spring — заменяйте на эти значения. */
export const BRAND_EASE = [0.2, 0, 0.2, 1] as const;       // UI-состояния: hover, цвет, фокус (180–320ms)
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;        // сцена: вход, выезд, раскрытие (700–1100ms)
export const EASE_RESIZE = [0.65, 0, 0.35, 1] as const;     // изменение высоты (аккордеоны), 600ms
export const brandTransition = { type: 'tween', duration: 0.28, ease: BRAND_EASE } as const;
export const sceneTransition = { type: 'tween', duration: 0.9, ease: EASE_OUT } as const;
export const instantTransition = { duration: 0 } as const;
