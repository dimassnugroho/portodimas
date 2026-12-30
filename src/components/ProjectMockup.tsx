import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Leaf,
  Mic,
  Sparkles,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

const SOLSTICE_SLIDES = [
  {
    eyebrow: 'Sunday Evening',
    prompt: 'What felt unexpectedly light this week?',
    body: 'Stepping away from screens on Tuesday morning gave me room to rethink the launch flow without rushing the typography.',
    tags: ['Clarity', 'Rested'],
  },
  {
    eyebrow: 'Sprint Planning',
    prompt: 'Aligning Q2 roadmaps with zero scope drift.',
    body: 'Clear user stories and acceptance criteria kept design, engineering, and business stakeholders moving in lockstep.',
    tags: ['PRD Ready', 'Scoped'],
  },
  {
    eyebrow: 'Release Check',
    prompt: 'Ready for QA sign-off and production rollout.',
    body: 'Every critical path passed user validation with measurable acceptance criteria before launch day.',
    tags: ['Validated', 'Launch'],
  },
];

interface ProjectMockupProps {
  project: ProjectItem;
  variant?: 'card' | 'overview' | 'analytics' | 'mobile' | 'system';
}

export const ProjectMockup: React.FC<ProjectMockupProps> = ({
  project,
  variant = 'card',
}) => {
  const accent = project.theme.accentHex;
  const softBg = project.theme.badgeBg;
  const borderCol = project.theme.border;
  const isCard = variant === 'card';
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!isCard) return;
    const interval = setInterval(() => {
      setCycle((prev) => prev + 1);
    }, 2800);
    return () => clearInterval(interval);
  }, [isCard]);

  if (project.coverImage && (variant === 'card' || variant === 'overview')) {
    return (
      <div className="w-full overflow-hidden rounded-2xl border border-[#EAEAEA]/80 bg-white shadow-[0_24px_60px_-24px_rgba(17,17,17,0.18)]">
        <img
          src={project.coverImage}
          alt={`${project.title} showcase`}
          className="h-auto w-full max-h-[520px] object-cover object-center"
        />
      </div>
    );
  }

  if (variant === 'mobile') {
    return (
      <div className="flex h-full min-h-[260px] w-full items-center justify-center py-6 px-4">
        <div className="w-[220px] rounded-[2rem] border border-[#EAEAEA] bg-white p-3 shadow-[0_24px_50px_-20px_rgba(17,17,17,0.16)]">
          <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-[#EAEAEA]" />
          <div
            className="rounded-2xl p-4"
            style={{ background: `linear-gradient(135deg, ${softBg}, #FFFFFF)` }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-[#6B7280]">
                {project.title} Mobile
              </span>
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: accent }}
              />
            </div>
            <p className="mt-3 text-xl font-bold tracking-tight text-[#111111]">
              {project.mockupKey === 'lumina' && '$184,200'}
              {project.mockupKey === 'solstice' && 'Calm · 84'}
              {project.mockupKey === 'kinetix' && '92 Ready'}
              {project.mockupKey === 'verdant' && '-14.2 tCO₂'}
            </p>
            <p className="mt-1 text-[11px] text-[#6B7280]">
              {project.mockupKey === 'lumina' && 'Pending wire · 2 sign-offs'}
              {project.mockupKey === 'solstice' && 'Evening reflection ready'}
              {project.mockupKey === 'kinetix' && 'Optimal threshold window'}
              {project.mockupKey === 'verdant' && '3 supplier proofs verified'}
            </p>
          </div>
          <div className="mt-3 space-y-2">
            {[72, 90, 56].map((w, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-xl border border-[#EAEAEA] bg-[#F9FAFB] px-3 py-2"
              >
                <div className="h-2 rounded-full bg-[#D1D5DB]" style={{ width: `${w}%` }} />
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'analytics') {
    const bars =
      project.mockupKey === 'kinetix'
        ? [38, 62, 78, 54, 92, 84, 68, 95]
        : project.mockupKey === 'verdant'
          ? [88, 76, 70, 62, 54, 48, 39, 31]
          : [44, 52, 60, 58, 72, 81, 86, 94];

    return (
      <div className="w-full rounded-2xl border border-[#EAEAEA] bg-white p-5 sm:p-6 shadow-[0_14px_36px_-18px_rgba(17,17,17,0.12)]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-[#9CA3AF]">
              Signal Trend
            </p>
            <p className="mt-0.5 text-lg font-bold text-[#111111]">
              {project.mockupKey === 'verdant' ? 'Emissions Trajectory' : 'Performance Index'}
            </p>
          </div>
          <span
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold"
            style={{ backgroundColor: softBg, color: project.theme.ink }}
          >
            <TrendingUp className="h-3 w-3" />
            {project.mockupKey === 'verdant' ? '−28.4%' : '+34.2%'}
          </span>
        </div>

        <div className="mt-6 flex h-36 items-end gap-2.5">
          {bars.map((val, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1.5 h-full justify-end">
              <div
                className="w-full rounded-t-lg transition-all duration-500"
                style={{
                  height: `${val}%`,
                  background:
                    i >= bars.length - 2
                      ? accent
                      : `linear-gradient(180deg, ${project.theme.primary}88, ${project.theme.secondary}44)`,
                }}
              />
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#EAEAEA] pt-3 text-[11px] text-[#6B7280]">
          <span>Week 01</span>
          <span>Live projection synced</span>
          <span>Week 08</span>
        </div>
      </div>
    );
  }

  if (variant === 'system') {
    return (
      <div className="w-full rounded-2xl border border-[#EAEAEA] bg-white p-5 sm:p-6 shadow-[0_14px_36px_-18px_rgba(17,17,17,0.12)]">
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm font-semibold text-[#111111]">Design Tokens &amp; Primitives</p>
          <span className="text-[11px] text-[#9CA3AF]">v2.4</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-xl p-3 border border-[#EAEAEA]" style={{ backgroundColor: project.theme.primary }}>
            <p className="text-[10px] font-semibold text-[#111111]/80 mt-6">Primary</p>
          </div>
          <div className="rounded-xl p-3 border border-[#EAEAEA]" style={{ backgroundColor: project.theme.secondary }}>
            <p className="text-[10px] font-semibold text-[#111111]/80 mt-6">Soft</p>
          </div>
          <div className="rounded-xl p-3 border border-[#EAEAEA] bg-[#111111]">
            <p className="text-[10px] font-semibold text-white/90 mt-6">Ink</p>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <span
            className="rounded-full px-3 py-1 text-[11px] font-medium"
            style={{ backgroundColor: softBg, color: project.theme.ink, border: `1px solid ${borderCol}` }}
          >
            Verified
          </span>
          <span className="rounded-full border border-[#EAEAEA] bg-[#F9FAFB] px-3 py-1 text-[11px] font-medium text-[#111111]">
            Pending Review
          </span>
          <span className="rounded-full bg-[#111111] px-3 py-1 text-[11px] font-medium text-white">
            Export PDF
          </span>
        </div>
      </div>
    );
  }

  // Default: rich dashboard / editorial app UI mockup ('card' or 'overview')
  const isOverview = variant === 'overview';

  if (project.mockupKey === 'lumina') {
    const activeKpi = isCard ? cycle % 2 : -1;
    const cashflowHeights = [42, 48, 56, 52, 68, 76, 72, 86, 94];

    return (
      <div
        className={`w-full rounded-2xl border border-[#EAEAEA] bg-white overflow-hidden shadow-[0_18px_40px_-20px_rgba(17,17,17,0.14)] ${
          isOverview ? 'p-5 sm:p-8' : 'p-4 sm:p-5'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#0EA5E9]/15 text-[#0284C7]">
              <Wallet className="h-3.5 w-3.5" />
            </span>
            <span className="text-xs font-semibold text-[#111111]">Lumina OS</span>
            {isCard && (
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [0.35, 1, 0.35], scale: [0.9, 1.15, 0.9] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="h-1.5 w-1.5 rounded-full bg-[#0EA5E9]"
              />
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="rounded-full bg-[#F9FAFB] border border-[#EAEAEA] px-2.5 py-0.5 text-[10px] font-medium text-[#6B7280]">
              USD · EUR · DKK
            </span>
          </div>
        </div>

        <div className={`grid gap-3 ${isOverview ? 'md:grid-cols-3' : 'grid-cols-2'}`}>
          <motion.div
            animate={
              isCard
                ? {
                    borderColor: activeKpi === 0 ? 'rgba(14,165,233,0.45)' : '#EAEAEA',
                    backgroundColor: activeKpi === 0 ? 'rgba(240,249,255,0.7)' : '#F9FAFB',
                    y: activeKpi === 0 ? -2 : 0,
                  }
                : undefined
            }
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-xl border border-[#EAEAEA] bg-[#F9FAFB] p-3.5"
          >
            <p className="text-[10px] font-medium uppercase tracking-wider text-[#9CA3AF]">
              Total Liquidity
            </p>
            <p className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight text-[#111111]">
              $4,284,910
            </p>
            <p className="mt-1 text-[10px] font-medium text-[#0284C7]">+12.4% vs last quarter</p>
          </motion.div>
          <motion.div
            animate={
              isCard
                ? {
                    borderColor: activeKpi === 1 ? 'rgba(14,165,233,0.45)' : '#EAEAEA',
                    backgroundColor: activeKpi === 1 ? 'rgba(240,249,255,0.7)' : '#F9FAFB',
                    y: activeKpi === 1 ? -2 : 0,
                  }
                : undefined
            }
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-xl border border-[#EAEAEA] bg-[#F9FAFB] p-3.5"
          >
            <p className="text-[10px] font-medium uppercase tracking-wider text-[#9CA3AF]">
              Net Runway
            </p>
            <p className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight text-[#111111]">
              28.4 mo
            </p>
            <p className="mt-1 text-[10px] text-[#6B7280]">Conservative plan</p>
          </motion.div>
          {isOverview && (
            <div
              className="rounded-xl p-3.5 border"
              style={{ backgroundColor: softBg, borderColor: borderCol }}
            >
              <p className="text-[10px] font-medium uppercase tracking-wider text-[#0369A1]">
                FX Hedged
              </p>
              <p className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight text-[#111111]">
                92.0%
              </p>
              <p className="mt-1 text-[10px] text-[#0369A1]">Auto-balanced daily</p>
            </div>
          )}
        </div>

        <div className="mt-3.5 rounded-xl border border-[#EAEAEA] bg-white p-3.5">
          <div className="flex items-center justify-between text-[10px] text-[#6B7280] mb-3">
            <span className="font-medium text-[#111111]">Cashflow Forecast</span>
            <span>6-Month Horizon</span>
          </div>
          <div className="flex h-20 sm:h-24 items-end gap-2">
            {cashflowHeights.map((h, idx) => (
              <motion.div
                key={idx}
                animate={
                  isCard
                    ? {
                        height: [
                          `${h}%`,
                          `${Math.min(100, h + (idx % 2 === 0 ? 14 : -12))}%`,
                          `${h}%`,
                        ],
                      }
                    : undefined
                }
                transition={
                  isCard
                    ? {
                        duration: 3.4,
                        repeat: Infinity,
                        delay: idx * 0.16,
                        ease: 'easeInOut',
                      }
                    : undefined
                }
                className="flex-1 rounded-t-md"
                style={{
                  height: `${h}%`,
                  background:
                    idx > 6
                      ? 'linear-gradient(180deg, #0EA5E9, #7DD3FC)'
                      : 'linear-gradient(180deg, #BAE6FD, #E0F2FE)',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (project.mockupKey === 'solstice') {
    const activeSlide = isCard
      ? SOLSTICE_SLIDES[cycle % SOLSTICE_SLIDES.length]
      : SOLSTICE_SLIDES[0];

    return (
      <div
        className={`w-full rounded-2xl border border-[#EAEAEA] bg-white overflow-hidden shadow-[0_18px_40px_-20px_rgba(17,17,17,0.14)] ${
          isOverview ? 'p-6 sm:p-10' : 'p-5'
        }`}
      >
        <div
          className="relative overflow-hidden rounded-2xl border border-[#DDD6FE]/70 p-5 sm:p-7"
          style={{
            background:
              'radial-gradient(ellipse 80% 70% at 75% 20%, rgba(167,139,250,0.28), rgba(221,214,254,0.12) 55%, #FFFFFF 95%)',
          }}
        >
          <div className="flex items-center justify-between text-[11px] text-[#6B7280]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#5B21B6]">
              <Sparkles className="h-3.5 w-3.5" />
              {activeSlide.eyebrow}
            </span>
            <span>Private · Encrypted</span>
          </div>

          <div className="relative min-h-[118px] sm:min-h-[126px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.eyebrow}
                initial={isCard ? { opacity: 0, x: 18 } : false}
                animate={{ opacity: 1, x: 0 }}
                exit={isCard ? { opacity: 0, x: -18 } : undefined}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="mt-5 font-editorial text-2xl sm:text-3xl leading-tight text-[#111111]">
                  {activeSlide.prompt}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#6B7280] max-w-md">
                  {activeSlide.body}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {activeSlide.tags.map((tag, i) => (
                <span
                  key={tag}
                  className={
                    i === 0
                      ? 'rounded-full bg-white/90 border border-[#DDD6FE] px-2.5 py-1 text-[10px] font-medium text-[#5B21B6]'
                      : 'rounded-full bg-white/90 border border-[#EAEAEA] px-2.5 py-1 text-[10px] font-medium text-[#6B7280]'
                  }
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2.5">
              {isCard && (
                <div className="flex items-center gap-1" aria-hidden="true">
                  {SOLSTICE_SLIDES.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        i === cycle % SOLSTICE_SLIDES.length
                          ? 'w-4 bg-[#7C3AED]'
                          : 'w-1.5 bg-[#DDD6FE]'
                      }`}
                    />
                  ))}
                </div>
              )}
              <motion.span
                animate={isCard ? { scale: [1, 1.08, 1] } : undefined}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111111] text-white"
              >
                <Mic className="h-3.5 w-3.5" />
              </motion.span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.mockupKey === 'kinetix') {
    const activeStat = isCard ? cycle % 3 : -1;

    return (
      <div
        className={`w-full rounded-2xl border border-[#EAEAEA] bg-white overflow-hidden shadow-[0_18px_40px_-20px_rgba(17,17,17,0.14)] ${
          isOverview ? 'p-5 sm:p-8' : 'p-4 sm:p-5'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#F97316]/15 text-[#EA580C]">
              <Activity className="h-3.5 w-3.5" />
            </span>
            <span className="text-xs font-semibold text-[#111111]">Kinetix Telemetry</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] border border-[#FED7AA] px-2.5 py-0.5 text-[10px] font-semibold text-[#C2410C]">
            {isCard && (
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="h-1.5 w-1.5 rounded-full bg-[#EA580C]"
              />
            )}
            Peak Phase
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 mb-3.5">
          {[
            { label: 'Readiness', val: '92', sub: 'Optimal' },
            { label: 'HRV Avg', val: '74ms', sub: '+6ms' },
            { label: 'Load', val: '1.14', sub: 'Sweet spot' },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              animate={
                isCard
                  ? {
                      borderColor: activeStat === idx ? 'rgba(249,115,22,0.5)' : '#EAEAEA',
                      backgroundColor: activeStat === idx ? 'rgba(255,247,237,0.85)' : '#F9FAFB',
                      y: activeStat === idx ? -2 : 0,
                    }
                  : undefined
              }
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-xl border border-[#EAEAEA] bg-[#F9FAFB] p-3"
            >
              <p className="text-[10px] text-[#9CA3AF]">{stat.label}</p>
              <p className="mt-1 text-lg font-bold text-[#111111]">{stat.val}</p>
              <p className="text-[10px] font-medium text-[#EA580C]">{stat.sub}</p>
            </motion.div>
          ))}
        </div>

        <div className="rounded-xl border border-[#EAEAEA] bg-[#F9FAFB] p-3.5">
          <div className="flex items-center justify-between text-[10px] mb-2">
            <span className="font-medium text-[#111111]">Zone Intensity Mix</span>
            <span className="text-[#6B7280]">54.2 km this week</span>
          </div>
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#EAEAEA]">
            <motion.div
              className="h-full bg-[#FED7AA]"
              animate={isCard ? { width: ['28%', '22%', '32%', '28%'] } : undefined}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ width: '28%' }}
            />
            <motion.div
              className="h-full bg-[#FDBA74]"
              animate={isCard ? { width: ['34%', '38%', '30%', '34%'] } : undefined}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ width: '34%' }}
            />
            <motion.div
              className="h-full bg-[#FB923C]"
              animate={isCard ? { width: ['24%', '24%', '22%', '24%'] } : undefined}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ width: '24%' }}
            />
            <motion.div
              className="h-full bg-[#EA580C]"
              animate={isCard ? { width: ['14%', '16%', '16%', '14%'] } : undefined}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ width: '14%' }}
            />
          </div>
        </div>
      </div>
    );
  }

  // Verdant mockup
  const activeRow = isCard ? cycle % 3 : -1;

  return (
    <div
      className={`w-full rounded-2xl border border-[#EAEAEA] bg-white overflow-hidden shadow-[0_18px_40px_-20px_rgba(17,17,17,0.14)] ${
        isOverview ? 'p-5 sm:p-8' : 'p-4 sm:p-5'
      }`}
    >
      <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#10B981]/15 text-[#059669]">
            <Leaf className="h-3.5 w-3.5" />
          </span>
          <span className="text-xs font-semibold text-[#111111]">Verdant Ledger</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] px-2.5 py-0.5 text-[10px] font-semibold text-[#047857]">
          {isCard && (
            <motion.span
              aria-hidden="true"
              animate={{ opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="h-1.5 w-1.5 rounded-full bg-[#10B981]"
            />
          )}
          Audit Ready <ArrowUpRight className="h-2.5 w-2.5" />
        </span>
      </div>

      <div className="space-y-2.5">
        {[
          { scope: 'Scope 1 · Direct Fleet', value: '1,240 t', pct: 32 },
          { scope: 'Scope 2 · Electricity', value: '2,890 t', pct: 58 },
          { scope: 'Scope 3 · Supply Chain', value: '8,410 t', pct: 84 },
        ].map((row, idx) => (
          <motion.div
            key={row.scope}
            animate={
              isCard
                ? {
                    borderColor: activeRow === idx ? 'rgba(16,185,129,0.45)' : '#EAEAEA',
                    backgroundColor: activeRow === idx ? 'rgba(236,253,245,0.75)' : '#F9FAFB',
                  }
                : undefined
            }
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-xl border border-[#EAEAEA] bg-[#F9FAFB] p-3"
          >
            <div className="flex items-center justify-between text-[11px] mb-2">
              <span className="font-medium text-[#111111]">{row.scope}</span>
              <span className="font-semibold text-[#047857]">{row.value}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#EAEAEA]">
              <motion.div
                className="h-full rounded-full"
                initial={isCard ? { width: '10%' } : false}
                animate={
                  isCard
                    ? {
                        width: [`${Math.max(18, row.pct - 18)}%`, `${row.pct}%`, `${Math.max(18, row.pct - 18)}%`],
                      }
                    : { width: `${row.pct}%` }
                }
                transition={
                  isCard
                    ? {
                        duration: 4.6,
                        repeat: Infinity,
                        delay: idx * 0.45,
                        ease: 'easeInOut',
                      }
                    : undefined
                }
                style={{
                  width: `${row.pct}%`,
                  background: 'linear-gradient(90deg, #34D399, #10B981)',
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
