import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { WORKFLOW_STEPS, type WorkflowStep } from '../data/portfolio';

interface StackingCardProps {
  step: WorkflowStep;
  index: number;
  total: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

const StackingCard: React.FC<StackingCardProps> = ({
  step,
  index,
  total,
  containerRef,
}) => {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Gently scale a card only as subsequent cards rise over it
  const start = index / total;
  const end = Math.min(1, (index + 1) / total + 0.15);
  const targetScale = 1 - (total - 1 - index) * 0.025;
  const scale = useTransform(scrollYProgress, [start, end], [1, targetScale]);

  return (
    <div
      className="sticky pb-8 sm:pb-12"
      style={{
        top: `calc(6.75rem + ${index * 16}px)`,
        zIndex: index + 1,
      }}
    >
      <motion.article
        style={{ scale, transformOrigin: 'top center' }}
        className="card-ambient mx-auto w-full max-w-5xl rounded-3xl border border-[#EAEAEA] bg-white p-7 sm:p-10 lg:p-12 shadow-[0_24px_60px_-24px_rgba(17,17,17,0.14)]"
      >
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-0 items-center">
          {/* Left column: Number, Title, Detailed Paragraph */}
          <div className="md:col-span-7 md:pr-10 lg:pr-12">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-baseline gap-4">
                <span className="font-editorial text-4xl sm:text-5xl text-[#111111]">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                    {step.title}
                  </h3>
                  <p className="font-editorial text-xl leading-tight text-[#6B7280]">
                    {step.italic}
                  </p>
                </div>
              </div>

              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#B4F835] shadow-[0_0_0_4px_rgba(180,248,53,0.18)] md:hidden" />
            </div>

            <p className="mt-6 text-sm sm:text-[15.5px] leading-relaxed text-[#4B5563]">
              {step.description}
            </p>
          </div>

          {/* Right column: Vertical hairline divider + Tools & Skills */}
          <div className="border-t border-[#EAEAEA] pt-6 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-10 lg:pl-12">
            <div className="flex items-center justify-between mb-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9CA3AF]">
                Tools &amp; Skills
              </p>
              <span className="hidden md:inline-block h-2.5 w-2.5 rounded-full bg-[#B4F835] shadow-[0_0_0_4px_rgba(180,248,53,0.18)]" />
            </div>

            <div className="flex flex-wrap gap-2">
              {step.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-[#EAEAEA] bg-[#F9FAFB] px-3.5 py-1.5 text-xs font-medium text-[#111111]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
};

export const WorkflowShowcase: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative mx-auto max-w-5xl pt-4 pb-10">
      {WORKFLOW_STEPS.map((step, index) => (
        <StackingCard
          key={step.number}
          step={step}
          index={index}
          total={WORKFLOW_STEPS.length}
          containerRef={containerRef}
        />
      ))}
    </div>
  );
};
