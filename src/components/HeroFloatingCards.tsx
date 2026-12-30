import React from 'react';
import { motion } from 'framer-motion';
import { MousePointer2 } from 'lucide-react';

export const HeroFloatingCards: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none hidden lg:block absolute inset-0 z-20"
    >
      {/* Left upper tilted quote card (well clear of portrait & left badge) */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.94, rotate: -6 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotate: -6 }}
        transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-[-54%] xl:left-[-68%] top-[14%] w-[205px] xl:w-[225px]"
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.04, y: -4 }}
          className="pointer-events-auto relative rounded-2xl border border-[#EAEAEA] bg-white/90 px-4 py-3.5 shadow-[0_18px_38px_-14px_rgba(17,17,17,0.16)] backdrop-blur-md transition-shadow hover:shadow-[0_22px_44px_-12px_rgba(17,17,17,0.22)]"
        >
          <p className="text-[12.5px] xl:text-[13px] font-medium leading-[1.45] text-[#111111]">
            &ldquo;Turning complex problems into clear, user-centered interfaces.&rdquo;
          </p>
          <p className="mt-2.5 text-right text-[11px] font-medium text-[#6B7280]">
            UI/UX Design
          </p>

          {/* Outlined pointer cursor pointing toward the portrait */}
          <MousePointer2
            className="absolute -right-6 -bottom-4 h-5 w-5 text-[#111111] drop-shadow-[0_2px_4px_rgba(0,0,0,0.08)]"
            strokeWidth={1.75}
            style={{ transform: 'rotate(-8deg)' }}
          />
        </motion.div>
      </motion.div>

      {/* Right upper-mid tilted quote card (well clear of portrait & right bio paragraph) */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.94, rotate: 5 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotate: 5 }}
        transition={{ duration: 0.85, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute right-[-52%] xl:right-[-66%] top-[34%] w-[205px] xl:w-[225px]"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.04, y: -4 }}
          className="pointer-events-auto relative rounded-2xl border border-[#EAEAEA] bg-white/90 px-4 py-3.5 shadow-[0_18px_38px_-14px_rgba(17,17,17,0.16)] backdrop-blur-md transition-shadow hover:shadow-[0_22px_44px_-12px_rgba(17,17,17,0.22)]"
        >
          <p className="text-[12.5px] xl:text-[13px] font-medium leading-[1.45] text-[#111111]">
            &ldquo;Shipping thoughtful products from PRD to real user impact.&rdquo;
          </p>
          <p className="mt-2.5 text-right text-[11px] font-medium text-[#6B7280]">
            Product Management
          </p>

          {/* Outlined pointer cursor pointing toward the card */}
          <MousePointer2
            className="absolute -left-6 -top-4 h-5 w-5 text-[#111111] drop-shadow-[0_2px_4px_rgba(0,0,0,0.08)]"
            strokeWidth={1.75}
            style={{ transform: 'rotate(82deg)' }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
};
