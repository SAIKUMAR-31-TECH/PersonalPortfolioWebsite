import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, FileText } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { WhatsAppIcon, LinkedinIcon, GithubIcon } from '../common/BrandIcons';

interface HeroSectionProps {
  activeSection?: string;
  onNavigate?: (sectionId: string) => void;
  onOpenResumeModal?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  },
  onOpenResumeModal = () => { },
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const idleRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    const vid = videoRef.current;
    const idle = idleRef.current;
    if (!hero || !stage || !vid || !idle) return;

    let cancelled = false;
    let isPlaying = false;
    let rafStartId: number | null = null;
    let readyTimeoutId: number | null = null;
    let removeCanPlay: (() => void) | null = null;

    // Keep video mounted in the GPU layer (visibility instead of display:none) so hardware decode never stalls mid-speech
    vid.style.transition = 'opacity 0.25s ease';
    vid.style.opacity = '0';
    vid.style.visibility = 'hidden';

    const showIdle = () => {
      if (rafStartId !== null) {
        cancelAnimationFrame(rafStartId);
        rafStartId = null;
      }
      if (readyTimeoutId !== null) {
        window.clearTimeout(readyTimeoutId);
        readyTimeoutId = null;
      }
      if (removeCanPlay) {
        removeCanPlay();
        removeCanPlay = null;
      }
      isPlaying = false;
      vid.pause();
      vid.style.opacity = '0';
      vid.style.visibility = 'hidden';
      idle.hidden = false;
      idle.style.opacity = '1';
    };

    const attemptPlay = async () => {
      if (cancelled || stage.offsetParent === null) return;

      isPlaying = true;
      vid.style.visibility = 'visible';
      if (vid.currentTime > 0.05) {
        vid.currentTime = 0;
      }
      vid.volume = 1;
      vid.muted = false;

      try {
        await vid.play();
      } catch {
        if (cancelled || !isPlaying) return;
        // Browser blocked unmuted autoplay before first gesture; start muted cleanly, then unmute on interaction if still speaking
        try {
          vid.muted = true;
          await vid.play();
        } catch {
          if (!cancelled) showIdle();
        }
      }
    };

    const startInitialIntro = () => {
      if (cancelled || stage.offsetParent === null) return;
      if (vid.readyState >= 4) {
        attemptPlay();
        return;
      }

      const startOnce = () => {
        if (readyTimeoutId !== null) {
          window.clearTimeout(readyTimeoutId);
          readyTimeoutId = null;
        }
        if (removeCanPlay) {
          removeCanPlay();
          removeCanPlay = null;
        }
        if (!cancelled) {
          attemptPlay();
        }
      };

      const onCanPlay = () => {
        if (readyTimeoutId === null) {
          readyTimeoutId = window.setTimeout(startOnce, 220);
        }
      };

      vid.addEventListener('canplaythrough', startOnce, { once: true });
      vid.addEventListener('canplay', onCanPlay, { once: true });
      removeCanPlay = () => {
        vid.removeEventListener('canplaythrough', startOnce);
        vid.removeEventListener('canplay', onCanPlay);
      };

      if (vid.readyState >= 3) {
        onCanPlay();
      }
    };

    const handlePlaying = () => {
      if (cancelled) return;
      isPlaying = true;
      vid.style.visibility = 'visible';
      vid.style.opacity = '1';
      idle.hidden = true;
    };

    const handleEnded = () => {
      if (cancelled) return;
      showIdle();
    };

    const handleUserGesture = () => {
      if (cancelled || !isPlaying || vid.ended) return;
      if (vid.muted) {
        vid.muted = false;
        vid.volume = 1;
        if (vid.paused) {
          vid.play().catch(() => {});
        }
      }
    };

    vid.addEventListener('playing', handlePlaying);
    vid.addEventListener('ended', handleEnded);

    const gestureEvents: Array<keyof WindowEventMap> = ['pointerdown', 'click', 'keydown', 'touchend'];
    gestureEvents.forEach((ev) => window.addEventListener(ev, handleUserGesture, { passive: true }));

    // Only stop to idle if scrolled out of view; never replay on scrolling down or back up
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (cancelled) return;
        if (!entry.isIntersecting && isPlaying) {
          showIdle();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(hero);

    // Defer 1 frame so React StrictMode double-mount cleanup cancels cleanly before touching media playback
    rafStartId = requestAnimationFrame(() => {
      rafStartId = null;
      if (cancelled) return;
      const initRect = hero.getBoundingClientRect();
      const visibleHeight = Math.min(initRect.bottom, window.innerHeight) - Math.max(initRect.top, 0);
      const initVisible = initRect.height > 0 && visibleHeight / initRect.height >= 0.35;
      if (initVisible) {
        startInitialIntro();
      } else {
        showIdle();
      }
    });

    return () => {
      cancelled = true;
      if (rafStartId !== null) {
        cancelAnimationFrame(rafStartId);
      }
      if (readyTimeoutId !== null) {
        window.clearTimeout(readyTimeoutId);
      }
      if (removeCanPlay) {
        removeCanPlay();
      }
      observer.disconnect();
      vid.removeEventListener('playing', handlePlaying);
      vid.removeEventListener('ended', handleEnded);
      gestureEvents.forEach((ev) => window.removeEventListener(ev, handleUserGesture));
      vid.pause();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      style={{
        height: '100svh',
        minHeight: '100vh',
        backgroundColor: '#bb6932',
      }}
      className="relative w-full text-white flex flex-col justify-between overflow-hidden selection:bg-white/30 selection:text-white"
    >
      {/* 1. TOP NAVBAR (Matching Reference: Name on Left, Nav Links on Right) */}
      <motion.header
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="w-full max-w-[1440px] mx-auto z-30 pt-6 sm:pt-8 px-6 sm:px-12 lg:px-16 flex items-center justify-between"
      >
        {/* Brand Name Logo */}
        <button
          onClick={() => onNavigate('hero')}
          className="text-left group cursor-pointer focus:outline-none"
          aria-label="Neela Sai Kumar Home"
        >
          <span className="font-body text-sm sm:text-base font-medium tracking-wide text-white/90 group-hover:text-white transition-colors">
            {PERSONAL_INFO.fullName}
          </span>
        </button>

        {/* Top-Right Navigation Links (JetBrains Mono with .18em letter-spacing) */}
        <nav className="flex items-center gap-6 sm:gap-9 text-xs sm:text-[13px] font-mono font-medium tracking-[0.18em]">
          <button
            onClick={() => onNavigate('about')}
            className="text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            ABOUT
          </button>
          <button
            onClick={() => onNavigate('experience')}
            className="text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            EXPERIENCE
          </button>
          <button
            onClick={() => onNavigate('projects')}
            className="text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            PROJECTS
          </button>
          <button
            onClick={() => onNavigate('contact')}
            className="text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            CONTACT
          </button>
        </nav>
      </motion.header>

      {/* 2. BACKGROUND 3D HERO STAGE (Unified responsive studio room & character) */}
      <div ref={stageRef} id="hero-stage" className="hero-img hidden lg:block select-none pointer-events-none">
        <img
          ref={idleRef}
          id="hs-idle"
          src="assets/stand.png"
          alt="Neela Sai Kumar"
          hidden
          className="pointer-events-none"
        />
        <video
          ref={videoRef}
          id="hs-intro"
          src="assets/intro.mp4"
          poster="assets/stand.png"
          playsInline
          preload="auto"
          className="pointer-events-none"
        ></video>
      </div>

      {/* 3. MAIN HERO CONTENT */}
      <div className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-16 flex-1 flex flex-col lg:flex-row items-start lg:items-center justify-center lg:justify-between z-10 py-6 lg:py-0">

        {/* LEFT COLUMN: Editorial Developer Details & Typography */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full lg:max-w-[560px] xl:max-w-[610px] flex flex-col items-start text-left space-y-4 sm:space-y-5 pt-2 lg:pt-0"
        >
          {/* Small Monospace Label: // SOFTWARE DEVELOPER */}
          <p className="font-mono text-xs sm:text-sm font-medium tracking-[0.18em] text-white/75 uppercase">
            // SOFTWARE DEVELOPER
          </p>

          {/* Large Editorial Serif Heading: Name (Instrument Serif) */}
          <h1 className="text-[2.85rem] sm:text-6xl lg:text-[4.5rem] xl:text-[5.25rem] font-display font-normal text-white tracking-tight leading-[0.95] drop-shadow-sm">
            {PERSONAL_INFO.fullName}
          </h1>

          {/* One-Line Tagline */}
          <h2 className="text-lg sm:text-2xl xl:text-[1.65rem] font-display font-normal text-white/95 leading-snug max-w-[540px]">
            Building <span className="font-display italic font-normal text-amber-100/95">intelligent full-stack systems</span> and the services that power them.
          </h2>

          {/* Short Bio Paragraph (Inter) */}
          <p className="text-sm sm:text-[15px] text-white/85 leading-relaxed font-body font-normal max-w-[540px]">
            Second-year Computer Science and Engineering student at{' '}
            <span className="text-white font-medium">Aurora Higher Education and Research Academy (in collaboration with NIAT)</span>. Engineering scalable web applications, robust REST APIs, and generative AI solutions that accelerate production workflows.
          </p>

          {/* Metadata Line (Hyderabad, India • Available for Work • Years style from reference) */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] sm:text-xs font-mono tracking-[0.16em] text-white/85 pt-0.5 uppercase">
            <span>HYDERABAD, INDIA</span>
            <span className="text-white/40">•</span>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>AVAILABLE FOR WORK</span>
            </div>
            <span className="text-white/40">•</span>
            <span>AURORA HERA (2025–2029)</span>
          </div>

          {/* Action CTA Buttons (WhatsApp, Explore Work, Contact, Resume) */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
            <button
              onClick={() => onNavigate('projects')}
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl font-body font-semibold text-xs tracking-wider uppercase text-[#98451b] bg-white hover:bg-neutral-100 shadow-[0_10px_25px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>EXPLORE WORK</span>
              <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Direct WhatsApp Chat Redirect (8977955040) */}
            <a
              href={PERSONAL_INFO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              title="Chat directly on WhatsApp (+91 89779 55040)"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-body font-semibold text-xs tracking-wider uppercase text-white bg-black/25 hover:bg-black/35 border border-white/20 hover:border-white/40 transition-all duration-300 shadow-md hover:-translate-y-0.5 cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-300" />
              <span>WhatsApp Chat</span>
            </a>

            <button
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl font-body font-medium text-xs tracking-wider uppercase text-white/90 bg-white/10 border border-white/20 hover:bg-white/20 hover:text-white transition-all cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5 text-white/80" />
              <span>Contact</span>
            </button>

            <button
              onClick={onOpenResumeModal}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl font-body font-medium text-xs tracking-wider uppercase text-white/80 hover:text-white bg-transparent border border-white/15 hover:border-white/30 transition-all cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-white/70" />
              <span>Resume</span>
            </button>
          </div>

          {/* Subtle Social Links */}
          <div className="flex items-center gap-2.5 pt-1 text-white/80">
            <span className="text-xs font-mono tracking-[0.18em] uppercase">CONNECT:</span>
            <a
              href={PERSONAL_INFO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp (+91 89779 55040)"
              title="WhatsApp (+91 89779 55040)"
              className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all cursor-pointer"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-300" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              title="LinkedIn Profile"
              className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all cursor-pointer"
            >
              <LinkedinIcon className="w-3 h-3" />
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              title="GitHub Profile"
              className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all cursor-pointer"
            >
              <GithubIcon className="w-3 h-3" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}?subject=Portfolio%20Inquiry%20//%20Engineering%20Opportunity`}
              aria-label="Send Email"
              title={`Send Email to ${PERSONAL_INFO.email}`}
              className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all cursor-pointer"
            >
              <Mail className="w-3 h-3" />
            </a>
          </div>
        </motion.div>

        {/* Mobile/Tablet Character Stage (Full-body responsive, head to shoes visible) */}
        <div
          className="hero-img flex lg:hidden w-full justify-center items-end mt-2 select-none relative"
          style={{ height: 'clamp(280px, 44vh, 420px)', width: '100%' }}
        >
          <div className="relative w-full h-full max-w-[440px] flex items-end justify-center overflow-hidden">
            <img
              src="assets/stand.png"
              alt="Neela Sai Kumar"
              className="w-full h-full object-contain pointer-events-none"
              style={{
                objectPosition: 'center bottom',
                WebkitMaskImage:
                  'radial-gradient(ellipse 68% 82% at 62% 58%, #000 45%, transparent 88%)',
                maskImage:
                  'radial-gradient(ellipse 68% 82% at 62% 58%, #000 45%, transparent 88%)',
              }}
            />
          </div>
        </div>

      </div>

      {/* 3. BOTTOM SCROLL INDICATOR (Matching Reference: "SCROLL ↓" on bottom-right) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="w-full max-w-[1440px] mx-auto py-4 px-6 sm:px-12 lg:px-16 flex items-center justify-between text-[11px] font-mono tracking-[0.18em] text-white/70 z-20"
      >
        <span>AURORA HIGHER EDUCATION &amp; RESEARCH ACADEMY</span>
        <button
          onClick={() => onNavigate('about')}
          className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 uppercase"
        >
          <span>SCROLL</span>
          <span>↓</span>
        </button>
      </motion.div>
    </section>
  );
};
