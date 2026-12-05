import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Calendar,
  MapPin,
  CheckCircle2,
  Sparkles,
  Building2,
} from 'lucide-react';
import { EXPERIENCES } from '../../data/portfolioData';
import { ExperienceBarsBackdrop } from '../background/SectionBackdrop';
import { ScrollScrambleText } from '../motion/ScrollScrambleText';
import { CurtainReveal } from '../motion/CurtainReveal';
import { CometCard } from '../motion/CometCard';
import { SpotlightCard } from '../motion/SpotlightCard';
import { BorderBeam } from '../motion/BorderBeam';
import { IMMERSIVE_SCROLL_MEDIA_QUERY, TOUCH_MEDIA_QUERY } from '../../lib/motionEnvironment';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const timelineWrapRef = useRef<HTMLDivElement>(null);
  const svgPathRef = useRef<SVGPathElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(IMMERSIVE_SCROLL_MEDIA_QUERY, () => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { clipPath: 'inset(0 0 100% 0)', y: 20, opacity: 0 },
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

      // Scrubbed Animated SVG Circuit Spine + Tracking Reticle
      if (timelineWrapRef.current && svgPathRef.current) {
        const len = svgPathRef.current.getTotalLength();
        gsap.set(svgPathRef.current, { strokeDasharray: len, strokeDashoffset: len });

        gsap.to(svgPathRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineWrapRef.current,
            start: 'top 80%',
            end: 'bottom 45%',
            scrub: 0.45,
          },
        });

        if (reticleRef.current) {
          gsap.fromTo(
            reticleRef.current,
            { top: '0%' },
            {
              top: '100%',
              ease: 'none',
              scrollTrigger: {
                trigger: timelineWrapRef.current,
                start: 'top 80%',
                end: 'bottom 45%',
                scrub: 0.45,
              },
            }
          );
        }
      }

      itemRefs.current.forEach((itemEl) => {
        if (!itemEl) return;
        const marker = itemEl.querySelector<HTMLElement>('.timeline-marker');
        const card = itemEl.querySelector<HTMLElement>('.timeline-card');
        const bullets = itemEl.querySelectorAll<HTMLElement>('.timeline-bullet');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: itemEl,
            start: 'top 82%',
            once: true,
          },
        });

        if (marker) {
          tl.fromTo(
            marker,
            { scale: 0.3, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.7)' }
          );
        }

        if (card) {
          tl.fromTo(
            card,
            { opacity: 0, x: -24, clipPath: 'inset(0% 100% 0% 0% round 22px)' },
            {
              opacity: 1,
              x: 0,
              clipPath: 'inset(-4% -4% -4% -4% round 22px)',
              duration: 0.8,
              ease: 'power3.out',
              clearProps: 'clipPath,transform',
            },
            '-=0.25'
          );
        }

        if (bullets.length > 0) {
          tl.fromTo(
            bullets,
            { opacity: 0, x: -12 },
            { opacity: 1, x: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out' },
            '-=0.45'
          );
        }
      });
    });

    mm.add(TOUCH_MEDIA_QUERY, () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      itemRefs.current.forEach((itemEl) => {
        if (!itemEl) return;
        gsap.fromTo(
          itemEl,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: { trigger: itemEl, start: 'top 88%', once: true },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.05] overflow-hidden bg-transparent"
    >
      {/* Animated Bars GLSL Shader Backdrop */}
      <ExperienceBarsBackdrop />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <div ref={headerRef} className="space-y-3 mb-14 text-left">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#E07A38] tracking-widest uppercase">
            <span>05 // MY JOURNEY</span>
            <span className="w-8 h-[1px] bg-[#E07A38]/40" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
            <ScrollScrambleText
              segments={[
                { text: 'My Journey & ' },
                { text: 'Engineering Roles', accent: true },
              ]}
            />
          </h2>
          <CurtainReveal>
            <p data-skew className="text-[#D4B29E] text-sm sm:text-base max-w-xl font-light">
              Industry internship milestones, production web delivery, and mentor-guided system architecture.
            </p>
          </CurtainReveal>
        </div>

        {/* Multi-Segment Animated SVG Timeline */}
        <div ref={timelineWrapRef} className="relative pl-8 sm:pl-12 space-y-12">
          <svg
            aria-hidden="true"
            className="absolute left-0 sm:left-2 top-0 bottom-0 w-6 h-full overflow-visible pointer-events-none"
            viewBox="0 0 24 100"
            preserveAspectRatio="none"
          >
            <path
              d="M4 0 L4 100"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="2"
              fill="none"
            />
            <path
              ref={svgPathRef}
              d="M4 0 L4 18 Q4 22 10 24 L4 26 L4 100"
              stroke="#E07A38"
              strokeWidth="2.5"
              fill="none"
            />
          </svg>

          {/* Tracking Reticle */}
          <div
            ref={reticleRef}
            aria-hidden="true"
            className="hidden md:block absolute left-[7px] top-0 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#ff6e28] shadow-[0_0_12px_#ff6e28] pointer-events-none"
          />

          {EXPERIENCES.map((exp, idx) => (
            <div
              key={exp.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className="relative group"
            >
              {/* Diamond Milestone Node */}
              <div className="timeline-marker absolute -left-[35px] sm:-left-[43px] top-2.5 w-5 h-5 rounded-lg rotate-45 bg-[#120a06] border-2 border-[#E07A38] flex items-center justify-center group-hover:scale-125 group-hover:border-[#FFB070] transition-all shadow-[0_0_12px_rgba(224,122,56,0.4)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E07A38] -rotate-45" />
              </div>

              <div className="timeline-card">
                <CometCard rotateDepth={6} translateDepth={4}>
                  <SpotlightCard className="relative rounded-[22px] bg-[#140a05]/88 border border-white/[0.08] p-6 sm:p-8 text-left">
                    <BorderBeam size={180} durationSec={11} />
                    <div className="space-y-5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/[0.06] pb-4">
                        <div>
                          <span className="text-xs font-mono text-[#E07A38] uppercase tracking-wider block mb-1">
                            {exp.type}
                          </span>
                          <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                            {exp.role}
                          </h3>
                          <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-300 mt-1 font-mono">
                            <span className="flex items-center gap-1.5 text-white">
                              <Building2 className="w-3.5 h-3.5 text-[#E07A38]" />
                              {exp.organization}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5" />
                              {exp.location}
                            </span>
                          </div>
                        </div>

                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-white/[0.04] text-[#FFB070] border border-white/[0.08] self-start sm:self-auto">
                          <Calendar className="w-3 h-3 text-[#E07A38]" />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      {/* Responsibilities (Trimmed, Non-Repetitive) */}
                      <div className="space-y-2">
                        <h4 className="text-xs font-mono text-neutral-300 uppercase tracking-wider font-semibold">
                          Responsibilities &amp; Scope
                        </h4>
                        <ul className="space-y-2">
                          {exp.responsibilities.slice(0, 3).map((resp, rIdx) => (
                            <li
                              key={rIdx}
                              className="timeline-bullet flex items-start gap-2.5 text-xs sm:text-sm text-neutral-200 font-light"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#E07A38] mt-0.5 flex-shrink-0" />
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Key Deliverables (Deduplicated to concise highlights) */}
                      {exp.contributions.length > 0 && (
                        <div className="p-4 rounded-xl bg-amber-950/20 border border-[#E07A38]/20 space-y-2">
                          <div className="flex items-center gap-2 text-xs font-mono text-[#FFB070]">
                            <Sparkles className="w-3.5 h-3.5 text-[#E07A38]" />
                            <span>KEY DELIVERABLES</span>
                          </div>
                          <ul className="space-y-1.5 text-xs text-neutral-200 font-light">
                            {exp.contributions.slice(1, 4).map((c, cIdx) => (
                              <li key={cIdx} className="flex items-start gap-2">
                                <span className="text-[#E07A38]">•</span>
                                <span>{c}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="pt-1 flex flex-wrap gap-1.5">
                        {exp.technologies.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-0.5 rounded text-xs font-mono bg-white/[0.04] text-neutral-300 border border-white/[0.08]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                </CometCard>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
