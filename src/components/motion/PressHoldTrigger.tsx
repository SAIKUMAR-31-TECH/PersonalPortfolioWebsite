import React, { useEffect, useRef, useState } from 'react';
import { TOUCH_MEDIA_QUERY, prefersReducedMotion } from '../../lib/motionEnvironment';
import { soundManager } from '../../utils/audio';

interface PressHoldTriggerProps {
  label: string;
  holdLabel?: string;
  touchLabel?: string;
  onComplete: () => void;
  holdMs?: number;
  className?: string;
  icon?: React.ReactNode;
}

/**
 * Interactive press-and-hold control inspired by Lorenzo Lottici's signature
 * tactical UI prompts. Adapts copy between desktop pointer hold and mobile tap,
 * filling a warm copper progress sweep while pressed, plus instant single-click support.
 */
export const PressHoldTrigger: React.FC<PressHoldTriggerProps> = ({
  label,
  holdLabel = 'Hold or click',
  touchLabel = 'Tap to trigger',
  onComplete,
  holdMs = 520,
  className = '',
  icon,
}) => {
  const [progress, setProgress] = useState(0);
  const [isTouch, setIsTouch] = useState(false);
  const [pressed, setPressed] = useState(false);
  const rafRef = useRef(0);
  const startRef = useRef(0);
  const firedRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia(TOUCH_MEDIA_QUERY);
    const update = () => setIsTouch(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => {
      mq.removeEventListener('change', update);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const stopHold = (triggerClickIfShort: boolean) => {
    cancelAnimationFrame(rafRef.current);
    setPressed(false);

    if (!firedRef.current && triggerClickIfShort) {
      soundManager.playClick();
      onComplete();
    }
    firedRef.current = false;
    setProgress(0);
  };

  const startHold = () => {
    if (prefersReducedMotion() || isTouch) {
      soundManager.playClick();
      onComplete();
      return;
    }

    firedRef.current = false;
    setPressed(true);
    startRef.current = performance.now();

    const step = (now: number) => {
      const p = Math.min(1, (now - startRef.current) / holdMs);
      setProgress(p);
      if (p >= 1) {
        firedRef.current = true;
        setPressed(false);
        setProgress(0);
        soundManager.playSuccess();
        onComplete();
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  };

  return (
    <button
      type="button"
      onPointerDown={startHold}
      onPointerUp={() => stopHold(!isTouch)}
      onPointerLeave={() => {
        if (pressed) stopHold(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          soundManager.playClick();
          onComplete();
        }
      }}
      className={`tactile-press relative overflow-hidden inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider text-[#fff4ea] bg-[#241108]/90 border border-[#E07A38]/40 hover:border-[#FFB070] cursor-pointer select-none ${
        pressed ? 'scale-[0.98] translate-y-[1px]' : ''
      } ${className}`.trim()}
    >
      {/* Dynamic copper fill bar driven by press-and-hold */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 bg-gradient-to-r from-[#98451b]/70 via-[#E07A38]/55 to-[#FFB070]/45 transition-none"
        style={{ width: `${Math.round(progress * 100)}%` }}
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {icon}
        <span className="font-semibold text-white">{label}</span>
        <span className="text-[10px] text-[#FFB070]/80 hidden sm:inline">
          · {isTouch ? touchLabel : holdLabel}
        </span>
      </span>
    </button>
  );
};
