import React, { useRef } from 'react';
import { TOUCH_MEDIA_QUERY, prefersReducedMotion } from '../../lib/motionEnvironment';

interface GlareHoverProps {
  children: React.ReactNode;
  glareColor?: string;
  glareOpacity?: number;
  className?: string;
}

/**
 * Specular diagonal glare sweep + rim highlight on pointer entry.
 * Adapted from React Bits GlareHover (MIT + Commons Clause v1.0).
 */
export const GlareHover: React.FC<GlareHoverProps> = ({
  children,
  glareColor = 'rgba(255, 196, 140, 0.35)',
  glareOpacity = 0.85,
  className = '',
}) => {
  const streakRef = useRef<HTMLDivElement>(null);

  const triggerSweep = () => {
    const streak = streakRef.current;
    if (!streak || prefersReducedMotion() || window.matchMedia(TOUCH_MEDIA_QUERY).matches) return;

    streak.getAnimations().forEach((a) => a.cancel());
    streak.animate(
      [
        { transform: 'translate(-120%, -120%) rotate(-32deg)', opacity: 0 },
        { transform: 'translate(-20%, -20%) rotate(-32deg)', opacity: glareOpacity, offset: 0.45 },
        { transform: 'translate(130%, 130%) rotate(-32deg)', opacity: 0 },
      ],
      { duration: 720, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
    );
  };

  return (
    <div
      onMouseEnter={triggerSweep}
      className={`relative overflow-hidden ${className}`.trim()}
    >
      {children}
      <div
        ref={streakRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-1/2 -left-1/2 w-[180%] h-[42%] opacity-0 z-20"
        style={{
          background: `linear-gradient(180deg, transparent 0%, ${glareColor} 50%, transparent 100%)`,
        }}
      />
    </div>
  );
};
