export const IMMERSIVE_SCROLL_MEDIA_QUERY =
  '(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

export const TOUCH_MEDIA_QUERY =
  '(max-width: 767px), (hover: none), (pointer: coarse)';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
