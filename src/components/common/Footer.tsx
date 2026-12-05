import React from 'react';
import { ArrowUp } from 'lucide-react';
import { soundManager } from '../../utils/audio';

interface FooterProps {
  onNavigate?: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = () => {
  const scrollToTop = () => {
    soundManager.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 px-4 sm:px-6 lg:px-8 border-t border-white/[0.08] bg-[#120703] z-10 text-neutral-400 text-xs font-mono">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand & Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E07A38] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E07A38]" />
          </span>
          <div>
            <span className="text-white font-bold tracking-wider">NEELA SAI KUMAR</span>
            <span className="text-neutral-500 mx-2">•</span>
            <span>&copy; {new Date().getFullYear()} All rights reserved.</span>
          </div>
        </div>

        {/* Stack info */}
        <div className="flex items-center gap-2 text-neutral-400 text-[11px]">
          <span>Engineered with React 19, TypeScript, Three.js &amp; Tailwind CSS</span>
        </div>

        {/* Back to top */}
        <button
          onClick={scrollToTop}
          className="btn flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] hover:bg-white/[0.08] hover:text-white transition-all text-xs cursor-pointer"
        >
          <span>Return to Top</span>
          <ArrowUp className="w-3.5 h-3.5 text-[#E07A38]" />
        </button>
      </div>
    </footer>
  );
};
