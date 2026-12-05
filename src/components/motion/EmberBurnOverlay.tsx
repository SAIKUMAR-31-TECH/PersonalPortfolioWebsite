import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { burnControls } from '../../lib/burnControls';

const VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAGMENT = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform float uProgress;
  uniform float uTime;
  uniform float uActive;
  uniform vec2  uResolution;

  const vec3 WHITE_HOT = vec3(0.980, 0.945, 0.900);
  const vec3 EMBER     = vec3(1.000, 0.431, 0.157); // #FF6E28
  const vec3 COPPER    = vec3(0.784, 0.459, 0.212); // #C87536
  const vec3 CHAR      = vec3(0.071, 0.027, 0.012); // #120703

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 345.45));
    p += dot(p, p + 34.345);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i + vec2(0.0, 0.0));
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 5; i++) {
      v += amp * noise(p);
      p = rot * p * 2.0;
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    if (uActive < 0.5) {
      gl_FragColor = vec4(0.0);
      return;
    }

    vec2 st = vUv;
    st.x *= uResolution.x / max(uResolution.y, 1.0);
    st *= 3.0;

    vec2 warp = vec2(
      fbm(st + vec2(0.0, uTime * 0.16)),
      fbm(st + vec2(5.2, 1.3) - uTime * 0.12)
    );
    float n = fbm(st + warp * 0.6 + vec2(0.0, -uTime * 0.09));
    float field = mix(n, vUv.y, 0.72);

    const float EDGE = 0.11;
    const float CHAR_W = 0.09;
    float p = mix(-0.14, 1.0 + EDGE, clamp(uProgress, 0.0, 1.0));
    float d = field - p;
    float flick = 0.82 + 0.18 * noise(vec2(st.x * 6.0 + uTime * 2.0, uTime * 4.0));

    vec3 col;
    float alpha;
    if (d >= 0.0) {
      float t = clamp(d / EDGE, 0.0, 1.0);
      col = mix(WHITE_HOT, EMBER, smoothstep(0.04, 0.42, t));
      col = mix(col, COPPER, smoothstep(0.42, 0.90, t));
      alpha = 1.0 - smoothstep(0.18, 1.0, t);
    } else {
      float u = clamp(-d / CHAR_W, 0.0, 1.0);
      col = mix(WHITE_HOT, EMBER, smoothstep(0.0, 0.25, u));
      col = mix(col, CHAR, smoothstep(0.22, 0.72, u));
      alpha = 1.0 - smoothstep(0.45, 1.0, u);
    }

    float core = max(1.0 - abs(d) / (EDGE * 0.45), 0.0);
    col += WHITE_HOT * pow(core, 3.0) * (0.35 + 0.35 * flick);

    gl_FragColor = vec4(col, alpha * uActive);
  }
`;

/**
 * On-demand WebGL ember-burn boundary overlay adapted from Jonathan Jesni's BurnTransition.
 * Stays idle and completely transparent (0% GPU) except when actively scrubbed across the
 * Journey -> Contact transition boundary.
 */
export const EmberBurnOverlay: React.FC = () => {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    Object.assign(renderer.domElement.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
    });
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      uniforms: {
        uProgress: { value: 0 },
        uActive: { value: 0 },
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      },
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });

    const quad = new THREE.Mesh(geometry, material);
    quad.frustumCulled = false;
    scene.add(quad);

    let rafId = 0;
    const startTime = performance.now();

    const renderFrame = () => {
      rafId = 0;
      const active = burnControls.getActive();
      material.uniforms.uProgress.value = burnControls.getProgress();
      material.uniforms.uActive.value = active ? 1 : 0;
      material.uniforms.uTime.value = (performance.now() - startTime) / 1000;
      renderer.render(scene, camera);

      if (active && !document.hidden) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const invalidate = () => {
      if (!rafId) rafId = requestAnimationFrame(renderFrame);
    };

    burnControls.setInvalidate(invalidate);
    invalidate();

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(w, h);
      material.uniforms.uResolution.value.set(w, h);
      invalidate();
    };

    const onVisibility = () => {
      if (!document.hidden && burnControls.getActive()) invalidate();
    };

    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      burnControls.setInvalidate(null);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="fixed inset-0 z-40 pointer-events-none"
    />
  );
};
