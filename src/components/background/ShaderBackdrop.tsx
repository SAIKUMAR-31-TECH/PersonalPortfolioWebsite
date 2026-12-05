import React, { useEffect, useMemo, useRef } from 'react';
import {
  createBackdrop,
  cssBackdrop,
  type Backdrop,
  type BackdropOptions,
} from '../../lib/backdrop/backdrop.mjs';

export interface ShaderBackdropProps extends BackdropOptions {
  className?: string;
  scrim?: string;
}

/**
 * Reusable React wrapper for `nonlineartom/gradient-backdrops`.
 * Mounts a single WebGL backdrop once without restarting on scroll, pauses off-screen
 * and when reduced motion is preferred, and provides a CSS fallback for first paint.
 */
export const ShaderBackdrop: React.FC<ShaderBackdropProps> = ({
  preset,
  style,
  colors,
  params,
  speed = 1,
  grain = 0.08,
  seed = 0,
  animate = true,
  respectReducedMotion = true,
  quality,
  maxPixels,
  mode = 'auto',
  className = '',
  scrim,
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<Backdrop | null>(null);
  const isInitialMount = useRef(true);

  const colorsKey = JSON.stringify(colors ?? null);
  const paramsKey = JSON.stringify(params ?? null);

  const fallbackBackground = useMemo(() => {
    if (!colors || colors.length < 2) return undefined;
    return cssBackdrop('mesh', colors);
  }, [colorsKey]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const options: BackdropOptions = {
      ...(preset ? { preset } : {}),
      style,
      colors,
      params,
      speed,
      grain,
      seed,
      animate,
      respectReducedMotion,
      ...(quality !== undefined ? { quality } : {}),
      ...(maxPixels !== undefined ? { maxPixels } : {}),
      mode,
    };

    const mountBackdrop = () => {
      if (!backdropRef.current) {
        backdropRef.current = createBackdrop(el, options);
      }
    };

    // Defer WebGL shader compilation for off-screen sections so initial Hero video/speech never hitches
    const rect = el.getBoundingClientRect();
    const isNearViewport =
      rect.top <= window.innerHeight + 650 && rect.bottom >= -650;

    if (isNearViewport || typeof IntersectionObserver === 'undefined') {
      mountBackdrop();
      return () => {
        backdropRef.current?.destroy();
        backdropRef.current = null;
        isInitialMount.current = true;
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          mountBackdrop();
          observer.disconnect();
        }
      },
      { rootMargin: '650px 0px' }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      backdropRef.current?.destroy();
      backdropRef.current = null;
      isInitialMount.current = true;
    };
    // Mount once per component instance so scroll never restarts the shader animation
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    backdropRef.current?.set({
      ...(preset ? { preset } : {}),
      style,
      colors,
      params,
      speed,
      grain,
      seed,
      animate,
      respectReducedMotion,
      ...(quality !== undefined ? { quality } : {}),
      ...(maxPixels !== undefined ? { maxPixels } : {}),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset, style, colorsKey, paramsKey, speed, grain, seed, animate, respectReducedMotion, quality, maxPixels]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none overflow-hidden z-0 select-none ${className}`}
      style={fallbackBackground ? { background: fallbackBackground } : undefined}
    >
      {scrim && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: scrim }}
        />
      )}
    </div>
  );
};
