import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { IMMERSIVE_SCROLL_MEDIA_QUERY } from '../../lib/motionEnvironment';

gsap.registerPlugin(useGSAP);

/**
 * Gives safe [data-skew] editorial prose blocks a subtle ±1.5deg inertia lean
 * during fast desktop scrolling and settles cleanly back to 0deg at rest.
 */
export const ScrollVelocitySkew: React.FC = () => {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(IMMERSIVE_SCROLL_MEDIA_QUERY, () => {
      const targets = gsap.utils.toArray<HTMLElement>('[data-skew]');
      if (!targets.length) return;

      const setters = targets.map((el) =>
        gsap.quickTo(el, 'skewY', { duration: 0.48, ease: 'power3' })
      );

      let lastY = window.scrollY;
      let lastSkewTime = 0;
      let lastApplied = 0;

      const apply = (_time: number, deltaTime: number) => {
        const now = performance.now();
        if (now - lastSkewTime < 16) return;
        lastSkewTime = now;

        const y = window.scrollY;
        const v = deltaTime > 0 ? ((y - lastY) / deltaTime) * 1000 : 0;
        lastY = y;

        const skew = gsap.utils.clamp(-1.5, 1.5, v / -600);
        if (skew === 0 && lastApplied === 0) return;

        for (const set of setters) set(skew);
        lastApplied = skew;
      };

      gsap.ticker.add(apply);

      return () => {
        gsap.ticker.remove(apply);
        gsap.set(targets, { skewY: 0 });
      };
    });

    return () => mm.revert();
  });

  return null;
};
