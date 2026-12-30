import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { OWNER } from '../data/portfolio';

interface WelcomeScreenProps {
  onComplete: () => void;
}

type Phase = 'signing' | 'blinking' | 'flying';

interface FlightTarget {
  x: number;
  y: number;
  scale: number;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<Phase>('signing');
  const [target, setTarget] = useState<FlightTarget>({ x: 0, y: 0, scale: 1 });
  const brandRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const [isDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      document.documentElement.classList.contains('dark') ||
      localStorage.getItem('theme') === 'dark'
    );
  });

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Phase 1 -> 2: signature wipe finishes (3.1s + 0.2s delay)
    const blinkTimer = window.setTimeout(() => {
      setPhase('blinking');
    }, 3350);

    // Phase 2 -> 3: pause while lime diamond blinks, then fly into navbar
    const flyTimer = window.setTimeout(() => {
      const navBrand = document.getElementById('navbar-brand');
      const currentBrand = brandRef.current;

      if (navBrand && currentBrand) {
        const navRect = navBrand.getBoundingClientRect();
        const brandRect = currentBrand.getBoundingClientRect();

        // Scale matched to navbar brand height/width so "Dimassen" lands cleanly
        const scale = navRect.height > 0 ? navRect.height / brandRect.height : 0.3;

        // With transformOrigin: 'left center', align left edge & vertical center
        const x = navRect.left - brandRect.left;
        const y =
          navRect.top + navRect.height / 2 - (brandRect.top + brandRect.height / 2);

        setTarget({ x, y, scale });
      }

      setPhase('flying');
      document.body.style.overflow = prevOverflow;
    }, 5050);

    // Unmount seamlessly right after flight finishes
    const doneTimer = window.setTimeout(() => {
      onCompleteRef.current();
    }, 6250);

    return () => {
      window.clearTimeout(blinkTimer);
      window.clearTimeout(flyTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const isFlying = phase === 'flying';
  const showDot = phase === 'blinking' || phase === 'flying';

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none select-none"
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      {/* Solid backdrop that softly fades out as the brand flies into the navbar */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={{ opacity: isFlying ? 0 : 1 }}
        transition={{ duration: 0.95, ease: [0.65, 0, 0.35, 1] }}
        className={`absolute inset-0 ${isFlying ? 'pointer-events-none' : 'pointer-events-auto'} ${
          isDark ? 'bg-[#0B0B0C]' : 'bg-white'
        }`}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B4F835]/14 blur-[120px]" />
        </div>
      </motion.div>

      {/* Brand lockup (glowing lime diamond + Dimassen signature) that flies to navbar */}
      <motion.div
        ref={brandRef}
        initial={{ x: 0, y: 0, scale: 1 }}
        animate={
          isFlying
            ? { x: target.x, y: target.y, scale: target.scale }
            : { x: 0, y: 0, scale: 1 }
        }
        transition={{ duration: 1.15, ease: [0.65, 0, 0.35, 1] }}
        style={{ transformOrigin: 'left center' }}
        className="relative z-10 flex items-center gap-[0.28em] text-[clamp(3.2rem,11vw,8.5rem)]"
      >
        {/* Glowing lime diamond dot — appears after signature finishes and blinks */}
        <motion.span
          ref={dotRef}
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.3, width: 0, marginRight: '-0.28em' }}
          animate={
            showDot
              ? {
                  opacity: isFlying ? 1 : [1, 0.18, 1, 0.18, 1],
                  scale: 1,
                  width: '0.24em',
                  marginRight: '0em',
                }
              : { opacity: 0, scale: 0.3, width: 0, marginRight: '-0.28em' }
          }
          transition={
            isFlying
              ? { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
              : showDot
              ? {
                  width: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  marginRight: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  scale: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  opacity: {
                    duration: 1.5,
                    times: [0, 0.25, 0.5, 0.75, 1],
                    ease: 'easeInOut',
                  },
                }
              : { duration: 0.2 }
          }
          className="inline-block shrink-0 h-[0.24em] rotate-45 rounded-[0.06em] bg-[#B4F835] shadow-[0_0_24px_rgba(180,248,53,0.9)]"
        />

        {/* Signature wipe wordmark */}
        <div className="relative inline-block">
          {/* Faint ghost layer */}
          <p
            aria-hidden="true"
            className={`font-editorial italic font-normal whitespace-nowrap leading-[0.95] tracking-[-0.04em] ${
              isDark ? 'text-white/15' : 'text-[#9CA3AF]/30'
            }`}
          >
            {OWNER.fullWordmark}
          </p>

          {/* Crisp ink layer wiping left-to-right */}
          <motion.p
            initial={{ clipPath: 'inset(-30% 110% -30% -10%)' }}
            animate={{ clipPath: 'inset(-30% -10% -30% -10%)' }}
            transition={{
              duration: 3.1,
              delay: 0.2,
              ease: [0.37, 0, 0.63, 1],
            }}
            className={`font-editorial italic font-normal whitespace-nowrap leading-[0.95] tracking-[-0.04em] absolute inset-0 ${
              isDark ? 'text-[#F3F4F6]' : 'text-[#111111]'
            }`}
          >
            {OWNER.fullWordmark}
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
};
