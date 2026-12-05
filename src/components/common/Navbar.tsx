import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  X, 
  FileText, 
  Sparkles 
} from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenResumeModal: () => void;
}

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenResumeModal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  const isVisible = isScrolled || activeSection !== 'hero';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isVisible
          ? 'py-3 bg-[#160a05]/90 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.6)] opacity-100 translate-y-0'
          : 'opacity-0 -translate-y-full pointer-events-none'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand / Logo */}
        <button
          onClick={() => handleLinkClick('hero')}
          className="group flex items-center gap-2.5 text-left focus:outline-none cursor-pointer"
          aria-label="Neela Sai Kumar Portfolio Home"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFB070] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#E07A38]" />
          </span>
          <div className="flex flex-col">
            <span className="font-display font-bold text-base tracking-wider text-white group-hover:text-amber-300 transition-colors">
              NEELA SAI KUMAR
            </span>
            <span className="text-[10px] text-amber-200/60 tracking-wider font-mono uppercase">
              Full-Stack &amp; Generative AI
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#200d06]/85 backdrop-blur-xl px-3 py-1.5 rounded-full border border-white/10 shadow-lg">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`relative px-3.5 py-1.5 text-xs font-mono tracking-wider uppercase transition-all duration-200 rounded-full focus:outline-none cursor-pointer ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-neutral-300 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavPill"
                    className="absolute inset-0 bg-[#E07A38]/25 border border-[#E07A38]/60 rounded-full shadow-[0_0_15px_rgba(224,122,56,0.3)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Resume & Contact CTA */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Resume Modal Trigger */}
          <button
            onClick={onOpenResumeModal}
            className="btn flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase text-amber-200 bg-[#E07A38]/15 border border-[#E07A38]/40 hover:bg-[#E07A38]/30 hover:border-[#E07A38]/70 transition-all duration-200 shadow-[0_0_15px_rgba(224,122,56,0.15)] cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-amber-300" />
            <span>Resume</span>
          </button>

          {/* Contact Direct CTA */}
          <button
            onClick={() => handleLinkClick('contact')}
            className="btn flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase text-neutral-200 bg-white/[0.06] border border-white/[0.12] hover:bg-white/[0.12] hover:text-white transition-all cursor-pointer"
          >
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>Get in Touch</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="p-2 rounded-lg text-neutral-300 hover:text-white hover:bg-white/[0.06] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden bg-[#120703]/95 backdrop-blur-xl border-b border-white/[0.08] overflow-hidden"
          >
            <div className="px-5 py-6 space-y-2">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleLinkClick(link.id)}
                    className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-[#E07A38]/15 text-[#FFB070] border border-[#E07A38]/30'
                        : 'text-neutral-300 hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#E07A38]" />}
                  </button>
                );
              })}

              <div className="pt-4 border-t border-white/[0.08] flex gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResumeModal();
                  }}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold text-[#FFB070] bg-[#E07A38]/20 border border-[#E07A38]/30"
                >
                  <FileText className="w-3.5 h-3.5 text-[#E07A38]" />
                  <span>View Resume</span>
                </button>
                <button
                  onClick={() => handleLinkClick('contact')}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold text-neutral-200 bg-white/[0.08] border border-white/[0.1]"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#E07A38]" />
                  <span>Hire Me</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
