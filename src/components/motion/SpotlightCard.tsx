import React, { useEffect, useRef } from 'react';
import { TOUCH_MEDIA_QUERY, prefersReducedMotion } from '../../lib/motionEnvironment';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  spotlightColor?: string;
  spotlightSize?: number;
  intensity?: number;
  borderGlow?: number;
  className?: string;
}

/**
 * Radial pointer-following warm copper spotlight & rim flare card.
 * Adapted from React Bits SpotlightCard (MIT + Commons Clause v1.0).
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor = '#e07a38',
  spotlightSize = 240,
  intensity = 0.2,
  borderGlow = 0.65,
  style,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const disableMotion =
      prefersReducedMotion() || window.matchMedia(TOUCH_MEDIA_QUERY).matches;
    if (disableMotion) return;

    let rafId = 0;
    let targetX = -999;
    let targetY = -999;
    let curX = -999;
    let curY = -999;
    let targetAlpha = 0;
    let curAlpha = 0;

    const tick = () => {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      curAlpha += (targetAlpha - curAlpha) * 0.18;

      el.style.setProperty('--sp-x', `${curX.toFixed(1)}px`);
      el.style.setProperty('--sp-y', `${curY.toFixed(1)}px`);
      el.style.setProperty('--sp-alpha', curAlpha.toFixed(3));

      if (Math.abs(targetAlpha - curAlpha) > 0.005 || targetAlpha > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = el.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      if (curX < -500) {
        curX = targetX;
        curY = targetY;
      }
      targetAlpha = 1;
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      targetAlpha = 0;
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);

    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={`relative isolate overflow-hidden ${className}`.trim()}
      style={{
        ['--sp-x' as string]: '-999px',
        ['--sp-y' as string]: '-999px',
        ['--sp-alpha' as string]: '0',
        ...style,
      }}
      {...rest}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: `calc(var(--sp-alpha, 0) * ${intensity})`,
          background: `radial-gradient(${spotlightSize}px circle at var(--sp-x, -999px) var(--sp-y, -999px), ${spotlightColor}, transparent 75%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] rounded-[inherit] p-[1px]"
        style={{
          opacity: `calc(var(--sp-alpha, 0) * ${borderGlow})`,
          background: `radial-gradient(${Math.round(spotlightSize * 0.85)}px circle at var(--sp-x, -999px) var(--sp-y, -999px), #ffb070, transparent 70%)`,
          WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
          WebkitMaskComposite: 'xor',
          mask: 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)',
        }}
      />
      <div className="relative z-[2] h-full">{children}</div>
    </div>
  );
};
