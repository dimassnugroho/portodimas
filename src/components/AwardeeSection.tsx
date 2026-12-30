import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Maximize2, Trophy, X } from 'lucide-react';
import { AWARDS, type AwardItem } from '../data/portfolio';
import { SectionKicker } from './SectionKicker';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export const AwardeeSection: React.FC = () => {
  const [selectedAward, setSelectedAward] = useState<AwardItem | null>(null);

  useEffect(() => {
    if (!selectedAward) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedAward(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedAward]);

  return (
    <section
      id="awards"
      className="relative py-20 sm:py-24 lg:py-28 border-t border-[#EAEAEA]/80 overflow-x-clip"
    >
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Left-aligned editorial header (matching Testimonials) */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-3xl"
        >
          <SectionKicker>/ Awardee</SectionKicker>
          <h2 className="mt-3 text-4xl sm:text-5xl md:text-[3.4rem] font-bold tracking-[-0.035em] text-[#111111]">
            Awards &amp;{' '}
            <span className="font-editorial font-normal">Certificates.</span>
          </h2>
        </motion.div>

        {/* Equal 2-column split separated by hairline divider */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-0">
          {AWARDS.map((award, idx) => {
            const isFirst = idx === 0;
            const IconComponent = isFirst ? Trophy : Award;

            return (
              <motion.article
                key={award.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.08 }}
                className={`flex h-full flex-col justify-between ${
                  isFirst
                    ? 'lg:pr-12'
                    : 'lg:border-l lg:border-[#EAEAEA] lg:pl-12 pt-10 lg:pt-0 border-t border-[#EAEAEA] lg:border-t-0'
                }`}
              >
                <div className="flex flex-1 flex-col">
                  {/* Index + icon + period row */}
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#6B7280]">
                    <span className="tabular-nums text-[#9CA3AF]">
                      {award.index}
                    </span>
                    <IconComponent className="h-4 w-4 text-[#111111]" strokeWidth={1.6} />
                    <span>{award.period}</span>
                    <span className="text-[#D1D5DB]">·</span>
                    <span className="font-medium text-[#4B5563]">
                      {award.badge}
                    </span>
                  </div>

                  {/* Title & description */}
                  <h3 className="mt-5 text-xl sm:text-2xl font-semibold leading-[1.3] tracking-[-0.025em] text-[#111111]">
                    {award.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#6B7280]">
                    {award.description}
                  </p>

                  {/* Certificate preview (equal frame & height, aligned at bottom) */}
                  <button
                    type="button"
                    onClick={() => setSelectedAward(award)}
                    className="group relative mt-auto pt-6 w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-2xl"
                    aria-label={`Preview certificate for ${award.title}`}
                  >
                    <div
                      className="flex h-[280px] sm:h-[320px] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#EAEAEA] bg-[#F9FAFB] p-5 sm:p-6 cursor-zoom-in transition-colors duration-300 hover:border-[#D1D5DB]"
                      style={{
                        backgroundImage: `radial-gradient(ellipse 80% 70% at 50% 0%, ${award.accentTint}, transparent 75%)`,
                      }}
                    >
                      <img
                        src={award.image}
                        alt={award.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full max-h-[240px] sm:max-h-[272px] w-auto max-w-full rounded-lg border border-black/5 bg-white object-contain shadow-[0_14px_30px_-12px_rgba(17,17,17,0.2)] transition-transform duration-500 group-hover:scale-[1.03]"
                      />

                      <span className="pointer-events-none absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-white/95 px-3 py-1.5 text-[11px] font-medium text-[#111111] opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                        <Maximize2 className="h-3 w-3" />
                        View Full
                      </span>
                    </div>
                  </button>
                </div>

                {/* Footer meta (matching Testimonials footer rhythm) */}
                <footer className="mt-6 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-[#111111]">
                      {award.issuer}
                    </p>
                    <p className="text-xs text-[#6B7280]">{award.subtitle}</p>
                  </div>
                  <span className="rounded-full border border-[#EAEAEA] bg-white px-3 py-1 text-xs font-medium text-[#4B5563]">
                    {award.role}
                  </span>
                </footer>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal for full certificate inspection */}
      <AnimatePresence>
        {selectedAward && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedAward(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 sm:p-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selectedAward.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-white p-4 sm:p-6 shadow-2xl"
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#6B7280]">
                    {selectedAward.period} · {selectedAward.issuer}
                  </p>
                  <h3 className="mt-1 text-lg sm:text-xl font-bold tracking-tight text-[#111111]">
                    {selectedAward.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedAward(null)}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#EAEAEA] bg-[#F9FAFB] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white cursor-pointer"
                  aria-label="Close preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-1 items-center justify-center overflow-auto rounded-2xl border border-[#EAEAEA] bg-[#F9FAFB] p-4">
                <img
                  src={selectedAward.image}
                  alt={selectedAward.imageAlt}
                  className="max-h-[68vh] w-auto max-w-full rounded-lg object-contain shadow-md"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
