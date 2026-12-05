import React, { useRef, useState, useLayoutEffect, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { IMMERSIVE_SCROLL_MEDIA_QUERY } from '../../lib/motionEnvironment';

gsap.registerPlugin(useGSAP);

interface MotionBorderProps {
  borderRadius?: number;
  dotColor?: string;
  dotSize?: number;
  duration?: number;
  trackColor?: string;
  trackWidth?: number;
  borderPadding?: number;
  bridgePosition?: number;
  bridgeCurveRadius?: number;
  cardGapPx?: number;
}

/**
 * Animated SVG "H" circuit border adapted from Jonathan Jesni's MotionBorder.
 * Connects two side-by-side cards on desktop with gliding copper light packets.
 */
export const MotionBorder: React.FC<MotionBorderProps> = ({
  borderRadius = 22,
  dotColor = 'rgba(255, 110, 40, 0.95)',
  dotSize = 4.5,
  duration = 11,
  trackColor = 'rgba(224, 122, 56, 0.18)',
  trackWidth = 1,
  borderPadding = 6,
  bridgePosition = 0.36,
  bridgeCurveRadius = 10,
  cardGapPx = 32,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dot1Refs = useRef<Array<SVGCircleElement | null>>([]);
  const dot2Refs = useRef<Array<SVGCircleElement | null>>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [enabled, setEnabled] = useState(false);

  const N = 120;
  const pathPointsRef = useRef<{ x: number; y: number }[]>([]);
  const pathLengthRef = useRef<number>(0);

  useEffect(() => {
    const media = window.matchMedia(IMMERSIVE_SCROLL_MEDIA_QUERY);
    const update = () => setEnabled(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const pathD = React.useMemo(() => {
    if (!enabled || size.w <= 768 || size.h === 0) return '';

    const W = size.w;
    const H = size.h;
    const pad = borderPadding;
    const r = borderRadius + pad;
    const cr = bridgeCurveRadius;
    const cardW = (W - cardGapPx) / 2;

    const lL = -pad;
    const lR = cardW + pad;
    const lT = -pad;
    const lB = H + pad;

    const rL = cardW + cardGapPx - pad;
    const rR = W + pad;
    const rT = -pad;
    const rB = H + pad;

    const upperBridgeY = lT + (lB - lT) * bridgePosition;
    const lowerBridgeY = lB - (lB - lT) * bridgePosition;

    return [
      `M ${lL + r},${lT}`,
      `L ${lR - r},${lT}`,
      `Q ${lR},${lT} ${lR},${lT + r}`,
      `L ${lR},${upperBridgeY - cr}`,
      `Q ${lR},${upperBridgeY} ${lR + cr},${upperBridgeY}`,
      `L ${rL - cr},${upperBridgeY}`,
      `Q ${rL},${upperBridgeY} ${rL},${upperBridgeY - cr}`,
      `L ${rL},${rT + r}`,
      `Q ${rL},${rT} ${rL + r},${rT}`,
      `L ${rR - r},${rT}`,
      `Q ${rR},${rT} ${rR},${rT + r}`,
      `L ${rR},${rB - r}`,
      `Q ${rR},${rB} ${rR - r},${rB}`,
      `L ${rL + r},${rB}`,
      `Q ${rL},${rB} ${rL},${rB - r}`,
      `L ${rL},${lowerBridgeY + cr}`,
      `Q ${rL},${lowerBridgeY} ${rL - cr},${lowerBridgeY}`,
      `L ${lR + cr},${lowerBridgeY}`,
      `Q ${lR},${lowerBridgeY} ${lR},${lowerBridgeY + cr}`,
      `L ${lR},${lB - r}`,
      `Q ${lR},${lB} ${lR - r},${lB}`,
      `L ${lL + r},${lB}`,
      `Q ${lL},${lB} ${lL},${lB - r}`,
      `L ${lL},${lT + r}`,
      `Q ${lL},${lT} ${lL + r},${lT}`,
      'Z',
    ].join(' ');
  }, [enabled, size.w, size.h, borderRadius, borderPadding, bridgePosition, bridgeCurveRadius, cardGapPx]);

  useLayoutEffect(() => {
    const svg = svgRef.current;
    const parent = svg?.parentElement;
    if (!parent) return;

    const measure = () => {
      const { width, height } = parent.getBoundingClientRect();
      setSize((prev) =>
        Math.abs(prev.w - width) > 0.5 || Math.abs(prev.h - height) > 0.5
          ? { w: width, h: height }
          : prev
      );
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(parent);
    return () => ro.disconnect();
  }, []);

  useGSAP(
    () => {
      const path = pathRef.current;
      if (!path || !pathD) return;

      const totalLen = path.getTotalLength();
      if (!totalLen) return;

      const samples = 1000;
      const pts: { x: number; y: number }[] = [];
      for (let i = 0; i <= samples; i++) {
        const pt = path.getPointAtLength((i / samples) * totalLen);
        pts.push({ x: pt.x, y: pt.y });
      }
      pathPointsRef.current = pts;
      pathLengthRef.current = totalLen;

      const getPosAt = (dist: number) => {
        const pArr = pathPointsRef.current;
        if (!pArr.length) return { x: 0, y: 0 };
        const wrapped = ((dist % totalLen) + totalLen) % totalLen;
        const idx = Math.floor((wrapped / totalLen) * samples);
        return pArr[Math.min(idx, samples)];
      };

      const proxy = { t: 0 };
      const tailSpan = 0.085;

      const tween = gsap.to(proxy, {
        t: 1,
        duration,
        repeat: -1,
        ease: 'none',
        onUpdate: () => {
          const baseProgress = proxy.t;
          for (let i = 0; i < N; i++) {
            const frac = i / (N - 1);
            const dist1 = (baseProgress - frac * tailSpan) * totalLen;
            const pos1 = getPosAt(dist1);
            const c1 = dot1Refs.current[i];
            if (c1) {
              c1.setAttribute('cx', pos1.x.toFixed(1));
              c1.setAttribute('cy', pos1.y.toFixed(1));
            }

            const dist2 = (baseProgress + 0.5 - frac * tailSpan) * totalLen;
            const pos2 = getPosAt(dist2);
            const c2 = dot2Refs.current[i];
            if (c2) {
              c2.setAttribute('cx', pos2.x.toFixed(1));
              c2.setAttribute('cy', pos2.y.toFixed(1));
            }
          }
        },
      });

      return () => tween.kill();
    },
    { dependencies: [pathD, duration] }
  );

  const circles = React.useMemo(
    () =>
      Array.from({ length: N }, (_, i) => {
        const t = 1 - i / N;
        const opacity = Math.pow(t, 2.2) * 0.92;
        const r = Math.max(0.4, (dotSize / 2) * (0.28 + 0.72 * t));
        return { i, opacity, r };
      }),
    [dotSize]
  );

  return (
    <svg
      ref={svgRef}
      width="100%"
      height="100%"
      viewBox={size.w > 0 && size.h > 0 ? `0 0 ${size.w} ${size.h}` : undefined}
      aria-hidden="true"
      className="pointer-events-none"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'visible',
        zIndex: 0,
        display: pathD ? 'block' : 'none',
      }}
    >
      {pathD && (
        <>
          <path
            ref={pathRef}
            d={pathD}
            fill="none"
            stroke={trackColor}
            strokeWidth={trackWidth}
          />
          {circles.map(({ i, opacity, r }) => (
            <React.Fragment key={i}>
              <circle
                ref={(el) => {
                  dot1Refs.current[i] = el;
                }}
                r={r}
                fill={dotColor}
                fillOpacity={opacity}
              />
              <circle
                ref={(el) => {
                  dot2Refs.current[i] = el;
                }}
                r={r}
                fill={dotColor}
                fillOpacity={opacity}
              />
            </React.Fragment>
          ))}
        </>
      )}
    </svg>
  );
};
