import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from './components/common/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { AboutSection } from './components/about/AboutSection';
import { SkillsSection } from './components/skills/SkillsSection';
import { ProjectsSection } from './components/projects/ProjectsSection';
import { EducationSection } from './components/education/EducationSection';
import { ExperienceSection } from './components/experience/ExperienceSection';
import { ContactSection } from './components/contact/ContactSection';
import { Footer } from './components/common/Footer';
import { ResumeModal } from './components/common/ResumeModal';
import { CommandPalette } from './components/common/CommandPalette';
import { CustomCursor } from './components/common/CustomCursor';
import { EmberBurnOverlay } from './components/motion/EmberBurnOverlay';
import { SectionTransitions } from './components/motion/SectionTransitions';
import { ScrollVelocitySkew } from './components/motion/ScrollVelocitySkew';
import { initSmoothScroll } from './lib/smoothScroll';

const SECTIONS = ['hero', 'about', 'skills', 'projects', 'education', 'experience', 'contact'];

export function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const activeSectionRef = useRef('hero');
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  // Keep ref synchronized
  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  // Single synchronized Lenis + GSAP ScrollTrigger smooth scroll instance
  useEffect(() => {
    return initSmoothScroll();
  }, []);

  const handleNavigate = useCallback((sectionId: string, pushHistory = true) => {
    const el = document.getElementById(sectionId);
    if (el) {
      if (pushHistory && typeof window !== 'undefined') {
        const nextHash = sectionId === 'hero' ? '#hero' : `#${sectionId}`;
        if (window.location.hash !== nextHash) {
          window.history.pushState(null, '', nextHash);
        }
      }
      const globalLenis = (window as unknown as { lenis?: { scrollTo: (target: HTMLElement, options?: Record<string, unknown>) => void } }).lenis;
      if (globalLenis) {
        globalLenis.scrollTo(el, { offset: -60, duration: 1.15 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  // Browser Back / Forward hash navigation & initial hash landing
  useEffect(() => {
    const scrollToHash = () => {
      const hashId = window.location.hash.replace('#', '');
      if (hashId && SECTIONS.includes(hashId)) {
        handleNavigate(hashId, false);
      }
    };

    if (window.location.hash) {
      const timer = setTimeout(scrollToHash, 120);
      window.addEventListener('hashchange', scrollToHash);
      return () => {
        clearTimeout(timer);
        window.removeEventListener('hashchange', scrollToHash);
      };
    }

    window.addEventListener('hashchange', scrollToHash);
    return () => window.removeEventListener('hashchange', scrollToHash);
  }, [handleNavigate]);

  // High-performance IntersectionObserver Scroll Spy (Eliminates layout thrashing & scroll lag)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            if (id && id !== activeSectionRef.current) {
              activeSectionRef.current = id;
              setActiveSection(id);
            }
          }
        });
      },
      {
        rootMargin: '-25% 0px -35% 0px',
        threshold: 0.1,
      }
    );

    SECTIONS.forEach((sectionId) => {
      const el = document.getElementById(sectionId);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Keyboard Slide Navigation (PageUp/Down) for slide deck navigation
  useEffect(() => {
    const handleKeyNav = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }
      const currentIndex = SECTIONS.indexOf(activeSectionRef.current);
      if (e.key === 'PageDown') {
        e.preventDefault();
        if (currentIndex < SECTIONS.length - 1) {
          handleNavigate(SECTIONS[currentIndex + 1]);
        }
      } else if (e.key === 'PageUp') {
        e.preventDefault();
        if (currentIndex > 0) {
          handleNavigate(SECTIONS[currentIndex - 1]);
        }
      }
    };
    window.addEventListener('keydown', handleKeyNav);
    return () => window.removeEventListener('keydown', handleKeyNav);
  }, [handleNavigate]);

  // Keyboard shortcut Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#120703] text-[#FDFDFD] selection:bg-[#E07A38]/30 selection:text-amber-100">
      {/* Desktop Custom Magnetic Cursor */}
      <CustomCursor />

      {/* Fixed Navigation Bar (Reveals smoothly on scroll) */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenResumeModal={() => setIsResumeModalOpen(true)}
      />

      {/* Floating Slide Navigation Indicator */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{
          opacity: activeSection === 'hero' ? 0 : 1,
          x: activeSection === 'hero' ? 20 : 0,
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{
          pointerEvents: activeSection === 'hero' ? 'none' : 'auto',
          display: activeSection === 'hero' ? 'none' : undefined,
        }}
        className={`fixed right-5 top-1/2 -translate-y-1/2 z-40 ${activeSection === 'hero' ? '!hidden' : 'hidden md:flex'} flex-col items-center gap-2.5 p-2 rounded-full glass-panel border border-white/10 shadow-2xl backdrop-blur-md`}
      >
        {SECTIONS.map((secId, idx) => {
          const isActive = activeSection === secId;
          return (
            <button
              key={secId}
              onClick={() => handleNavigate(secId)}
              className="group relative flex items-center justify-center p-1.5 focus:outline-none cursor-pointer"
              aria-label={`Navigate to ${secId}`}
            >
              <span
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'bg-[#E07A38] scale-125 shadow-[0_0_12px_#E07A38]'
                    : 'bg-white/20 group-hover:bg-[#FFB070]/60'
                }`}
              />
              <span className="absolute right-8 px-2.5 py-1 rounded-md bg-[#120703]/95 text-[10px] font-mono text-[#fff4ea] opacity-0 group-hover:opacity-100 transition-opacity uppercase pointer-events-none whitespace-nowrap border border-[#E07A38]/25 shadow-lg">
                {String(idx + 1).padStart(2, '0')} · {secId}
              </span>
            </button>
          );
        })}
      </motion.div>

      {/* Main Content Layout */}
      <main className="relative z-10">
        <HeroSection
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onOpenResumeModal={() => setIsResumeModalOpen(true)}
        />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <ExperienceSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Interactive Resume Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />

      {/* Quick Navigation Command Palette */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onNavigate={handleNavigate}
        onOpenResumeModal={() => setIsResumeModalOpen(true)}
      />

      {/* Synchronized Section Transitions & On-Demand GLSL Ember Burn Overlay */}
      <EmberBurnOverlay />
      <SectionTransitions />
      <ScrollVelocitySkew />
    </div>
  );
}

export default App;
