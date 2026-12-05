import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AboutSilkBackdrop } from '../background/SectionBackdrop';
import { ScrollScrambleText } from '../motion/ScrollScrambleText';
import { CometCard } from '../motion/CometCard';
import { SvgPathDraw } from '../motion/SvgPathDraw';
import { RotatingPillarsCarousel } from './RotatingPillarsCarousel';
import {
  IMMERSIVE_SCROLL_MEDIA_QUERY,
  TOUCH_MEDIA_QUERY,
  prefersReducedMotion,
} from '../../lib/motionEnvironment';

gsap.registerPlugin(ScrollTrigger);

const CONCISE_PILLARS = [
  {
    title: 'Algorithmic Depth',
    description: 'Data structures, OOP principles, and complexity-aware code design.',
  },
  {
    title: 'Full-Stack Systems',
    description: 'React interfaces integrated with Express REST APIs and MongoDB/MySQL.',
  },
  {
    title: 'Generative AI Flows',
    description: 'Structured prompting and LLM tooling for practical automation.',
  },
  {
    title: 'Production Delivery',
    description: 'Clean web deployments shipped seamlessly on Vercel and Render.',
  },
  {
    title: 'Dance & Expression',
    description: 'Exploring rhythm, choreography, and stage confidence to showcase creative talent.',
  },
] as const;

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftStoryRef = useRef<HTMLDivElement>(null);
  const rightPortraitRef = useRef<HTMLDivElement>(null);
  const pillarsSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(IMMERSIVE_SCROLL_MEDIA_QUERY, () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
      });

      if (leftStoryRef.current) {
        tl.fromTo(
          leftStoryRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', clearProps: 'transform' }
        );
      }

      if (rightPortraitRef.current) {
        tl.fromTo(
          rightPortraitRef.current,
          { opacity: 0, x: 26, y: 18 },
          { opacity: 1, x: 0, y: 0, duration: 0.85, ease: 'power3.out', clearProps: 'transform' },
          '-=0.55'
        );
      }

      if (pillarsSectionRef.current) {
        gsap.fromTo(
          pillarsSectionRef.current,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: pillarsSectionRef.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }
    });

    mm.add(TOUCH_MEDIA_QUERY, () => {
      if (prefersReducedMotion()) return;
      if (pillarsSectionRef.current) {
        gsap.fromTo(
          pillarsSectionRef.current,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
            scrollTrigger: { trigger: pillarsSectionRef.current, start: 'top 88%', once: true },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.05] overflow-hidden s3d bg-transparent"
      style={{ perspective: '1200px' }}
    >
      {/* Toned Smoked-Silk Copper Backdrop with High-Contrast Scrim */}
      <AboutSilkBackdrop />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Staggered 2-Column Editorial Composition (Matter Top-Left, Portrait Staggered Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          {/* Left Column: Concise Editorial Matter */}
          <div ref={leftStoryRef} className="lg:col-span-5 text-left space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#FFB070] tracking-widest uppercase">
                <span>01 // ABOUT</span>
                <span className="w-8 h-[1px] bg-[#E07A38]/55" />
              </div>

              <h2 className="font-display font-bold text-4xl sm:text-[2.75rem] tracking-tight text-white drop-shadow-[0_2px_14px_rgba(12,4,2,0.7)]">
                <ScrollScrambleText
                  segments={[
                    { text: "What's " },
                    { text: 'up?', accent: true },
                  ]}
                />
              </h2>
            </div>

            <div
              data-skew
              className="space-y-5 text-[#F7ECE3]/95 text-[15.5px] sm:text-[16px] leading-[1.75] font-light max-w-[430px] drop-shadow-[0_1px_10px_rgba(10,3,1,0.75)]"
            >
              <p>
                I&apos;m Neela Sai Kumar, a second-year Computer Science &amp; Engineering student
                specializing in Generative AI in Hyderabad. I build responsive web interfaces, clean
                APIs, and practical AI tools—explore my{' '}
                <button
                  type="button"
                  onClick={() => scrollToSection('skills')}
                  className="text-[#FFB070] hover:text-white underline decoration-[#E07A38]/85 underline-offset-4 transition-colors cursor-pointer font-normal"
                >
                  tech stack
                </button>{' '}
                to see what powers them.
              </p>

              <p>
                From{' '}
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="text-[#FFB070] hover:text-white underline decoration-[#E07A38]/85 underline-offset-4 transition-colors cursor-pointer font-normal"
                >
                  full-stack applications
                </button>{' '}
                with React, Node, MongoDB, and Supabase to the stage, I carry a genuine passion for{' '}
                <span className="text-[#FFB070] font-normal">dance</span>—where I explore
                choreography and showcase my creative talent.
              </p>
            </div>

            <div className="pt-1">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="group inline-flex items-center gap-2.5 text-sm sm:text-[15px] font-medium text-[#FFB070] hover:text-white transition-colors cursor-pointer"
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-4 h-4 text-[#E07A38] group-hover:translate-x-1 transition-transform duration-300"
                  aria-hidden="true"
                >
                  <path d="M2.2 3.4a.75.75 0 0 1 .82-.14l14.2 6.08a.75.75 0 0 1 0 1.38l-14.2 6.08a.75.75 0 0 1-1.02-.9l1.45-4.74 6.6-1.16-6.6-1.16L2 4.1a.75.75 0 0 1 .2-.7Z" />
                </svg>
                <span>Send me a message</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Staggered Portrait */}
          <div
            ref={rightPortraitRef}
            className="lg:col-span-7 flex justify-center lg:justify-center lg:pl-8 lg:pt-20"
          >
            <div className="relative w-full max-w-[335px] sm:max-w-[375px] group">
              {/* Minimal Caption Aligned Flush Left Above Picture */}
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-[1.5px] bg-[#E07A38] rounded-full" aria-hidden="true" />
                <span className="font-mono text-xs tracking-wide text-[#FFB070]">
                  About me
                </span>
              </div>

              <div className="relative">
                {/* Soft Ambient Studio Back-Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-[32px] bg-gradient-to-tr from-[#E07A38]/15 via-[#98451b]/10 to-transparent blur-2xl opacity-70 group-hover:opacity-90 transition-opacity duration-700"
                />

                <CometCard rotateDepth={5} translateDepth={4}>
                  <div className="relative aspect-[3/4] w-full rounded-[26px] overflow-hidden bg-[#140905] shadow-[0_28px_60px_-15px_rgba(0,0,0,0.8)] ring-1 ring-inset ring-white/[0.08]">
                    <img
                      src="/profile-about.jpg"
                      alt="Neela Sai Kumar — Full-Stack Developer & Dancer"
                      className="w-full h-full object-cover object-[50%_8%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120703]/40 via-transparent to-transparent"
                    />
                  </div>
                </CometCard>
              </div>
            </div>
          </div>
        </div>

        {/* Rotating 3D Five Pillars of Execution */}
        <div ref={pillarsSectionRef} className="relative space-y-4 mt-16 pt-8 in3d">
          <SvgPathDraw
            viewBox="0 0 1200 6"
            className="w-full h-2 overflow-visible"
            duration={1.1}
          >
            <line
              x1="0"
              y1="3"
              x2="1200"
              y2="3"
              stroke="rgba(224, 122, 56, 0.55)"
              strokeWidth="1.5"
            />
          </SvgPathDraw>

          <div className="flex flex-wrap items-end justify-between gap-2 text-left">
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#E07A38] tracking-wider uppercase">
                // ENGINEERING PRINCIPLES
              </span>
              <h3 className="font-display font-semibold text-xl text-white">
                Five Pillars of Execution
              </h3>
            </div>
            <span className="font-mono text-[11px] text-[#D4B29E]/80">
              Auto-rotating &middot; click card to inspect
            </span>
          </div>

          <RotatingPillarsCarousel pillars={CONCISE_PILLARS} />
        </div>
      </div>
    </section>
  );
};
