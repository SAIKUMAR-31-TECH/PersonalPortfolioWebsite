import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Home, 
  User, 
  Cpu, 
  Layers, 
  GraduationCap, 
  Briefcase, 
  Mail, 
  FileText, 
  Copy,
  Check
} from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { soundManager } from '../../utils/audio';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenResumeModal: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenResumeModal,
}) => {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        soundManager.playClick();
        if (isOpen) onClose();
        else {
          // Open handled by parent or toggle
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    { id: 'hero', label: 'Home / Hero', icon: <Home className="w-4 h-4 text-[#FFB070]" />, action: () => onNavigate('hero') },
    { id: 'about', label: 'About & Philosophy', icon: <User className="w-4 h-4 text-[#E07A38]" />, action: () => onNavigate('about') },
    { id: 'skills', label: 'Skills & Stack', icon: <Cpu className="w-4 h-4 text-[#FFB070]" />, action: () => onNavigate('skills') },
    { id: 'projects', label: 'Flagship Projects', icon: <Layers className="w-4 h-4 text-[#E07A38]" />, action: () => onNavigate('projects') },
    { id: 'education', label: 'Education & Academics', icon: <GraduationCap className="w-4 h-4 text-[#B17A48]" />, action: () => onNavigate('education') },
    { id: 'experience', label: 'Practical Experience & Internship', icon: <Briefcase className="w-4 h-4 text-[#E07A38]" />, action: () => onNavigate('experience') },
    { id: 'contact', label: 'Contact Section', icon: <Mail className="w-4 h-4 text-[#FFB070]" />, action: () => onNavigate('contact') },
    { 
      id: 'resume', 
      label: 'View Verified Resume', 
      icon: <FileText className="w-4 h-4 text-[#FFB070]" />, 
      action: () => {
        onClose();
        onOpenResumeModal();
      } 
    },
    { 
      id: 'send-email', 
      label: `Send Email to ${PERSONAL_INFO.email}`, 
      icon: <Mail className="w-4 h-4 text-[#E07A38]" />, 
      action: () => {
        onClose();
        window.location.href = `mailto:${encodeURIComponent(PERSONAL_INFO.email)}?subject=Portfolio%20Inquiry`;
      } 
    },
    { 
      id: 'copy-email', 
      label: `Copy Email (${PERSONAL_INFO.email})`, 
      icon: copied ? <Check className="w-4 h-4 text-[#FFB070]" /> : <Copy className="w-4 h-4 text-[#D4B29E]" />, 
      action: () => {
        navigator.clipboard.writeText(PERSONAL_INFO.email);
        setCopied(true);
        soundManager.playSuccess();
        setTimeout(() => {
          setCopied(false);
          onClose();
        }, 800);
      } 
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: -20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.98 }}
        className="w-full max-w-lg bg-[#0e131d] rounded-2xl border border-white/15 shadow-2xl overflow-hidden font-sans"
      >
        {/* Search input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08]">
          <Search className="w-4 h-4 text-neutral-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or jump to section..."
            className="w-full bg-transparent text-sm text-white placeholder-neutral-500 focus:outline-none font-mono"
          />
          <kbd className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.05] text-neutral-400 border border-white/[0.08]">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="py-2 max-h-80 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs font-mono text-neutral-500">
              No matching commands found.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  soundManager.playClick();
                  item.action();
                  if (item.id !== 'copy-email') onClose();
                }}
                className="w-full flex items-center justify-between px-4 py-2.5 text-xs text-neutral-300 hover:bg-white/[0.06] hover:text-white transition-colors cursor-pointer text-left"
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span className="font-medium">{item.label}</span>
                </div>
                <span className="font-mono text-[10px] text-neutral-500 uppercase">
                  SELECT
                </span>
              </button>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 bg-black/40 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono text-neutral-500">
          <span>Navigation Quick-Launcher</span>
          <span>Press ESC to dismiss</span>
        </div>
      </motion.div>
    </div>
  );
};
