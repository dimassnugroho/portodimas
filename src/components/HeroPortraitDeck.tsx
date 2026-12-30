import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HERO_PORTRAITS } from '../data/portfolio';
import { HeroFloatingCards } from './HeroFloatingCards';

interface HeroPortraitDeckProps {
  activeIndex: number;
}

export const HeroPortraitDeck: React.FC<HeroPortraitDeckProps> = ({ activeIndex }) => {
  // Preload all 4 cutout angles so switching is instantaneous with zero flicker
  useEffect(() => {
    HERO_PORTRAITS.forEach((item) => {
      const img = new Image();
      img.src = item.src;
    });
  }, []);

  const current = HERO_PORTRAITS[activeIndex % HERO_PORTRAITS.length];

  return (
    <div className="relative flex h-full w-full items-end justify-center select-none pointer-events-none">
      {/* Cutout portrait scales cleanly to fit the exact remaining viewport height */}
      <div
        className="relative h-[420px] sm:h-[520px] lg:h-[calc(100svh-180px)] lg:max-h-[680px] w-[360px] sm:w-[480px] lg:w-[640px] lg:-mx-20 -mt-12 lg:-mt-20 overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 74%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 74%, rgba(0,0,0,0) 100%)',
        }}
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={current.id}
            src={current.src}
            alt={current.alt}
            initial={{
              opacity: 0,
              filter: 'grayscale(1) contrast(1.1) brightness(1.03) blur(2px)',
            }}
            animate={{
              opacity: 1,
              filter: 'grayscale(1) contrast(1.1) brightness(1.03) blur(0px)',
            }}
            exit={{
              opacity: 0,
              filter: 'grayscale(1) contrast(1.1) brightness(1.03) blur(2px)',
            }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute inset-0 h-full w-full object-contain object-bottom grayscale contrast-[1.1] brightness-[1.03] ${current.className ?? ''}`}
            style={{
              objectPosition: current.objectPosition,
              transform: `translateY(22%) scale(${current.zoom})`,
              transformOrigin: '50% 82%',
              clipPath: 'inset(0% 0% 18% 0%)',
            }}
          />
        </AnimatePresence>

        {/* Soft bottom white fade blending seamlessly into the white canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/80 to-transparent z-10"
        />
      </div>

      {/* Floating tilted quote cards with pointer arrows around the portrait */}
      <HeroFloatingCards />
    </div>
  );
};
