import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../../lib/motionEnvironment';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface RollingHeadlineProps {
  text: string;
  className?: string;
  animate?: boolean;
  manualTrigger?: boolean;
  align?: 'left' | 'center';
}

export const RollingHeadline: React.FC<RollingHeadlineProps> = ({
  text,
  className = '',
  animate = true,
  manualTrigger = false,
  align = 'left',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!animate || !containerRef.current || prefersReducedMotion()) return;

      const toVars: gsap.TweenVars = {
        yPercent: -500,
        ease: 'power4.out',
        duration: 0.95,
        stagger: 0.015,
      };

      if (!manualTrigger) {
        toVars.scrollTrigger = {
          trigger: containerRef.current,
          start: 'top 88%',
          toggleActions: 'play none none reset',
        };
      }

      gsap.fromTo('.char-track', { yPercent: 0 }, toVars);
    },
    { scope: containerRef, dependencies: [animate, manualTrigger] }
  );

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        overflow: 'hidden',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        width: '100%',
      }}
      aria-label={text}
    >
      {text.split('').map((char, i) => (
        <span
          key={i}
          style={{ position: 'relative', display: 'inline-block', overflow: 'hidden' }}
          aria-hidden="true"
        >
          <span
            className="char-track"
            style={{ display: 'inline-block', willChange: 'transform', position: 'relative' }}
          >
            <span style={{ display: 'inline-block', whiteSpace: 'pre' }}>
              {char === ' ' ? '\u00A0' : char}
            </span>
            {[1, 2, 3, 4, 5].map((ghostIndex) => (
              <span
                key={ghostIndex}
                style={{
                  position: 'absolute',
                  top: `${ghostIndex * 100}%`,
                  left: 0,
                  display: 'inline-block',
                  whiteSpace: 'pre',
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </span>
        </span>
      ))}
    </div>
  );
};
