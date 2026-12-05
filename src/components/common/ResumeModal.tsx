import React from 'react';
import { motion } from 'framer-motion';
import { X, Download, ExternalLink, FileText } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { soundManager } from '../../utils/audio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const pdfUrl = PERSONAL_INFO.resumeUrl || '/Neela_Sai_Kumar_Resume.pdf';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="relative w-full max-w-5xl bg-[#120805] rounded-2xl border border-white/15 shadow-2xl flex flex-col h-[90vh] overflow-hidden text-neutral-200"
      >
        {/* Top Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-white/[0.08] bg-[#160a06]/95">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E07A38]" />
            <span className="font-mono text-xs text-neutral-200 uppercase tracking-wider">
              Neela Sai Kumar — Resume
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundManager.playClick()}
              className="btn flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-neutral-200 bg-white/[0.05] border border-white/[0.1] hover:bg-white/[0.1] transition-colors cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#E07A38]" />
              <span>Open PDF</span>
            </a>

            <a
              href={pdfUrl}
              download="Neela_Sai_Kumar_Resume.pdf"
              onClick={() => soundManager.playClick()}
              className="btn flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium text-white bg-[#D96B27] hover:bg-[#E07A38] transition-colors shadow-md cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              onClick={onClose}
              aria-label="Close resume viewer"
              className="btn p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Embedded Official Resume PDF */}
        <div className="flex-1 bg-[#0a0402] relative overflow-hidden">
          <object
            data={`${pdfUrl}#view=FitH`}
            type="application/pdf"
            className="w-full h-full"
            aria-label="Neela Sai Kumar Resume PDF"
          >
            <iframe
              src={`${pdfUrl}#view=FitH`}
              title="Neela Sai Kumar Resume PDF"
              className="w-full h-full border-0"
            />
            <div className="flex flex-col items-center justify-center h-full p-8 text-center space-y-4">
              <FileText className="w-12 h-12 text-[#E07A38]" />
              <p className="text-sm text-neutral-300 max-w-md">
                Inline PDF preview is unavailable on this browser. You can open or download the resume PDF directly below.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl text-xs font-medium text-white bg-[#D96B27] hover:bg-[#E07A38] transition-colors inline-flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open Resume PDF</span>
                </a>
                <a
                  href={pdfUrl}
                  download="Neela_Sai_Kumar_Resume.pdf"
                  className="px-5 py-2.5 rounded-xl text-xs font-mono text-neutral-200 bg-white/[0.06] border border-white/[0.12] hover:bg-white/[0.12] transition-colors inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4 text-[#E07A38]" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </object>
        </div>
      </motion.div>
    </div>
  );
};
