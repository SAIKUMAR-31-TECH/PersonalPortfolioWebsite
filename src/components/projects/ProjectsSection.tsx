import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ExternalLink,
  CheckCircle2,
  Info,
  X,
  Server,
} from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import type { Project } from '../../types';
import { soundManager } from '../../utils/audio';
import { ProjectsPrismBackdrop } from '../background/SectionBackdrop';
import { ScrollScrambleText } from '../motion/ScrollScrambleText';
import { CurtainReveal } from '../motion/CurtainReveal';
import { HoverScrambleText } from '../motion/HoverScrambleText';
import { PressHoldTrigger } from '../motion/PressHoldTrigger';
import { CometCard } from '../motion/CometCard';
import { SpotlightCard } from '../motion/SpotlightCard';
import { GlareHover } from '../motion/GlareHover';
import { MotionBorder } from '../motion/MotionBorder';
import { Magnet } from '../motion/Magnet';
import { IMMERSIVE_SCROLL_MEDIA_QUERY, TOUCH_MEDIA_QUERY } from '../../lib/motionEnvironment';

gsap.registerPlugin(ScrollTrigger);

export const ProjectsSection: React.FC = () => {
  const [selectedArchProject, setSelectedArchProject] = useState<Project | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const projectItemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const PROJECT_MEDIA: Record<string, { src: string; alt: string; caption: string }> = {
    'viksit-civifix': {
      src: '/projects/civifix.jpg',
      alt: 'Viksit Civifix — Smart Civic Resolution Platform geospatial visualization',
      caption: 'MERN Stack · Citizen & Department Portals',
    },
    'employee-attendance': {
      src: '/projects/attendance.jpg',
      alt: 'Employee Attendance Tracking System analytics dashboard visualization',
      caption: 'React + Chart.js · Workforce Analytics',
    },
  };

  const renderProjectVisual = (project: Project) => {
    const media = PROJECT_MEDIA[project.id] || PROJECT_MEDIA['viksit-civifix'];
    return (
      <div className="group relative w-full h-full min-h-[340px] sm:min-h-[400px] rounded-[18px] overflow-hidden bg-[#100703]">
        <img
          src={media.src}
          alt={media.alt}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          loading="lazy"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120703]/85 via-[#120703]/15 to-transparent"
        />
        <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-[#120703]/80 backdrop-blur-md border border-white/[0.1] text-xs font-mono">
          <span className="text-[#fff4ea] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E07A38]" />
            {media.caption}
          </span>
          {project.liveUrl && project.id === 'viksit-civifix' && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundManager.playClick()}
              className="text-[#FFB070] hover:text-white inline-flex items-center gap-1 transition-colors"
            >
              <span>Open Live</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    );
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(IMMERSIVE_SCROLL_MEDIA_QUERY, () => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { clipPath: 'inset(0 0 100% 0)', y: 24, opacity: 0 },
          {
            clipPath: 'inset(-10% -10% -10% -10%)',
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'clipPath,transform',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      projectItemRefs.current.forEach((itemEl, idx) => {
        if (!itemEl) return;
        const visualEl = itemEl.querySelector<HTMLElement>('.project-visual-container');
        const contentEl = itemEl.querySelector<HTMLElement>('.project-content-container');
        const fromLeft = idx % 2 === 0;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: itemEl,
            start: 'top 80%',
            once: true,
          },
        });

        if (visualEl) {
          tl.set(visualEl, { transformPerspective: 1200, transformStyle: 'preserve-3d' }).fromTo(
            visualEl,
            {
              opacity: 0,
              clipPath: fromLeft ? 'inset(0% 100% 0% 0% round 24px)' : 'inset(0% 0% 0% 100% round 24px)',
              scale: 0.92,
              rotateY: fromLeft ? -10 : 10,
            },
            {
              opacity: 1,
              clipPath: 'inset(-4% -4% -4% -4% round 24px)',
              scale: 1,
              rotateY: 0,
              duration: 0.95,
              ease: 'power3.out',
              clearProps: 'clipPath,transform',
            }
          );
        }

        if (contentEl) {
          tl.fromTo(
            contentEl,
            { opacity: 0, x: fromLeft ? -24 : 24, y: 16 },
            {
              opacity: 1,
              x: 0,
              y: 0,
              duration: 0.75,
              ease: 'power3.out',
              clearProps: 'transform',
            },
            '-=0.55'
          );
        }
      });
    });

    mm.add(TOUCH_MEDIA_QUERY, () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      projectItemRefs.current.forEach((itemEl) => {
        if (!itemEl) return;
        gsap.fromTo(
          itemEl,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: itemEl,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.05] overflow-hidden s3d bg-transparent"
      style={{ perspective: '1200px' }}
    >
      {/* Animated Prism GLSL Shader Backdrop */}
      <ProjectsPrismBackdrop />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header + Interactive Project Switcher Navigation */}
        <div ref={headerRef} className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16 text-left">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[#E07A38] tracking-widest uppercase">
              <span>03 // FEATURED SYSTEMS</span>
              <span className="w-8 h-[1px] bg-[#E07A38]/40" />
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
              <ScrollScrambleText
                segments={[
                  { text: 'Production Full-Stack & ' },
                  { text: 'AI Architectures', accent: true },
                ]}
              />
            </h2>
            <CurtainReveal>
              <p data-skew className="text-[#D4B29E] text-sm sm:text-base max-w-2xl font-light">
                Deployed engineering systems pairing modern reactive frontends with structured backend services.
              </p>
            </CurtainReveal>
          </div>

          <div className="flex flex-wrap gap-2 self-start lg:self-end">
            {PROJECTS.map((proj, pIdx) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  projectItemRefs.current[pIdx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
                className="tactile-press px-3.5 py-2 rounded-xl text-xs font-mono bg-[#180b06]/85 border border-white/[0.08] hover:border-[#E07A38]/55 text-[#fff4ea] flex items-center gap-2 cursor-pointer"
              >
                <span className="text-[#E07A38]">{String(pIdx + 1).padStart(2, '0')}</span>
                <span>{proj.name.split('—')[0].trim()}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Paired Project Showcases linked via MotionBorder SVG Circuit */}
        <div className="space-y-24">
          {PROJECTS.map((project, index) => {
            const isEven = index % 2 === 1;

            return (
              <div
                key={project.id}
                ref={(el) => {
                  projectItemRefs.current[index] = el;
                }}
                className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch"
              >
                <MotionBorder
                  borderRadius={24}
                  borderPadding={8}
                  cardGapPx={32}
                  bridgePosition={0.36}
                  duration={11}
                />

                {/* Project Summary Panel wrapped in SpotlightCard */}
                <div
                  className={`project-content-container relative z-10 flex ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <SpotlightCard className="w-full rounded-[22px] bg-[#140804]/85 border border-white/[0.08] p-7 sm:p-9">
                    <div className="h-full flex flex-col justify-between space-y-5 text-left">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <span className="px-3.5 py-1 rounded-full text-xs font-medium tracking-wide bg-[#963F35]/40 text-[#FFB070] border border-[#E07A38]/30">
                            {project.badge}
                          </span>
                          <span className="font-mono text-xs text-neutral-400">
                            {String(index + 1).padStart(2, '0')} // {project.category}
                          </span>
                        </div>

                        <div className="space-y-1">
                          <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                            {project.name}
                          </h3>
                          <p className="text-sm text-[#FFB070] font-normal">
                            {project.tagline}
                          </p>
                        </div>

                        <p data-skew className="text-neutral-300 text-sm leading-relaxed font-light">
                          {project.overview}
                        </p>

                        {/* 2 Concise Key Capabilities */}
                        <div className="space-y-2 pt-1">
                          {project.features.slice(0, 2).map((feat, fIdx) => (
                            <div key={fIdx} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-300 font-light">
                              <CheckCircle2 className="w-4 h-4 text-[#E07A38] mt-0.5 flex-shrink-0" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4 pt-2">
                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.04] text-neutral-300 border border-white/[0.08]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          {project.id === 'viksit-civifix' && project.liveUrl && (
                            <Magnet>
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => soundManager.playClick()}
                                className="btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-display font-semibold text-white bg-[#D96B27] hover:bg-[#E07A38] transition-colors shadow-lg shadow-[#D96B27]/25 cursor-pointer"
                              >
                                <HoverScrambleText text="Live Demo" />
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            </Magnet>
                          )}

                          <PressHoldTrigger
                            label="Architecture Spec"
                            holdLabel="Hold or click"
                            touchLabel="Tap to open"
                            icon={<Info className="w-3.5 h-3.5 text-[#E07A38]" />}
                            onComplete={() => setSelectedArchProject(project)}
                          />
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </div>

                {/* Prominent Visual Preview wrapped in CometCard + GlareHover */}
                <div
                  className={`project-visual-container relative z-10 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <CometCard
                    rotateDepth={9}
                    translateDepth={6}
                    className="h-full"
                    shellClassName="h-full"
                    coreClassName="h-full"
                  >
                    <GlareHover className="rounded-[22px] glass-panel p-2 shadow-2xl h-full">
                      {renderProjectVisual(project)}
                    </GlareHover>
                  </CometCard>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Architecture Spec Modal */}
      {selectedArchProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative w-full max-w-xl rounded-3xl glass-panel p-6 sm:p-8 border border-white/15 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto text-left"
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
              <div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                  {selectedArchProject.name}
                </h3>
                <p className="text-xs font-mono text-[#FFB070] mt-1">
                  {selectedArchProject.tagline}
                </p>
              </div>
              <button
                onClick={() => setSelectedArchProject(null)}
                aria-label="Close modal"
                className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-1.5">
              <div className="flex items-center gap-2 text-[#E07A38] font-semibold text-xs uppercase tracking-wider">
                <Server className="w-4 h-4" />
                <span>System Architecture</span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
                {selectedArchProject.problem}
              </p>
            </div>

            {selectedArchProject.stats && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {selectedArchProject.stats.map((s, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center">
                    <div className="text-[11px] font-mono text-neutral-400">{s.label}</div>
                    <div className="font-bold text-white text-sm mt-1">{s.value}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="space-y-2 text-xs sm:text-sm text-neutral-200 font-light">
              {selectedArchProject.features.slice(0, 4).map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E07A38] mt-0.5 flex-shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex justify-end">
              <button
                onClick={() => setSelectedArchProject(null)}
                className="px-6 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#D96B27] hover:bg-[#E07A38] transition-colors cursor-pointer"
              >
                Close Specification
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};
