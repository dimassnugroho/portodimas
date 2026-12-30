import React from 'react';
import { motion } from 'framer-motion';
import { OWNER } from '../data/portfolio';

export const AboutLanyardCard: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-8">
      <motion.div
        animate={{ rotate: [-2.4, 2.4, -2.4] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{
          rotate: 0,
          y: -4,
          transition: { type: 'spring', stiffness: 260, damping: 20 },
        }}
        className="flex flex-col items-center justify-center"
        style={{ transformOrigin: '50% 0%' }}
      >
        {/* Simple Vertical Lanyard Strap + Clip (lime-green aura palette) */}
        <div className="relative z-20 mb-[-18px] flex flex-col items-center">
          <div className="mb-[-10px] h-[72px] w-[78px] rounded-b-[12px] border border-white/65 bg-gradient-to-b from-[#b4f83545] via-[#d9ff7ad8] via-[55%] to-[#b4f835f0] shadow-[0px_6px_16px_0px_rgba(132,204,22,0.22)]" />
          <div className="flex h-[26px] w-[40px] flex-col items-center justify-center overflow-hidden rounded-[8px] border border-[#d9ff7af2] bg-gradient-to-b from-[#fffffffa] to-[#f4ffe0f5] px-[8px] py-[6px] shadow-[0px_4px_10px_0px_rgba(17,17,17,0.12)]">
            <div className="h-[4px] w-[20px] rounded-full bg-[#b4f835]" />
          </div>
        </div>

        {/* ID Badge Card (lime-green glass gradient matching the site aura) */}
        <div
          className="relative z-10 flex h-[444px] w-full max-w-[366px] flex-col items-center justify-between overflow-hidden rounded-[28px] border-2 border-[#fffffff5] px-7 pb-8 pt-[22px] shadow-[0px_6px_16px_0px_rgba(17,17,17,0.06),0px_24px_48px_-4px_rgba(132,204,22,0.24)]"
          style={{
            backgroundImage:
              'linear-gradient(155.92deg, rgba(217, 255, 122, 0.72) 0%, rgba(252, 255, 245, 0.98) 32.31%, rgba(242, 255, 210, 0.92) 60%, rgba(180, 248, 53, 0.58) 100%)',
          }}
        >
          {/* Lanyard Slot Cutout */}
          <div className="h-[14px] w-[64px] shrink-0 rounded-full border border-[#d9ff7ae6] bg-white" />

          {/* Meta Row */}
          <div className="flex w-full items-center justify-between whitespace-nowrap">
            <p className="font-editorial text-[20px] text-[#3f6212] leading-none">
              {OWNER.wordmark}.
            </p>
            <p className="text-[11px] font-medium tracking-[0.04em] text-[#4b5563]">
              © 2026
            </p>
          </div>

          {/* Clover Portrait Frame tinted softly lime-green */}
          <div className="relative h-[214px] w-[214px] shrink-0 drop-shadow-[0px_10px_14px_rgba(101,163,13,0.18)]">
            {/* Soft lime studio backdrop clipped to clover shape */}
            <div
              className="absolute inset-[6.54%_4.67%_2.8%_4.67%]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(247, 254, 231, 0.95) 0%, rgba(217, 255, 122, 0.75) 100%)',
                maskImage: 'url("/images/lanyard/clover-backdrop.svg")',
                WebkitMaskImage: 'url("/images/lanyard/clover-backdrop.svg")',
                maskSize: 'contain',
                WebkitMaskSize: 'contain',
                maskRepeat: 'no-repeat',
                WebkitMaskRepeat: 'no-repeat',
                maskPosition: 'center',
                WebkitMaskPosition: 'center',
              }}
            />

            {/* Masked Cutout Subject using local high-res photo */}
            <div
              className="absolute inset-[6.54%_4.67%_2.8%_4.67%] overflow-hidden"
              style={{
                maskImage: 'url("/images/lanyard/clover-backdrop.svg")',
                WebkitMaskImage: 'url("/images/lanyard/clover-backdrop.svg")',
                maskSize: 'contain',
                WebkitMaskSize: 'contain',
                maskRepeat: 'no-repeat',
                WebkitMaskRepeat: 'no-repeat',
                maskPosition: 'center',
                WebkitMaskPosition: 'center',
              }}
            >
              <img
                src="/images/WhatsApp Image 2026-12-24 at 21.17.15.webp"
                alt={`${OWNER.firstName} ${OWNER.lastName}`}
                className="h-full w-full object-cover object-[50%_58%] scale-[1.82]"
                style={{ transformOrigin: '50% 42%' }}
              />
            </div>

            {/* Clover White Outline SVG */}
            <div className="pointer-events-none absolute inset-[6.54%_4.67%_2.8%_4.67%]">
              <div className="absolute inset-[-0.9%]">
                <img
                  src="/images/lanyard/clover-outline.svg"
                  alt=""
                  aria-hidden="true"
                  className="block h-full w-full max-w-none"
                />
              </div>
            </div>
          </div>

          {/* Identity Text */}
          <div className="flex flex-col items-center gap-1 whitespace-nowrap text-center">
            <p className="text-[28px] sm:text-[30px] font-medium tracking-[-0.035em] text-[#111111] leading-tight">
              {OWNER.firstName} {OWNER.lastName}
            </p>
            <p className="text-[12px] sm:text-[13px] font-normal text-[#4b5563]">
              Product Designer | Product Manager | Developer
            </p>
          </div>
        </div>
      </motion.div>

      {/* Profile Social Icons */}
      <div className="flex items-center justify-center gap-5 p-1">
        <a
          href="https://x.com"
          target="_blank"
          rel="noreferrer"
          aria-label="X"
          className="opacity-85 transition-all hover:scale-110 hover:opacity-100"
        >
          <img src="/images/lanyard/social-x.svg" alt="X" className="h-[19px] w-[19px]" />
        </a>
        <a
          href={OWNER.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="opacity-85 transition-all hover:scale-110 hover:opacity-100"
        >
          <img
            src="/images/lanyard/social-linkedin.svg"
            alt="LinkedIn"
            className="h-[19px] w-[19px]"
          />
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="opacity-85 transition-all hover:scale-110 hover:opacity-100"
        >
          <img
            src="/images/lanyard/social-instagram.svg"
            alt="Instagram"
            className="h-[19px] w-[19px]"
          />
        </a>
      </div>
    </div>
  );
};
