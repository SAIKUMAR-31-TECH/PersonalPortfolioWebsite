import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Calendar, CheckCircle2 } from 'lucide-react';
import { EDUCATION_LIST } from '../../data/portfolioData';
import { EducationWavesBackdrop } from '../background/SectionBackdrop';
import { ScrollScrambleText } from '../motion/ScrollScrambleText';
import { CurtainReveal } from '../motion/CurtainReveal';
import { CometCard } from '../motion/CometCard';
import { SpotlightCard } from '../motion/SpotlightCard';
import { BorderBeam } from '../motion/BorderBeam';
import { SvgPathDraw } from '../motion/SvgPathDraw';
import { IMMERSIVE_SCROLL_MEDIA_QUERY, TOUCH_MEDIA_QUERY } from '../../lib/motionEnvironment';

gsap.registerPlugin(ScrollTrigger);

export const EducationSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardWrapRef = useRef<HTMLDivElement>(null);

  const edu = EDUCATION_LIST[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(IMMERSIVE_SCROLL_MEDIA_QUERY, () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      });

      if (headerRef.current) {
        tl.fromTo(
          headerRef.current,
          { clipPath: 'inset(0 0 100% 0)', y: 20, opacity: 0 },
          {
            clipPath: 'inset(-10% -10% -10% -10%)',
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'clipPath,transform',
          }
        );
      }

      if (cardWrapRef.current) {
        tl.fromTo(
          cardWrapRef.current,
          { opacity: 0, y: 38, clipPath: 'inset(12% 0% 0% 0% round 22px)' },
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(-4% -4% -4% -4% round 22px)',
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'clipPath,transform',
          },
          '-=0.35'
        );
      }
    });

    mm.add(TOUCH_MEDIA_QUERY, () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (cardWrapRef.current) {
        gsap.fromTo(
          cardWrapRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
            scrollTrigger: { trigger: cardWrapRef.current, start: 'top 88%', once: true },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  if (!edu) return null;

  return (
    <section
      ref={sectionRef}
      id="education"
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.05] overflow-hidden bg-transparent"
    >
      {/* Animated Waves GLSL Shader Backdrop */}
      <EducationWavesBackdrop />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div ref={headerRef} className="space-y-3 mb-10 text-left">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#E07A38] tracking-widest uppercase">
            <span>04 // ACADEMICS</span>
            <span className="w-8 h-[1px] bg-[#E07A38]/40" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
            <ScrollScrambleText
              segments={[
                { text: 'Formal Education & ' },
                { text: 'Academics', accent: true },
              ]}
            />
          </h2>
          <CurtainReveal>
            <p data-skew className="text-[#D4B29E] text-sm sm:text-base max-w-xl font-light">
              University engineering foundation paired with specialized Generative AI training.
            </p>
          </CurtainReveal>
        </div>

        {/* Self-Drawing SVG Blueprint Hairline */}
        <div className="mb-10">
          <SvgPathDraw viewBox="0 0 1000 18" className="w-full h-4 overflow-visible" duration={1.15}>
            <path
              d="M0 9 L340 9 L360 3 L640 3 L660 9 L1000 9"
              stroke="rgba(224, 122, 56, 0.55)"
              strokeWidth="1.5"
            />
          </SvgPathDraw>
        </div>

        {/* Single Unified Degree Showcase (No separate coursework list) */}
        <div ref={cardWrapRef}>
          <CometCard rotateDepth={6} translateDepth={4}>
            <SpotlightCard className="relative rounded-[22px] bg-[#140b05]/88 border border-white/[0.08] p-7 sm:p-10 text-left">
              <BorderBeam size={190} durationSec={11} />
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.07] pb-5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#E07A38]/12 border border-[#E07A38]/30 flex items-center justify-center text-[#E07A38] flex-shrink-0">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-[11px] font-mono text-amber-300 font-semibold">
                        NIAT Collaborated
                      </span>
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-white leading-snug">
                        {edu.institution}
                      </h3>
                      <p className="font-medium text-sm sm:text-base text-[#FFB070]">
                        {edu.degree}
                      </p>
                      {edu.partner && (
                        <span className="block text-xs font-mono text-neutral-400">
                          {edu.partner}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono bg-white/[0.04] text-[#FFB070] border border-white/[0.08] self-start sm:self-center flex-shrink-0">
                    <Calendar className="w-3.5 h-3.5 text-[#E07A38]" />
                    <span>{edu.period}</span>
                  </div>
                </div>

                {edu.details && (
                  <div className="space-y-2.5">
                    {edu.details.slice(1, 3).map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-200 font-light leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#E07A38] mt-0.5 flex-shrink-0" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </SpotlightCard>
          </CometCard>
        </div>
      </div>
    </section>
  );
};
