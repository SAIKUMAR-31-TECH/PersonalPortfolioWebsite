import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IMMERSIVE_SCROLL_MEDIA_QUERY } from '../../lib/motionEnvironment';

gsap.registerPlugin(ScrollTrigger);

interface SvgPathDrawProps {
  children: React.ReactNode;
  className?: string;
  viewBox?: string;
  scrub?: boolean | number;
  duration?: number;
  stagger?: number;
}

/**
 * Self-drawing architectural SVG strokes scrubbed or triggered via GSAP ScrollTrigger.
 * Adapted from Motion Primitives SvgPathDraw (MIT) for Vite + GSAP.
 */
export const SvgPathDraw: React.FC<SvgPathDrawProps> = ({
  children,
  className = '',
  viewBox = '0 0 800 120',
  scrub = false,
  duration = 1.35,
  stagger = 0.14,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const mm = gsap.matchMedia();
    mm.add(IMMERSIVE_SCROLL_MEDIA_QUERY, () => {
      const shapes = Array.from(
        svg.querySelectorAll<SVGGeometryElement>('path, line, polyline, rect, circle')
      );
      if (shapes.length === 0) return;

      shapes.forEach((shape) => {
        const len = shape.getTotalLength();
        gsap.set(shape, { strokeDasharray: len, strokeDashoffset: len });
      });

      gsap.to(shapes, {
        strokeDashoffset: 0,
        duration,
        stagger,
        ease: scrub ? 'none' : 'power2.inOut',
        scrollTrigger: {
          trigger: svg,
          start: 'top 86%',
          end: scrub ? 'bottom 45%' : undefined,
          scrub: scrub ? 0.5 : false,
          once: !scrub,
        },
      });
    });

    return () => mm.revert();
  }, [duration, scrub, stagger]);

  return (
    <svg
      ref={svgRef}
      viewBox={viewBox}
      aria-hidden="true"
      className={className}
      fill="none"
    >
      {children}
    </svg>
  );
};
