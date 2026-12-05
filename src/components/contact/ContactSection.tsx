import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Send,
  Copy,
  Check,
  MapPin,
  Sparkles,
  AlertCircle,
  Loader2,
  ExternalLink,
  Mail,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { soundManager } from '../../utils/audio';
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from '../common/BrandIcons';
import { ContactFormsBackdrop } from '../background/SectionBackdrop';
import { RollingHeadline } from '../motion/RollingHeadline';
import { CurtainReveal } from '../motion/CurtainReveal';
import { HoverScrambleText } from '../motion/HoverScrambleText';
import { PressHoldTrigger } from '../motion/PressHoldTrigger';
import { CometCard } from '../motion/CometCard';
import { SpotlightCard } from '../motion/SpotlightCard';
import { BorderBeam } from '../motion/BorderBeam';
import { Magnet } from '../motion/Magnet';
import { ShinyText } from '../motion/ShinyText';
import { burnControls } from '../../lib/burnControls';
import { IMMERSIVE_SCROLL_MEDIA_QUERY, TOUCH_MEDIA_QUERY } from '../../lib/motionEnvironment';

gsap.registerPlugin(ScrollTrigger);

export const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const infoColumnRef = useRef<HTMLDivElement>(null);
  const formColumnRef = useRef<HTMLDivElement>(null);
  const [headlineReady, setHeadlineReady] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    botField: '',
  });

  const [lastSubmitted, setLastSubmitted] = useState({ name: '', email: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: reduce)', () => {
      setHeadlineReady(true);
    });

    mm.add(IMMERSIVE_SCROLL_MEDIA_QUERY, () => {
      const unsub = burnControls.onHeadline((forward) => setHeadlineReady(forward));

      const st = ScrollTrigger.create({
        trigger: section,
        start: 'top 65%',
        onEnter: () => setHeadlineReady(true),
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      });

      if (infoColumnRef.current) {
        tl.fromTo(
          infoColumnRef.current,
          { opacity: 0, x: -24, y: 16 },
          { opacity: 1, x: 0, y: 0, duration: 0.7, ease: 'power3.out', clearProps: 'transform' }
        );
      }

      if (formColumnRef.current) {
        tl.fromTo(
          formColumnRef.current,
          { opacity: 0, x: 24, y: 16 },
          { opacity: 1, x: 0, y: 0, duration: 0.7, ease: 'power3.out', clearProps: 'transform' },
          '-=0.5'
        );
      }

      return () => {
        unsub();
        st.kill();
      };
    });

    mm.add(TOUCH_MEDIA_QUERY, () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const st = ScrollTrigger.create({
        trigger: section,
        start: 'top 80%',
        once: true,
        onEnter: () => setHeadlineReady(true),
      });
      return () => st.kill();
    });

    return () => mm.revert();
  }, []);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = 'Please provide your name';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) {
      errs.subject = 'Please enter a subject';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playClick();
    if (formData.botField || !validate()) return;

    setIsSubmitting(true);
    setErrors({});

    const currentName = formData.name.trim();
    const currentEmail = formData.email.trim();
    const currentSubject = formData.subject.trim();
    const currentMessage = formData.message.trim();
    setLastSubmitted({ name: currentName, email: currentEmail });

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 12000);

      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(PERSONAL_INFO.email)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          name: currentName,
          email: currentEmail,
          _subject: `[Portfolio Contact] ${currentSubject} - from ${currentName}`,
          message: currentMessage,
          _replyto: currentEmail,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        const data = await response.json().catch(() => ({ success: true }));
        if (data.success === 'true' || data.success === true || response.status === 200) {
          setIsSubmitting(false);
          setIsSuccess(true);
          soundManager.playSuccess();

          confetti({
            particleCount: 90,
            spread: 70,
            origin: { y: 0.7 },
            colors: ['#E07A38', '#B17A48', '#F59E0B', '#ffffff', '#A45B49'],
          });

          setFormData({ name: '', email: '', subject: '', message: '', botField: '' });
          return;
        }
      }
      throw new Error('FormSubmit returned unsuccessful status');
    } catch {
      setIsSubmitting(false);
      setErrors({
        form: 'Automated delivery was blocked or timed out. Use Gmail Web or WhatsApp below.',
      });
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    soundManager.playSuccess();
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.05] overflow-hidden bg-transparent"
    >
      {/* Animated Forms GLSL Shader Backdrop */}
      <ContactFormsBackdrop />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header with Rolling Tumbler Headline + Shiny Availability Tag */}
        <div className="space-y-3 mb-14 text-left">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-widest uppercase">
            <span className="text-[#E07A38]">06 // INITIATE TRANSMISSION</span>
            <span className="w-6 h-[1px] bg-[#E07A38]/40" />
            <ShinyText text="Available for Engineering Roles" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
            <RollingHeadline
              text="Have an idea? Let's build something meaningful."
              animate={headlineReady}
              manualTrigger={true}
            />
          </h2>
          <CurtainReveal>
            <p data-skew className="text-[#D4B29E] text-sm sm:text-base max-w-xl font-light">
              Open to software engineering roles, full-stack collaboration, and Generative AI projects.
            </p>
          </CurtainReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Direct Contact Links with Magnet & BorderBeam */}
          <div ref={infoColumnRef} className="lg:col-span-5 space-y-5 text-left">
            <CometCard rotateDepth={5} translateDepth={3}>
              <div className="relative rounded-[22px] glass-panel bg-[#140804]/85 p-6 space-y-4 overflow-hidden">
                <BorderBeam size={160} durationSec={10} />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}?subject=Portfolio%20Inquiry`}
                      onClick={() => soundManager.playClick()}
                      className="w-7 h-7 rounded-lg bg-[#E07A38]/12 border border-[#E07A38]/25 hover:bg-[#E07A38]/25 flex items-center justify-center text-[#E07A38] transition-all"
                      title={`Send Email to ${PERSONAL_INFO.email}`}
                    >
                      <Mail className="w-3.5 h-3.5" />
                    </a>
                    <span className="font-mono text-xs text-neutral-400 uppercase tracking-wider">
                      Direct Email
                    </span>
                  </div>
                  <PressHoldTrigger
                    label={copiedEmail ? 'Copied!' : 'Copy Email'}
                    holdLabel="Hold or click"
                    touchLabel="Tap"
                    holdMs={420}
                    icon={
                      copiedEmail ? (
                        <Check className="w-3.5 h-3.5 text-[#FFB070]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-[#E07A38]" />
                      )
                    }
                    onComplete={copyToClipboard}
                    className="!px-3 !py-1.5 !text-[11px]"
                  />
                </div>

                <a
                  href={`mailto:${PERSONAL_INFO.email}?subject=Portfolio%20Inquiry`}
                  onClick={() => soundManager.playClick()}
                  className="font-display font-bold text-lg sm:text-xl text-white hover:text-[#FFB070] transition-colors block break-all cursor-pointer"
                >
                  {PERSONAL_INFO.email}
                </a>

                <p className="text-xs text-neutral-400 font-light">
                  Typically responds within 24 hours · available via Gmail or WhatsApp.
                </p>
              </div>
            </CometCard>

            {/* 2x2 Contact Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <Magnet className="block">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl"
                >
                  <SpotlightCard className="p-4 rounded-xl bg-[#140804]/85 border border-white/[0.08] hover:border-[#E07A38]/40 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white">
                        <GithubIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-neutral-400 font-medium">GitHub</div>
                        <div className="text-sm font-semibold text-white flex items-center gap-1 truncate">
                          <HoverScrambleText text="neelasaikumar" />
                          <ExternalLink className="w-3 h-3 opacity-60 flex-shrink-0" />
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </a>
              </Magnet>

              <Magnet className="block">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl"
                >
                  <SpotlightCard className="p-4 rounded-xl bg-[#140804]/85 border border-white/[0.08] hover:border-[#E07A38]/40 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white">
                        <LinkedinIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-neutral-400 font-medium">LinkedIn</div>
                        <div className="text-sm font-semibold text-white flex items-center gap-1 truncate">
                          <HoverScrambleText text="Neela Sai Kumar" />
                          <ExternalLink className="w-3 h-3 opacity-60 flex-shrink-0" />
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </a>
              </Magnet>

              <Magnet className="block">
                <a
                  href={PERSONAL_INFO.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl"
                >
                  <SpotlightCard
                    spotlightColor="#E07A38"
                    className="p-4 rounded-xl bg-[#140804]/85 border border-[#E07A38]/25 hover:border-[#FFB070]/55 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#E07A38]/12 border border-[#E07A38]/30 flex items-center justify-center text-[#FFB070]">
                        <WhatsAppIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-mono text-[#FFB070] flex items-center gap-1">
                          <span>WhatsApp</span>
                          <ExternalLink className="w-3 h-3 opacity-70" />
                        </div>
                        <div className="text-sm font-semibold text-white truncate">
                          {PERSONAL_INFO.phone}
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </a>
              </Magnet>

              <SpotlightCard className="p-4 rounded-xl bg-[#140804]/85 border border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-[#E07A38]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-neutral-400">Location</div>
                    <div className="text-sm font-semibold text-white truncate">
                      {PERSONAL_INFO.location}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </div>

          {/* Right: Interactive Form Panel */}
          <div ref={formColumnRef} className="lg:col-span-7">
            <CometCard rotateDepth={4} translateDepth={3}>
              <SpotlightCard className="rounded-[22px] bg-[#140804]/88 border border-white/[0.08] p-6 sm:p-8 shadow-2xl">
                <AnimatePresence>
                  {isSuccess ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-12 text-center space-y-4"
                    >
                      <div className="w-16 h-16 rounded-full bg-[#E07A38]/20 border border-[#FFB070]/35 flex items-center justify-center mx-auto text-[#FFB070]">
                        <Sparkles className="w-8 h-8" />
                      </div>
                      <h3 className="font-display font-bold text-2xl text-white">
                        Message Sent to Neela Sai Kumar
                      </h3>
                      <p className="text-sm text-neutral-300 max-w-md mx-auto">
                        Thank you{lastSubmitted.name ? `, ${lastSubmitted.name}` : ''}. Your note has been delivered, and a reply will go to{' '}
                        <span className="text-[#FFB070] font-mono underline">{lastSubmitted.email || 'your email'}</span>.
                      </p>
                      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                        <button
                          onClick={() => setIsSuccess(false)}
                          className="btn px-6 py-2.5 rounded-xl text-xs font-medium text-white bg-[#D96B27] hover:bg-[#E07A38] transition-colors cursor-pointer"
                        >
                          Send Another Message
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4 text-left">
                      <div className="hidden" aria-hidden="true">
                        <input
                          type="text"
                          name="botField"
                          value={formData.botField}
                          onChange={(e) => setFormData({ ...formData, botField: e.target.value })}
                          tabIndex={-1}
                          autoComplete="off"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-mono text-neutral-300">
                            Your Name <span className="text-[#E07A38]">*</span>
                          </label>
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => {
                              setFormData({ ...formData, name: e.target.value });
                              if (errors.name) setErrors({ ...errors, name: '' });
                            }}
                            placeholder="e.g. John Doe"
                            className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-[#E07A38] transition-colors ${
                              errors.name ? 'border-rose-500/60' : 'border-white/[0.08] focus:border-[#E07A38]/50'
                            }`}
                          />
                          {errors.name && (
                            <p className="text-[11px] font-mono text-rose-400 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" />
                              <span>{errors.name}</span>
                            </p>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-mono text-neutral-300">
                            Email Address <span className="text-[#E07A38]">*</span>
                          </label>
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => {
                              setFormData({ ...formData, email: e.target.value });
                              if (errors.email) setErrors({ ...errors, email: '' });
                            }}
                            placeholder="name@company.com"
                            className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-[#E07A38] transition-colors ${
                              errors.email ? 'border-rose-500/60' : 'border-white/[0.08] focus:border-[#E07A38]/50'
                            }`}
                          />
                          {errors.email && (
                            <p className="text-[11px] font-mono text-rose-400 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" />
                              <span>{errors.email}</span>
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-mono text-neutral-300">
                          Subject <span className="text-[#E07A38]">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.subject}
                          onChange={(e) => {
                            setFormData({ ...formData, subject: e.target.value });
                            if (errors.subject) setErrors({ ...errors, subject: '' });
                          }}
                          placeholder="Full-Stack Engineering Role / Collaboration"
                          className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-[#E07A38] transition-colors ${
                            errors.subject ? 'border-rose-500/60' : 'border-white/[0.08] focus:border-[#E07A38]/50'
                          }`}
                        />
                        {errors.subject && (
                          <p className="text-[11px] font-mono text-rose-400 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            <span>{errors.subject}</span>
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-mono text-neutral-300">
                          Message <span className="text-[#E07A38]">*</span>
                        </label>
                        <textarea
                          rows={4}
                          value={formData.message}
                          onChange={(e) => {
                            setFormData({ ...formData, message: e.target.value });
                            if (errors.message) setErrors({ ...errors, message: '' });
                          }}
                          placeholder="Share details about your project, idea, or role..."
                          className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-[#E07A38] transition-colors resize-none ${
                            errors.message ? 'border-rose-500/60' : 'border-white/[0.08] focus:border-[#E07A38]/50'
                          }`}
                        />
                        {errors.message && (
                          <p className="text-[11px] font-mono text-rose-400 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            <span>{errors.message}</span>
                          </p>
                        )}
                      </div>

                      {errors.form && (
                        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs space-y-2.5">
                          <div className="flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                            <p>{errors.form}</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <a
                              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                                PERSONAL_INFO.email
                              )}&su=${encodeURIComponent(
                                formData.subject ? `[Portfolio] ${formData.subject}` : 'Portfolio Collaboration Inquiry'
                              )}&body=${encodeURIComponent(
                                `From: ${formData.name || 'Visitor'} (${formData.email || 'N/A'})\n\n${formData.message}`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn px-4 py-2 rounded-lg bg-[#E07A38] text-white font-medium text-xs flex items-center gap-1.5"
                            >
                              <span>Gmail Web</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                            <a
                              href={`https://wa.me/918977955040?text=${encodeURIComponent(
                                `Hi Sai Kumar,\nName: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\n${formData.message}`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn px-4 py-2 rounded-lg bg-[#98451b]/45 text-[#fff4ea] font-medium text-xs flex items-center gap-1.5 border border-[#E07A38]/40"
                            >
                              <WhatsAppIcon className="w-3.5 h-3.5" />
                              <span>WhatsApp</span>
                            </a>
                          </div>
                        </div>
                      )}

                      <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                        <Magnet className="w-full sm:flex-1">
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="btn w-full py-3.5 px-6 rounded-xl font-display font-medium text-sm text-white bg-gradient-to-r from-[#D96B27] to-[#E07A38] hover:from-[#E07A38] hover:to-[#FFB070] shadow-[0_0_24px_rgba(224,122,56,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>Transmitting...</span>
                              </>
                            ) : (
                              <>
                                <Send className="w-4 h-4" />
                                <span>Send Message</span>
                              </>
                            )}
                          </button>
                        </Magnet>

                        <Magnet>
                          <a
                            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                              PERSONAL_INFO.email
                            )}&su=Portfolio%20Inquiry`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn w-full sm:w-auto py-3.5 px-5 rounded-xl text-xs font-mono text-neutral-300 bg-white/[0.03] border border-white/[0.08] hover:bg-white/[0.08] hover:text-white transition-all flex items-center justify-center gap-2"
                          >
                            <HoverScrambleText text="Open Gmail" />
                            <ExternalLink className="w-3.5 h-3.5 text-[#E07A38]" />
                          </a>
                        </Magnet>
                      </div>
                    </form>
                  )}
                </AnimatePresence>
              </SpotlightCard>
            </CometCard>
          </div>
        </div>
      </div>
    </section>
  );
};
