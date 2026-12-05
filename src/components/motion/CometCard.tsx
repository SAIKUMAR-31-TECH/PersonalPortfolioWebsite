import React, { useRef, useCallback, useEffect } from 'react';

export interface CometCardProps {
  rotateDepth?: number;
  translateDepth?: number;
  className?: string;
  shellClassName?: string;
  coreClassName?: string;
  children: React.ReactNode;
}

/**
 * Perspective 3D tilt card with idle-gated rAF lerp and warm copper bezel shell.
 * Sleeps at 0% CPU when resting and disables tilt under reduced-motion or touch.
 */
export const CometCard: React.FC<CometCardProps> = ({
  rotateDepth = 10,
  translateDepth = 6,
  className = '',
  shellClassName = '',
  coreClassName = '',
  children,
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const stateRef = useRef({ rx: 0, ry: 0, tx: 0, ty: 0 });
  const wakeRef = useRef<() => void>(() => {});

  const canTilt = () => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  };

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!canTilt()) return;
      const el = wrapRef.current;
      if (!el) return;

      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left - r.width / 2) / Math.max(r.width / 2, 1);
      const ny = (e.clientY - r.top - r.height / 2) / Math.max(r.height / 2, 1);

      stateRef.current = {
        rx: -ny * rotateDepth,
        ry: nx * rotateDepth,
        tx: nx * translateDepth,
        ty: ny * translateDepth,
      };
      wakeRef.current();
    },
    [rotateDepth, translateDepth]
  );

  const handleMouseLeave = useCallback(() => {
    stateRef.current = { rx: 0, ry: 0, tx: 0, ty: 0 };
    wakeRef.current();
  }, []);

  useEffect(() => {
    if (!canTilt()) return;
    let crx = 0;
    let cry = 0;
    let ctx = 0;
    let cty = 0;
    const LERP = 0.09;
    const EPS = 0.01;

    const tick = () => {
      const { rx, ry, tx, ty } = stateRef.current;
      const el = wrapRef.current;

      crx += (rx - crx) * LERP;
      cry += (ry - cry) * LERP;
      ctx += (tx - ctx) * LERP;
      cty += (ty - cty) * LERP;

      if (el) {
        el.style.transform = `perspective(900px) rotateX(${crx.toFixed(3)}deg) rotateY(${cry.toFixed(3)}deg) translate3d(${(ctx * 0.4).toFixed(2)}px, ${(cty * 0.4).toFixed(2)}px, 0)`;
      }

      const settled =
        Math.abs(rx - crx) < EPS &&
        Math.abs(ry - cry) < EPS &&
        Math.abs(tx - ctx) < EPS &&
        Math.abs(ty - cty) < EPS;

      if (settled) {
        crx = rx;
        cry = ry;
        ctx = tx;
        cty = ty;
        if (el) {
          el.style.transform = `perspective(900px) rotateX(${crx.toFixed(3)}deg) rotateY(${cry.toFixed(3)}deg) translate3d(${(ctx * 0.4).toFixed(2)}px, ${(cty * 0.4).toFixed(2)}px, 0)`;
        }
        rafRef.current = null;
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    wakeRef.current = () => {
      if (rafRef.current === null) rafRef.current = requestAnimationFrame(tick);
    };

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    el.addEventListener('mousemove', handleMouseMove, { passive: true });
    el.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseLeave]);

  return (
    <div ref={wrapRef} className={`comet-card-wrap ${className}`}>
      <div className={`comet-card-shell ${shellClassName}`}>
        <div className={`comet-card-core ${coreClassName}`}>{children}</div>
      </div>
    </div>
  );
};
