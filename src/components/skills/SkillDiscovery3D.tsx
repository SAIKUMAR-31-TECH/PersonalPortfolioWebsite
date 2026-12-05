import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Database,
  Wrench,
  Cpu,
  Layers,
  Sparkles,
  LayoutGrid,
  Atom,
  ChevronRight,
} from 'lucide-react';
import { SKILL_DISCOVERY_CATEGORIES } from '../../data/skillsDiscoveryData';
import { soundManager } from '../../utils/audio';
import { SpotlightCard } from '../motion/SpotlightCard';
import { BorderBeam } from '../motion/BorderBeam';
import { GravityPit } from './GravityPit';

export const SkillDiscovery3D: React.FC = () => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'matrix' | 'physics'>('matrix');
  const currentCategory = SKILL_DISCOVERY_CATEGORIES[activeCategoryIndex];

  const allSkillNames = useMemo(
    () =>
      Array.from(
        new Set(
          SKILL_DISCOVERY_CATEGORIES.flatMap((cat) => cat.technologies.map((t) => t.name))
        )
      ),
    []
  );

  const handleSelectCategory = (index: number) => {
    setViewMode('matrix');
    if (index === activeCategoryIndex) return;
    soundManager.playClick();
    setActiveCategoryIndex(index);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= SKILL_DISCOVERY_CATEGORIES.length) {
        soundManager.playClick();
        setViewMode('matrix');
        setActiveCategoryIndex(num - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const getCategoryIcon = (id: string, className = 'w-4 h-4') => {
    switch (id) {
      case 'web-dev':
        return <Layers className={className} />;
      case 'databases':
        return <Database className={className} />;
      case 'tools-platforms':
        return <Wrench className={className} />;
      case 'ai-design':
        return <Sparkles className={className} />;
      default:
        return <Cpu className={className} />;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
      {/* LEFT (4 cols): Vertical Domain Spine Selector + Mode Toggle */}
      <div className="lg:col-span-4 space-y-4">
        <div className="space-y-2.5">
          {SKILL_DISCOVERY_CATEGORIES.map((cat, idx) => {
            const isActive = viewMode === 'matrix' && activeCategoryIndex === idx;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectCategory(idx)}
                className={`skills-spine-item group relative w-full text-left rounded-2xl p-4 border transition-all duration-300 cursor-pointer flex items-center justify-between gap-3 ${
                  isActive
                    ? 'bg-[#1c0c05]/95 border-[#E07A38]/55 shadow-[0_14px_34px_-12px_rgba(224,122,56,0.28)]'
                    : 'bg-[#120703]/72 border-white/[0.08] hover:border-[#E07A38]/35 hover:bg-[#180a04]/85'
                }`}
                aria-selected={isActive}
              >
                {/* Sliding Copper Spine Indicator */}
                {isActive && (
                  <motion.span
                    layoutId="skillSpineActiveBar"
                    className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full"
                    style={{ backgroundColor: cat.themeColor }}
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  />
                )}

                <div className="flex items-center gap-3.5 min-w-0 pl-1">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border transition-colors ${
                      isActive
                        ? 'bg-[#E07A38]/18 border-[#E07A38]/45'
                        : 'bg-white/[0.03] border-white/[0.07]'
                    }`}
                    style={{ color: isActive ? cat.themeColor : '#D4B29E' }}
                  >
                    {getCategoryIcon(cat.id, 'w-4 h-4')}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-[#E07A38]">
                        {cat.indexStr}
                      </span>
                      <span className="font-display font-semibold text-sm sm:text-base text-white truncate">
                        {cat.title}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#D4B29E]/75 truncate mt-0.5 font-light">
                      {cat.technologies.length} core technologies
                    </p>
                  </div>
                </div>

                <ChevronRight
                  className={`w-4 h-4 flex-shrink-0 transition-transform duration-300 ${
                    isActive
                      ? 'text-[#FFB070] translate-x-0.5'
                      : 'text-neutral-500 group-hover:text-[#D4B29E] group-hover:translate-x-0.5'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Mode Switcher + Keyboard Prompt */}
        <div className="skills-spine-item p-1.5 rounded-2xl bg-[#120703]/85 border border-white/[0.08] grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              setViewMode('matrix');
            }}
            className={`py-2 px-3 rounded-xl text-xs font-mono flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              viewMode === 'matrix'
                ? 'bg-[#E07A38]/20 text-[#FFB070] border border-[#E07A38]/45'
                : 'text-neutral-400 hover:text-white border border-transparent'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Domain Deck</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              setViewMode('physics');
            }}
            className={`py-2 px-3 rounded-xl text-xs font-mono flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              viewMode === 'physics'
                ? 'bg-[#E07A38]/20 text-[#FFB070] border border-[#E07A38]/45'
                : 'text-neutral-400 hover:text-white border border-transparent'
            }`}
          >
            <Atom className="w-3.5 h-3.5" />
            <span>Physics Pit</span>
          </button>
        </div>

        <p className="skills-spine-item text-[11px] font-mono text-[#D4B29E]/65 px-1 hidden lg:block">
          Keys [1 - {SKILL_DISCOVERY_CATEGORIES.length}] switch domains cleanly
        </p>
      </div>

      {/* RIGHT (8 cols): Kinetic Asymmetric Skill Deck OR Interactive Physics Pit */}
      <div className="lg:col-span-8 skills-deck-stage">
        <div className="relative rounded-3xl glass-panel border border-white/10 p-5 sm:p-7 overflow-hidden shadow-2xl min-h-[420px]">
          <BorderBeam size={210} durationSec={12} />

          <AnimatePresence mode="wait">
            {viewMode === 'matrix' ? (
              <motion.div
                key={currentCategory.id}
                initial={{ opacity: 0, x: 28, rotateY: -6 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: -24, rotateY: 5 }}
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 space-y-6 text-left"
              >
                {/* Domain Header Strip */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-white/[0.08]">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#FFB070]">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: currentCategory.themeColor }}
                      />
                      <span>
                        Domain {currentCategory.indexStr} // {currentCategory.subtitle}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                      {currentCategory.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#D4B29E] font-light max-w-2xl">
                      {currentCategory.description}
                    </p>
                  </div>
                </div>

                {/* Staggered Cascade Skill Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {currentCategory.technologies.map((tech, techIdx) => (
                    <motion.div
                      key={tech.id}
                      initial={{ opacity: 0, y: 16, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        duration: 0.32,
                        delay: techIdx * 0.05,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <SpotlightCard
                        className="h-full rounded-2xl bg-[#160904]/90 border border-white/[0.08] p-4 sm:p-5 transition-colors hover:border-[#E07A38]/45"
                        spotlightColor={currentCategory.themeColor}
                        spotlightSize={210}
                      >
                        <div className="space-y-3">
                          <div className="flex items-start justify-between gap-2">
                            <div className="space-y-0.5 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-[10px] text-[#E07A38]">
                                  {String(techIdx + 1).padStart(2, '0')}
                                </span>
                                <h4 className="font-display font-bold text-base sm:text-lg text-white truncate">
                                  {tech.name}
                                </h4>
                              </div>
                              <p
                                className="text-[11px] font-mono truncate"
                                style={{ color: currentCategory.themeColor }}
                              >
                                {tech.role}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1.5 pt-0.5">
                            {tech.tags.slice(0, 2).map((tag) => (
                              <span
                                key={tag}
                                className="px-2.5 py-0.5 rounded-md text-[10px] font-mono bg-white/[0.04] text-[#e7d4c6] border border-white/[0.07]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </SpotlightCard>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="physics-pit-view"
                initial={{ opacity: 0, scale: 0.97, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 space-y-4 text-left"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                  <div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                      Interactive Physics Stack
                    </h3>
                    <p className="text-xs text-[#D4B29E] font-light">
                      Grab, toss, and collide all {allSkillNames.length} technologies in real time.
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-[#E07A38]/15 text-[#FFB070] border border-[#E07A38]/30">
                    Matter.js Simulation
                  </span>
                </div>

                <GravityPit pills={allSkillNames} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
