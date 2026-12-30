import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { SectionKicker } from './SectionKicker';

interface CarouselImage {
  src: string;
  alt: string;
}

const BASE = '/images/Carousel Project';

// Row 1: Mockups (6 items, 1920x1080)
const ROW_1_MOCKUPS: CarouselImage[] = [
  { src: `${BASE}/Mockup 1 - Ai Chatbot.webp`, alt: 'AI Chatbot Mockup 1' },
  { src: `${BASE}/Mockup 1 - BSD City.webp`, alt: 'BSD City Mockup 1' },
  { src: `${BASE}/Mockup 1 - Indolink.webp`, alt: 'Indolink Mockup 1' },
  { src: `${BASE}/Mockup 1 - Savmo.webp`, alt: 'Savmo Mockup 1' },
  { src: `${BASE}/Mockup 1 - UINRORS.webp`, alt: 'UINRORS Mockup 1' },
  { src: `${BASE}/Mockup - Bintaro Jaya.webp`, alt: 'Bintaro Jaya Mockup' },
];

// Row 2: Designs (12 items, mixed desktop / tablet / mobile aspect ratios)
const ROW_2_DESIGNS: CarouselImage[] = [
  { src: `${BASE}/Design - 1 - Ai Chatbot.webp`, alt: 'AI Chatbot Design 1' },
  { src: `${BASE}/Design 1 - Bintaro Jaya.webp`, alt: 'Bintaro Jaya Design 1' },
  { src: `${BASE}/Design 1 - BSD City.webp`, alt: 'BSD City Design 1' },
  { src: `${BASE}/Design 1 - Indolink.webp`, alt: 'Indolink Design 1' },
  { src: `${BASE}/Design 1 - Savmo.webp`, alt: 'Savmo Design 1' },
  { src: `${BASE}/Design 1 - UINRORS.webp`, alt: 'UINRORS Design 1' },
  { src: `${BASE}/Design - 2 - Ai Chatbot.webp`, alt: 'AI Chatbot Design 2' },
  { src: `${BASE}/Design 2 - Bintaro Jaya.webp`, alt: 'Bintaro Jaya Design 2' },
  { src: `${BASE}/Design 2 - BSD City.webp`, alt: 'BSD City Design 2' },
  { src: `${BASE}/Design 2 - Indolink.webp`, alt: 'Indolink Design 2' },
  { src: `${BASE}/Design 2 - Savmo.webp`, alt: 'Savmo Design 2' },
  { src: `${BASE}/Design 2- UINRORS.webp`, alt: 'UINRORS Design 2' },
];

// Row 3: Mockups (6 items, 1920x1080)
const ROW_3_MOCKUPS: CarouselImage[] = [
  { src: `${BASE}/Mockup 2 - Bintaro Jaya.webp`, alt: 'Bintaro Jaya Mockup 2' },
  { src: `${BASE}/Mockup 2 - BSD City.webp`, alt: 'BSD City Mockup 2' },
  { src: `${BASE}/Mockup 2 - Indolink.webp`, alt: 'Indolink Mockup 2' },
  { src: `${BASE}/Mockup 2 - Savmo.webp`, alt: 'Savmo Mockup 2' },
  { src: `${BASE}/Mockup 2 - UINRORS.webp`, alt: 'UINRORS Mockup 2' },
  { src: `${BASE}/Mockup 3 - BSD City.webp`, alt: 'BSD City Mockup 3' },
];

const TileCard: React.FC<{
  item: CarouselImage;
  onSelect: (item: CarouselImage) => void;
}> = ({ item, onSelect }) => (
  <button
    type="button"
    onClick={() => onSelect(item)}
    aria-label={`Preview ${item.alt}`}
    className="group relative h-[165px] sm:h-[195px] lg:h-[215px] w-auto shrink-0 overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white shadow-[0_8px_22px_-12px_rgba(17,17,17,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D1D5DB] cursor-zoom-in"
  >
    <img
      src={item.src}
      alt={item.alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      className="block h-full w-auto max-w-none object-contain transition-transform duration-500 group-hover:scale-[1.02]"
    />
  </button>
);

export const RecentWorkWall: React.FC = () => {
  const [selected, setSelected] = useState<CarouselImage | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <section
      aria-label="Recent work gallery"
      className="relative py-20 sm:py-24 lg:py-28 border-t border-[#EAEAEA]/80 overflow-hidden"
    >
      {/* Soft lime-green gradient aura at top and bottom of carousel container */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-32 sm:h-40 bg-gradient-to-b from-[#B4F835]/28 via-[#D9FF7A]/14 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-32 sm:h-40 bg-gradient-to-t from-[#B4F835]/28 via-[#D9FF7A]/14 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full aura-radial opacity-45"
      />

      {/* Header matching the portfolio's clean editorial design system */}
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 lg:grid lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-3">
            <SectionKicker>/ More Work</SectionKicker>
          </div>

          <div className="lg:col-span-5 lg:text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.04em] text-[#111111] leading-[1.06]">
              A Wall of Recent{' '}
              <span className="font-editorial font-normal">Work</span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <p className="max-w-[300px] lg:ml-auto text-sm sm:text-[15px] leading-relaxed text-[#4B5563]">
              A rolling look at product, UI/UX, SaaS, and mobile explorations across projects.
            </p>
          </div>
        </div>
      </div>

      {/* Three rolling marquee rows: Mockup / Design / Mockup (natural aspect ratio) */}
      <div className="relative z-10 mt-10 sm:mt-12 space-y-5 sm:space-y-6">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-14 sm:w-24 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-14 sm:w-24 bg-gradient-to-l from-white to-transparent" />

        {/* Row 1: Mockups */}
        <div className="marquee-wrapper overflow-hidden py-1">
          <div
            className="animate-marquee gap-4 sm:gap-5 px-2.5"
            style={{ animationDuration: '42s' }}
          >
            {[...ROW_1_MOCKUPS, ...ROW_1_MOCKUPS].map((item, idx) => (
              <TileCard
                key={`r1-${idx}-${item.alt}`}
                item={item}
                onSelect={setSelected}
              />
            ))}
          </div>
        </div>

        {/* Row 2: Designs */}
        <div className="marquee-wrapper overflow-hidden py-1">
          <div
            className="animate-marquee-reverse gap-4 sm:gap-5 px-2.5"
            style={{ animationDuration: '68s' }}
          >
            {[...ROW_2_DESIGNS, ...ROW_2_DESIGNS].map((item, idx) => (
              <TileCard
                key={`r2-${idx}-${item.alt}`}
                item={item}
                onSelect={setSelected}
              />
            ))}
          </div>
        </div>

        {/* Row 3: Mockups */}
        <div className="marquee-wrapper overflow-hidden py-1">
          <div
            className="animate-marquee gap-4 sm:gap-5 px-2.5"
            style={{ animationDuration: '46s' }}
          >
            {[...ROW_3_MOCKUPS, ...ROW_3_MOCKUPS].map((item, idx) => (
              <TileCard
                key={`r3-${idx}-${item.alt}`}
                item={item}
                onSelect={setSelected}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Full-resolution click-to-zoom lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={selected.alt}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close preview"
              className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/12 text-white border border-white/20 transition-colors hover:bg-white/25 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.img
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              src={selected.src}
              alt={selected.alt}
              className="max-h-[88vh] max-w-[92vw] rounded-2xl shadow-2xl object-contain bg-white"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
