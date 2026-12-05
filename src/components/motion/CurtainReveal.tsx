import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IMMERSIVE_SCROLL_MEDIA_QUERY, TOUCH_MEDIA_QUERY } from '../../lib/motionEnvironment';

gsap.registerPlugin(ScrollTrigger);

interface CurtainRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}

/**
 * Soft-feathered vertical mask reveal adapted from Lorenzo Lottici's "tendina"
 * curtain text reveal. Sweeps a 300%-tall gradient mask via GSAP ScrollTrigger.
 */
export const CurtainReveal: React.FC<CurtainRevealProps> = ({
  children,
  className = '',
  delay = 0,
  duration = 0.85,
}) => {
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add(IMMERSIVE_SCROLL_MEDIA_QUERY, () => {
      gsap.fromTo(
        el,
        {
          y: 16,
          maskPosition: '0% 0%',
          WebkitMaskPosition: '0% 0%',
        },
        {
          y: 0,
          maskPosition: '0% 100%',
          WebkitMaskPosition: '0% 100%',
          duration,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,maskPosition,WebkitMaskPosition,maskImage,WebkitMaskImage,maskSize,WebkitMaskSize',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );
    });

    mm.add(TOUCH_MEDIA_QUERY, () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.fromTo(
        el,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          delay,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, [delay, duration]);

  return (
    <div ref={elRef} className={`curtain-reveal ${className}`.trim()}>
      {children}
    </div>
  );
};
