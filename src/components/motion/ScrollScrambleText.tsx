import React, { useRef, useState, useCallback } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { IMMERSIVE_SCROLL_MEDIA_QUERY } from '../../lib/motionEnvironment';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const GLYPHS = '01_[]<>/{}=+*?#'.split('');

export interface ScrambleSegment {
  text: string;
  accent?: boolean;
}

interface ScrollScrambleTextProps {
  segments: ScrambleSegment[];
  duration?: number;
  start?: string;
  className?: string;
  showTick?: boolean;
}

/**
 * Scroll-bound glyph-stamp heading adapted from Jonathan Jesni's ScrollScrambleText.
 * Reserves layout width with an invisible sizer and stamps glyphs left-to-right on scroll entry.
 */
export const ScrollScrambleText: React.FC<ScrollScrambleTextProps> = ({
  segments,
  duration = 560,
  start = 'top 84%',
  className = '',
  showTick = true,
}) => {
  const full = segments.map((s) => s.text).join('');
  const rootRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);

  const [display, setDisplay] = useState(full);
  const [stamping, setStamping] = useState(false);

  const scrambleFrom = useCallback(
    (resolved: number) =>
      full
        .split('')
        .map((ch, i) => {
          if (ch === ' ') return ' ';
          if (i < resolved) return ch;
          return GLYPHS[(Math.random() * GLYPHS.length) | 0];
        })
        .join(''),
    [full]
  );

  const stop = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
  }, []);

  const run = useCallback(() => {
    stop();
    setStamping(true);
    startTimeRef.current = performance.now();

    const tick = (t: number) => {
      const elapsed = t - startTimeRef.current;
      const resolved = Math.floor((elapsed / duration) * full.length);

      if (resolved >= full.length) {
        setDisplay(full);
        setStamping(false);
        return;
      }
      setDisplay(scrambleFrom(resolved));
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [duration, full, scrambleFrom, stop]);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add(IMMERSIVE_SCROLL_MEDIA_QUERY, () => {
        setDisplay(scrambleFrom(0));
        const st = ScrollTrigger.create({
          trigger: root,
          start,
          once: true,
          onEnter: run,
        });

        return () => {
          st.kill();
          stop();
          setStamping(false);
          setDisplay(full);
        };
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  const liveSegments = segments.map((seg, i) => {
    const offset = segments.slice(0, i).reduce((len, s) => len + s.text.length, 0);
    const slice = display.slice(offset, offset + seg.text.length);
    return seg.accent ? (
      <span key={i} className="text-[#FFB070] italic font-normal">
        {slice}
      </span>
    ) : (
      <React.Fragment key={i}>{slice}</React.Fragment>
    );
  });

  return (
    <span ref={rootRef} className={`scramble ${className}`.trim()}>
      {showTick && (
        <span
          className={`scramble-tick${stamping ? ' is-stamping' : ''}`}
          aria-hidden="true"
        />
      )}
      <span className="scramble-stage" aria-hidden="true">
        <span className="scramble-sizer">
          {segments.map((seg, i) =>
            seg.accent ? (
              <span key={i} className="text-[#FFB070] italic font-normal">
                {seg.text}
              </span>
            ) : (
              <React.Fragment key={i}>{seg.text}</React.Fragment>
            )
          )}
        </span>
        <span className="scramble-live">{liveSegments}</span>
      </span>
      <span className="sr-only">{full}</span>
    </span>
  );
};
