import React, { useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { OWNER } from '../data/portfolio';

export const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(wordmarkRef, { once: true, amount: 0.1 });
  const [replayKey, setReplayKey] = useState(0);

  const jumpTo = (hash: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        if (hash === '#top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
        }
      }, 120);
      return;
    }

    if (hash === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleReplay = () => {
    setReplayKey((k) => k + 1);
  };

  return (
    <footer className="relative overflow-hidden bg-white pt-14 md:pt-20 border-t border-[#EAEAEA]/80">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <nav
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-[#111111]"
            aria-label="Footer navigation"
          >
            <button
              type="button"
              onClick={() => jumpTo('#top')}
              className="hover:text-[#6B7280] transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => jumpTo('#about')}
              className="hover:text-[#6B7280] transition-colors cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => jumpTo('#process')}
              className="hover:text-[#6B7280] transition-colors cursor-pointer"
            >
              Process
            </button>
            <button
              type="button"
              onClick={() => jumpTo('#projects')}
              className="hover:text-[#6B7280] transition-colors cursor-pointer"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => jumpTo('#contact')}
              className="hover:text-[#6B7280] transition-colors cursor-pointer"
            >
              Contact
            </button>
          </nav>

          <p className="text-sm text-[#6B7280]">
            © {new Date().getFullYear()} {OWNER.firstName} {OWNER.lastName}. All rights reserved.
          </p>
        </div>
      </div>

      {/* Oversized edge-to-edge footer wordmark with reliable signature wipe animation */}
      <div
        ref={wordmarkRef}
        className="relative mt-10 md:mt-14 w-full overflow-hidden text-center leading-none cursor-pointer"
        onClick={handleReplay}
        title="Click to replay signature"
      >
        <div className="relative inline-block translate-y-[12%]">
          {/* Faint base ghost text */}
          <p
            aria-hidden="true"
            className="footer-wordmark whitespace-nowrap text-[#9CA3AF]/30"
          >
            {OWNER.fullWordmark}
          </p>

          {/* Crisp ink layer wiping left-to-right like a signature */}
          <motion.p
            key={replayKey}
            aria-hidden="true"
            initial={{ clipPath: 'inset(-30% 110% -30% -10%)' }}
            animate={
              isInView || replayKey > 0
                ? { clipPath: 'inset(-30% -10% -30% -10%)' }
                : { clipPath: 'inset(-30% 110% -30% -10%)' }
            }
            transition={{ duration: 1.8, ease: [0.32, 0.72, 0.24, 1] }}
            className="footer-wordmark whitespace-nowrap text-[#111111] absolute inset-0"
          >
            {OWNER.fullWordmark}
          </motion.p>
        </div>
      </div>
    </footer>
  );
};
