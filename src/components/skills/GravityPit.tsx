import React, { useCallback, useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';

const { Engine, Runner, Bodies, Composite, Mouse, MouseConstraint, Body } = Matter;

interface GravityPitProps {
  pills: readonly string[];
}

type PillMetrics = {
  PILL_H: number;
  CHAR_W: number;
  H_PAD: number;
  MIN_W: number;
  GUTTER: number;
  PAD: number;
  FONT: number;
};

function metricsFor(viewportW: number): PillMetrics {
  return viewportW <= 767
    ? { PILL_H: 28, CHAR_W: 6.1, H_PAD: 22, MIN_W: 58, GUTTER: 7, PAD: 14, FONT: 10 }
    : { PILL_H: 34, CHAR_W: 7.2, H_PAD: 34, MIN_W: 72, GUTTER: 8, PAD: 20, FONT: 11 };
}

function pillWidth(text: string, m: PillMetrics) {
  return Math.max(text.length * m.CHAR_W + m.H_PAD, m.MIN_W);
}

const RESET_LABEL = 'Reset';
const resetWidth = (m: PillMetrics) => pillWidth(RESET_LABEL, m) + 18;

function buildStaticGrid(
  containerW: number,
  m: PillMetrics,
  pills: readonly string[],
  firstRowReserve = 0
): { x: number; y: number }[] {
  const positions: { x: number; y: number }[] = [];
  let curX = m.PAD;
  let curY = m.PAD;
  let row = 0;
  const rowH = m.PILL_H + m.GUTTER;

  for (const label of pills) {
    const pw = pillWidth(label, m);
    const limit = containerW - m.PAD - (row === 0 ? firstRowReserve : 0);

    if (curX + pw > limit && curX > m.PAD) {
      curX = m.PAD;
      curY += rowH;
      row++;
    }

    positions.push({ x: curX, y: curY });
    curX += pw + m.GUTTER;
  }

  return positions;
}

/**
 * Interactive Matter.js physics skills playground adapted from Jonathan Jesni's GravityPit.
 * Rests as a clean static grid, activates physics on first drag, pauses offscreen,
 * and supports smooth reset and prefers-reduced-motion.
 */
export const GravityPit: React.FC<GravityPitProps> = ({ pills }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [physicsActive, setPhysicsActive] = useState(false);
  const [parked, setParked] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [resetBox, setResetBox] = useState<{
    top: number;
    right: number;
    width: number;
    height: number;
    font: number;
  } | null>(null);

  const engineRef = useRef<Matter.Engine | null>(null);
  const runnerRef = useRef<Matter.Runner | null>(null);
  const bodiesRef = useRef<Matter.Body[]>([]);
  const rafIdRef = useRef<number>(0);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const mouseRef = useRef<Matter.Mouse | null>(null);
  const mouseConstraintRef = useRef<Matter.MouseConstraint | null>(null);
  const beforeUpdateRef = useRef<(() => void) | null>(null);
  const staticPos = useRef<{ x: number; y: number }[]>([]);
  const parkedRef = useRef(false);
  const syncRef = useRef<(() => void) | null>(null);
  const metricsRef = useRef<PillMetrics>(metricsFor(1280));

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const layoutStaticGrid = useCallback(() => {
    const container = containerRef.current;
    if (!container || engineRef.current) return;

    const m = metricsFor(window.innerWidth);
    metricsRef.current = m;
    const W = container.offsetWidth;
    const positions = buildStaticGrid(W, m, pills, resetWidth(m) + m.GUTTER);
    staticPos.current = positions;
    setResetBox({
      top: m.PAD,
      right: m.PAD,
      width: resetWidth(m),
      height: m.PILL_H,
      font: m.FONT,
    });

    pills.forEach((label, i) => {
      const el = pillRefs.current[i];
      if (!el) return;
      const pw = pillWidth(label, m);
      const pos = positions[i];
      if (!pos) return;

      el.style.width = `${pw}px`;
      el.style.height = `${m.PILL_H}px`;
      el.style.fontSize = `${m.FONT}px`;
      el.style.transformOrigin = `${pw / 2}px ${m.PILL_H / 2}px`;
      el.style.transform = `translate(${pos.x}px, ${pos.y}px) rotate(0rad)`;
      if (!reducedMotion) {
        el.style.transition = 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)';
      }
    });
  }, [pills, reducedMotion]);

  useEffect(() => {
    layoutStaticGrid();
    window.addEventListener('resize', layoutStaticGrid, { passive: true });
    return () => window.removeEventListener('resize', layoutStaticGrid);
  }, [layoutStaticGrid]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    const activatePhysics = () => {
      if (engineRef.current) return;

      const W = container.offsetWidth;
      const H = container.offsetHeight;
      const m = metricsRef.current;

      const engine = Engine.create({ gravity: { y: 1.5 } });
      const world = engine.world;
      engineRef.current = engine;

      const T = 1000;
      const walls = [
        Bodies.rectangle(W / 2, H + T / 2, W + T * 2, T, { isStatic: true }),
        Bodies.rectangle(-(T / 2), H / 2, T, H + T * 2, { isStatic: true }),
        Bodies.rectangle(W + T / 2, H / 2, T, H + T * 2, { isStatic: true }),
        Bodies.rectangle(W / 2, -300 - T / 2, W + T * 2, T, { isStatic: true }),
      ];
      Composite.add(world, walls);

      const positions = staticPos.current;
      const bodies = pills.map((label, i) => {
        const pw = pillWidth(label, m);
        const pos = positions[i] ?? { x: W / 2, y: H / 2 };
        const cx = pos.x + pw / 2;
        const cy = pos.y + m.PILL_H / 2;

        return Bodies.rectangle(cx, cy, pw, m.PILL_H, {
          chamfer: { radius: m.PILL_H / 2 },
          restitution: 0.32,
          friction: 0.12,
          frictionAir: 0.022,
          density: 0.0018,
          label,
          isStatic: false,
        });
      });
      bodiesRef.current = bodies;
      Composite.add(world, bodies);

      const mouse = Mouse.create(container);
      mouseRef.current = mouse;

      const mWheelFn = (mouse as unknown as { mousewheel?: EventListenerOrEventListenerObject })
        .mousewheel;
      if (mWheelFn) {
        (['mousewheel', 'DOMMouseScroll', 'wheel'] as const).forEach((evt) => {
          mouse.element.removeEventListener(evt, mWheelFn);
        });
      }

      const mc = MouseConstraint.create(engine, {
        mouse,
        constraint: {
          stiffness: 0.22,
          render: { visible: false } as never,
        },
      });
      Composite.add(world, mc);
      mouseConstraintRef.current = mc;

      const MAX_SPEED = 22;
      const clampVelocity = () => {
        bodies.forEach((body) => {
          if (body.speed > MAX_SPEED) {
            const scale = MAX_SPEED / body.speed;
            Body.setVelocity(body, {
              x: body.velocity.x * scale,
              y: body.velocity.y * scale,
            });
          }
        });
      };
      beforeUpdateRef.current = clampVelocity;
      Matter.Events.on(engine, 'beforeUpdate', clampVelocity);

      const sync = () => {
        bodies.forEach((body, i) => {
          const el = pillRefs.current[i];
          if (!el) return;
          const pw = pillWidth(pills[i], m);
          const x = body.position.x - pw / 2;
          const y = body.position.y - m.PILL_H / 2;
          el.style.transition = 'none';
          el.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${body.angle.toFixed(4)}rad)`;
        });
        rafIdRef.current = requestAnimationFrame(sync);
      };
      syncRef.current = sync;

      const runner = Runner.create();
      runnerRef.current = runner;
      Runner.run(runner, engine);
      rafIdRef.current = requestAnimationFrame(sync);

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            if (parkedRef.current || rafIdRef.current) return;
            if (runnerRef.current) Runner.run(runnerRef.current, engine);
            rafIdRef.current = requestAnimationFrame(sync);
          } else {
            cancelAnimationFrame(rafIdRef.current);
            rafIdRef.current = 0;
            if (runnerRef.current) Runner.stop(runnerRef.current);
          }
        },
        { rootMargin: '200px' }
      );
      observer.observe(container);
      observerRef.current = observer;

      setPhysicsActive(true);
    };

    container.addEventListener('pointerdown', activatePhysics, { once: true });
    return () => {
      container.removeEventListener('pointerdown', activatePhysics);
    };
  }, [pills, reducedMotion]);

  const resetPit = useCallback(() => {
    const container = containerRef.current;
    if (!container || !engineRef.current) return;

    const m = metricsRef.current;
    const positions = buildStaticGrid(
      container.offsetWidth,
      m,
      pills,
      resetWidth(m) + m.GUTTER
    );
    staticPos.current = positions;

    parkedRef.current = true;
    cancelAnimationFrame(rafIdRef.current);
    rafIdRef.current = 0;
    if (runnerRef.current) Runner.stop(runnerRef.current);

    pills.forEach((_, i) => {
      const el = pillRefs.current[i];
      const pos = positions[i];
      if (!el || !pos) return;
      el.style.transition = reducedMotion
        ? 'none'
        : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)';
      el.style.transitionDelay = reducedMotion ? '0s' : `${Math.min(i * 6, 140)}ms`;
      el.style.transform = `translate(${pos.x}px, ${pos.y}px) rotate(0rad)`;
    });

    setParked(true);
  }, [pills, reducedMotion]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    const resume = () => {
      if (!parkedRef.current) return;
      const engine = engineRef.current;
      if (!engine) return;

      const m = metricsRef.current;
      const positions = staticPos.current;
      bodiesRef.current.forEach((body, i) => {
        const pos = positions[i];
        if (!pos) return;
        const pw = pillWidth(pills[i], m);
        Body.setPosition(body, { x: pos.x + pw / 2, y: pos.y + m.PILL_H / 2 });
        Body.setAngle(body, 0);
        Body.setVelocity(body, { x: 0, y: 0 });
        Body.setAngularVelocity(body, 0);
      });

      pillRefs.current.forEach((el) => el?.style.removeProperty('transition-delay'));

      parkedRef.current = false;
      setParked(false);
      if (runnerRef.current) Runner.run(runnerRef.current, engine);
      if (syncRef.current) rafIdRef.current = requestAnimationFrame(syncRef.current);
    };

    container.addEventListener('pointerdown', resume);
    return () => container.removeEventListener('pointerdown', resume);
  }, [pills, reducedMotion]);

  useEffect(() => {
    return () => {
      observerRef.current?.disconnect();
      observerRef.current = null;
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = 0;

      if (runnerRef.current) Runner.stop(runnerRef.current);

      const engine = engineRef.current;
      if (engine) {
        if (beforeUpdateRef.current) {
          Matter.Events.off(engine, 'beforeUpdate', beforeUpdateRef.current);
        }
        if (mouseConstraintRef.current) {
          Composite.remove(engine.world, mouseConstraintRef.current, true);
        }
        if (mouseRef.current) {
          Mouse.clearSourceEvents(mouseRef.current);
        }
        Composite.clear(engine.world, false, true);
        Engine.clear(engine);
      }

      bodiesRef.current = [];
      beforeUpdateRef.current = null;
      mouseConstraintRef.current = null;
      mouseRef.current = null;
      runnerRef.current = null;
      engineRef.current = null;
    };
  }, [pills, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className={`gravity-pit${physicsActive ? ' physics-active' : ''}`}
      data-lenis-prevent
      role="region"
      aria-label="Interactive skills physics playground, click or drag to activate"
    >
      {!physicsActive && !reducedMotion && (
        <p className="gravity-hint" aria-hidden="true">
          Drag any pill to interact with physics
        </p>
      )}

      {physicsActive && !parked && !reducedMotion && resetBox && (
        <button
          type="button"
          className="gravity-reset"
          aria-label="Reset skills layout"
          onPointerDown={(event) => event.stopPropagation()}
          onMouseDown={(event) => event.stopPropagation()}
          onClick={resetPit}
          style={{
            top: `${resetBox.top}px`,
            right: `${resetBox.right}px`,
            width: `${resetBox.width}px`,
            height: `${resetBox.height}px`,
            fontSize: `${resetBox.font}px`,
          }}
        >
          <span aria-hidden="true">↺</span>
          <span>{RESET_LABEL}</span>
        </button>
      )}

      {pills.map((label, i) => (
        <div
          key={label}
          ref={(el) => {
            pillRefs.current[i] = el;
          }}
          className="gravity-pill"
        >
          {label}
        </div>
      ))}
    </div>
  );
};
