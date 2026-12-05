import Lenis from 'lenis';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Initializes a single synchronized Lenis + GSAP ScrollTrigger loop.
 * Avoids duplicate CDN scroll libraries and cleans up cleanly on unmount.
 */
export function initSmoothScroll(): () => void {
  if (typeof window === 'undefined') return () => {};
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return () => {};

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
  });

  (window as unknown as { lenis?: Lenis }).lenis = lenis;

  const onLenisScroll = () => ScrollTrigger.update();
  lenis.on('scroll', onLenisScroll);

  const tickerCallback = (time: number) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tickerCallback);
    lenis.off('scroll', onLenisScroll);
    lenis.destroy();
    const w = window as unknown as { lenis?: Lenis };
    if (w.lenis === lenis) {
      delete w.lenis;
    }
  };
}
