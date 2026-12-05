import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SkillDiscovery3D } from './SkillDiscovery3D';
import { SkillsFlowBackdrop } from '../background/SectionBackdrop';
import { ScrollScrambleText } from '../motion/ScrollScrambleText';
import { CurtainReveal } from '../motion/CurtainReveal';
import { SvgPathDraw } from '../motion/SvgPathDraw';
import { IMMERSIVE_SCROLL_MEDIA_QUERY, TOUCH_MEDIA_QUERY } from '../../lib/motionEnvironment';

gsap.registerPlugin(ScrollTrigger);

export const SkillsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(IMMERSIVE_SCROLL_MEDIA_QUERY, () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 74%',
          once: true,
        },
      });

      if (headerRef.current) {
        tl.fromTo(
          headerRef.current,
          { clipPath: 'inset(0 100% 0 0)', x: -24, opacity: 0 },
          {
            clipPath: 'inset(-10% -10% -10% -10%)',
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'clipPath,transform',
          }
        );
      }

      if (stageRef.current) {
        const spineItems = stageRef.current.querySelectorAll('.skills-spine-item');
        const deckPanel = stageRef.current.querySelector('.skills-deck-stage');

        if (spineItems.length > 0) {
          tl.fromTo(
            spineItems,
            { opacity: 0, x: -32, rotateY: 12 },
            {
              opacity: 1,
              x: 0,
              rotateY: 0,
              duration: 0.65,
              stagger: 0.085,
              ease: 'power3.out',
              clearProps: 'transform',
            },
            '-=0.45'
          );
        }

        if (deckPanel) {
          tl.fromTo(
            deckPanel,
            { opacity: 0, x: 36, clipPath: 'inset(0% 0% 0% 14% round 20px)' },
            {
              opacity: 1,
              x: 0,
              clipPath: 'inset(-4% -4% -4% -4% round 20px)',
              duration: 0.85,
              ease: 'power3.out',
              clearProps: 'clipPath,transform',
            },
            '-=0.6'
          );
        }
      }
    });

    mm.add(TOUCH_MEDIA_QUERY, () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (stageRef.current) {
        gsap.fromTo(
          stageRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: { trigger: stageRef.current, start: 'top 86%', once: true },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.05] overflow-hidden bg-transparent"
      style={{ perspective: '1200px' }}
    >
      {/* Animated Flow GLSL Shader Backdrop */}
      <SkillsFlowBackdrop />

      <div className="max-w-7xl mx-auto relative z-10 space-y-10">
        {/* Header with Left-to-Right Shutter Reveal */}
        <div ref={headerRef} className="space-y-3 text-left">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#E07A38] tracking-widest uppercase">
            <span>02 // SKILL DISCOVERY</span>
            <span className="w-8 h-[1px] bg-[#E07A38]/40" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
            <ScrollScrambleText
              segments={[
                { text: 'Interactive ' },
                { text: 'Skill Architecture', accent: true },
              ]}
            />
          </h2>
          <CurtainReveal>
            <p data-skew className="text-[#D4B29E] text-sm sm:text-base max-w-2xl font-light">
              Select a technical domain on the left spine or switch to interactive physics mode.
            </p>
          </CurtainReveal>
        </div>

        {/* Self-Drawing Copper Signal Line */}
        <SvgPathDraw viewBox="0 0 1200 12" className="w-full h-3 overflow-visible" duration={1.1}>
          <path
            d="M0 6 L280 6 L296 2 L540 2 L556 6 L1200 6"
            stroke="rgba(224, 122, 56, 0.52)"
            strokeWidth="1.5"
          />
        </SvgPathDraw>

        {/* Asymmetric Split-Rail Skill Architecture */}
        <div ref={stageRef}>
          <SkillDiscovery3D />
        </div>
      </div>
    </section>
  );
};
