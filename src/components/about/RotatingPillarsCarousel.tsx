import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Ear,
  Brain,
  ShieldAlert,
  Flame,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { prefersReducedMotion } from '../../lib/motionEnvironment';

export interface ExecutionPillar {
  title: string;
  description: string;
}

const PILLAR_ICONS = [Ear, Brain, ShieldAlert, Flame, TrendingUp];

interface RotatingPillarsCarouselProps {
  pillars: readonly ExecutionPillar[];
}

/**
 * Continuous 3D rotating wheel showcase for the Five Pillars of Execution.
 * Automatically rotates smoothly across all 5 pillars without relying on hover,
 * while supporting direct click, prev/next stepping, and reduced-motion accessibility.
 */
export const RotatingPillarsCarousel: React.FC<RotatingPillarsCarouselProps> = ({ pillars }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = pillars.length;

  useEffect(() => {
    if (paused || prefersReducedMotion() || count <= 1) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % count);
    }, 2800);
    return () => window.clearInterval(id);
  }, [paused, count]);

  const step = (delta: number) => {
    setActiveIdx((prev) => (prev + delta + count) % count);
  };

  const getOffset = (index: number) => {
    let diff = index - activeIdx;
    const half = Math.floor(count / 2);
    if (diff > half) diff -= count;
    if (diff < -half) diff += count;
    return diff;
  };

  return (
    <div
      className="relative w-full py-4 select-none"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      {/* 3D Carousel Stage */}
      <div
        className="relative mx-auto h-[230px] sm:h-[245px] w-full max-w-5xl flex items-center justify-center overflow-hidden"
        style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
      >
        {pillars.map((pillar, idx) => {
          const offset = getOffset(idx);
          const abs = Math.abs(offset);
          const isCenter = offset === 0;
          const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];

          const translateX = offset * 215;
          const translateZ = -abs * 115;
          const rotateY = -offset * 24;
          const scale = isCenter ? 1 : abs === 1 ? 0.86 : 0.72;
          const opacity = isCenter ? 1 : abs === 1 ? 0.65 : 0.28;

          return (
            <motion.button
              key={pillar.title}
              type="button"
              onClick={() => setActiveIdx(idx)}
              animate={{
                x: translateX,
                z: translateZ,
                rotateY,
                scale,
                opacity,
              }}
              transition={{
                type: 'spring',
                stiffness: 190,
                damping: 24,
              }}
              style={{
                zIndex: 20 - abs,
                transformStyle: 'preserve-3d',
              }}
              className={`absolute w-[275px] sm:w-[310px] rounded-2xl p-6 text-left cursor-pointer border transition-colors ${
                isCenter
                  ? 'bg-[#1a0b05]/95 border-[#E07A38]/65 shadow-[0_24px_50px_-14px_rgba(224,122,56,0.32)]'
                  : 'bg-[#120703]/85 border-white/[0.08] shadow-xl'
              }`}
              aria-current={isCenter ? 'true' : undefined}
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                      isCenter
                        ? 'bg-[#E07A38]/20 border-[#FFB070]/50 text-[#FFB070]'
                        : 'bg-white/[0.04] border-white/[0.08] text-[#E07A38]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-[11px] text-[#FFB070]/80">
                    {String(idx + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                  </span>
                </div>

                <h4 className="font-display font-semibold text-base text-white">
                  {pillar.title}
                </h4>

                <p className="text-xs sm:text-sm text-[#D4B29E] leading-relaxed font-light">
                  {pillar.description}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Controls & Progress Dots */}
      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous pillar"
          className="w-8 h-8 rounded-full bg-[#1a0b05]/90 border border-white/[0.1] hover:border-[#E07A38]/60 text-[#fff4ea] flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2">
          {pillars.map((p, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={p.title}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`Focus ${p.title}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  active ? 'w-7 bg-[#E07A38]' : 'w-2 bg-white/20 hover:bg-[#FFB070]/60'
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next pillar"
          className="w-8 h-8 rounded-full bg-[#1a0b05]/90 border border-white/[0.1] hover:border-[#E07A38]/60 text-[#fff4ea] flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
