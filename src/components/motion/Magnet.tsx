import React, { useEffect, useRef } from 'react';
import { TOUCH_MEDIA_QUERY, prefersReducedMotion } from '../../lib/motionEnvironment';

interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  strength?: number;
  maxOffset?: number;
  className?: string;
}

/**
 * Spring-damped magnetic attraction toward pointer on desktop.
 * Adapted from React Bits Magnet (MIT + Commons Clause v1.0).
 */
export const Magnet: React.FC<MagnetProps> = ({
  children,
  padding = 36,
  strength = 0.24,
  maxOffset = 10,
  className = 'inline-block',
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return;

    const disableMotion =
      prefersReducedMotion() || window.matchMedia(TOUCH_MEDIA_QUERY).matches;
    if (disableMotion) return;

    let rafId = 0;
    let curX = 0;
    let curY = 0;
    let targetX = 0;
    let targetY = 0;

    const step = () => {
      curX += (targetX - curX) * 0.16;
      curY += (targetY - curY) * 0.16;
      inner.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;

      if (Math.hypot(targetX - curX, targetY - curY) > 0.08) {
        rafId = requestAnimationFrame(step);
      } else {
        inner.style.transform = targetX === 0 && targetY === 0 ? '' : inner.style.transform;
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = wrap.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const outX = Math.max(0, Math.abs(dx) - rect.width / 2);
      const outY = Math.max(0, Math.abs(dy) - rect.height / 2);

      if (Math.hypot(outX, outY) <= padding) {
        targetX = Math.max(-maxOffset, Math.min(maxOffset, dx * strength));
        targetY = Math.max(-maxOffset, Math.min(maxOffset, dy * strength));
      } else {
        targetX = 0;
        targetY = 0;
      }
      if (!rafId) rafId = requestAnimationFrame(step);
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = requestAnimationFrame(step);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    wrap.addEventListener('pointerleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(rafId);
      inner.style.transform = '';
    };
  }, [maxOffset, padding, strength]);

  return (
    <div ref={wrapRef} className={className}>
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
};
