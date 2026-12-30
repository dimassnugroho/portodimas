import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Send, X } from 'lucide-react';
import { OWNER } from '../data/portfolio';

interface ContactDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const ContactDrawer: React.FC<ContactDrawerProps> = ({ open, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-black/25 backdrop-blur-sm flex justify-end"
          onClick={resetAndClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-full w-full max-w-[500px] flex-col bg-white p-6 sm:p-10 shadow-2xl border-l border-[#EAEAEA] overflow-y-auto"
          >
            {/* Subtle aura accent inside drawer */}
            <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full aura-radial opacity-45" />

            <div className="relative flex items-start justify-between">
              <div>
                <p className="font-editorial text-xl text-[#6B7280]">/ Say Hello</p>
                <h2 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight text-[#111111]">
                  Let&apos;s work{' '}
                  <span className="font-editorial font-normal">together</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close contact drawer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EAEAEA] bg-white text-[#111111] transition-colors hover:bg-[#111111] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative mt-6 rounded-2xl border border-[#EAEAEA] bg-[#F9FAFB] p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wider text-[#9CA3AF]">
                  Direct Email
                </p>
                <p className="mt-0.5 truncate text-sm font-medium text-[#111111]">
                  {OWNER.email}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-white px-3.5 py-2 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-lime-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {submitted ? (
              <div className="relative mt-10 flex flex-1 flex-col items-center justify-center text-center rounded-3xl border border-[#EAEAEA] bg-[#F9FAFB] p-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#B4F835]/35 text-[#111111]">
                  <Send className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-2xl font-bold tracking-tight text-[#111111]">
                  Message received
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#6B7280]">
                  Thanks for reaching out, {name}. I usually reply within one business
                  day from Copenhagen.
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-sm font-medium text-white cursor-pointer"
                >
                  Back to Portfolio
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="relative mt-8 flex flex-1 flex-col gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-wider text-[#6B7280] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-2xl border border-[#EAEAEA] bg-[#F9FAFB] px-4 py-3 text-sm text-[#111111] placeholder:text-[#9CA3AF] outline-none transition-colors focus:border-[#111111] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-wider text-[#6B7280] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-2xl border border-[#EAEAEA] bg-[#F9FAFB] px-4 py-3 text-sm text-[#111111] placeholder:text-[#9CA3AF] outline-none transition-colors focus:border-[#111111] focus:bg-white"
                  />
                </div>

                <div className="flex-1">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium uppercase tracking-wider text-[#6B7280] mb-2"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about what you're building, timeline, and goals..."
                    className="w-full resize-none rounded-2xl border border-[#EAEAEA] bg-[#F9FAFB] px-4 py-3 text-sm text-[#111111] placeholder:text-[#9CA3AF] outline-none transition-colors focus:border-[#111111] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-sm font-medium text-white transition-all hover:scale-[1.01] hover:bg-black/90 active:scale-[0.99] cursor-pointer"
                >
                  Send Message
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
