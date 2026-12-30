import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Quote,
} from 'lucide-react';
import {
  EXPERIENCES,
  OWNER,
  PROJECTS,
  TESTIMONIALS,
} from '../data/portfolio';
import { SectionKicker } from '../components/SectionKicker';
import { ProjectMockup } from '../components/ProjectMockup';
import { HeroPortraitDeck } from '../components/HeroPortraitDeck';
import { WorkflowShowcase } from '../components/WorkflowShowcase';
import { AboutLanyardCard } from '../components/AboutLanyardCard';
import { RecentWorkWall } from '../components/RecentWorkWall';
import { AwardeeSection } from '../components/AwardeeSection';
import { ProjectMotionCard } from '../components/ProjectMotionCard';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export const HomePage: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [statementIndex, setStatementIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStatementIndex((prev) => prev + 1);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <main id="top" className="relative bg-white overflow-x-clip">
      {/* 1. HERO SECTION — locked to exact 100% browser viewport across devices & zoom */}
      <section className="relative flex w-full h-[100dvh] min-h-[100dvh] max-h-[100dvh] flex-col justify-between pt-[clamp(5.75rem,12dvh,8.5rem)] pb-0 overflow-hidden">
        {/* Soft centered neon lime-green radial aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[56%] -z-0 h-[min(420px,62dvh)] w-[min(420px,80vw)] sm:h-[min(540px,70dvh)] sm:w-[min(680px,75vw)] -translate-x-1/2 -translate-y-1/2 rounded-full aura-radial opacity-85"
        />

        <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-[1320px] flex-1 flex-col justify-between px-5 sm:px-8 lg:px-12">
          <div className="shrink-0">
            {/* Massive 2-line Headline scaling fluidly with BOTH width and viewport height */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20 mt-[clamp(0.4rem,2dvh,1.75rem)] text-center text-[clamp(1.85rem,min(4.8vw,6.8dvh),4.35rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[#111111]"
            >
              Hi, I&apos;m {OWNER.firstName}
              <span className="relative mt-1 flex min-h-[1.12em] items-center justify-center overflow-hidden font-editorial text-[clamp(1.75rem,min(4.8vw,7dvh),4.6rem)] font-normal leading-[1.02] text-[#111111]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={OWNER.rotatingStatements[statementIndex % OWNER.rotatingStatements.length]}
                    initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -16, filter: 'blur(4px)' }}
                    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    className="block whitespace-normal px-2"
                  >
                    {OWNER.rotatingStatements[statementIndex % OWNER.rotatingStatements.length]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.h1>
          </div>

          {/* Asymmetric Hero Stage pinned to fill remaining viewport height */}
          <div className="relative z-10 mt-auto grid min-h-0 flex-1 grid-cols-1 grid-rows-[1fr_auto_auto] lg:grid-rows-1 items-end gap-2 sm:gap-4 lg:grid-cols-12 lg:gap-4">
            {/* Left Side */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-col items-center text-center lg:col-span-4 lg:items-start lg:text-left pb-2 lg:pb-[clamp(1.5rem,5dvh,3.5rem)] order-2 lg:order-1 shrink-0"
            >
              <div className="pill-glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium text-[#111111]">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-lime-500" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lime-500" />
                </span>
                {OWNER.availability}
              </div>
            </motion.div>

            {/* Centered Monochrome Portrait anchored to bottom edge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-full min-h-0 w-full items-end justify-center lg:col-span-4 order-1 lg:order-2"
            >
              <HeroPortraitDeck activeIndex={statementIndex} />
            </motion.div>

            {/* Right Side */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.26 }}
              className="flex flex-col items-center text-center lg:col-span-4 lg:items-end lg:text-right pb-[clamp(1.25rem,3.5dvh,3.5rem)] order-3 shrink-0"
            >
              <p className="max-w-[290px] text-xs sm:text-sm lg:text-[15px] leading-relaxed text-[#4B5563]">
                {OWNER.heroBio}
              </p>

              <div className="mt-3 sm:mt-4 lg:mt-5 flex flex-wrap items-center justify-center lg:justify-end gap-2.5">
                <a
                  href={OWNER.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary group inline-flex items-center gap-2 rounded-full px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-medium shadow-[0_12px_28px_-10px_rgba(17,17,17,0.45)] transition-all duration-300 hover:scale-[1.03] cursor-pointer"
                >
                  Get In Touch
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>

                <a
                  href={OWNER.portfolioDrive}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-medium text-[#111111] transition-all duration-300 hover:border-[#111111] hover:scale-[1.02]"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT SECTION */}
      <section id="about" className="relative py-20 sm:py-24 lg:py-28 overflow-x-clip">
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          {/* Editorial Intro Statement with Faded Highlight Text */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="mx-auto mb-20 sm:mb-28 max-w-4xl text-center"
          >
            <p className="text-2xl sm:text-3xl md:text-[2.5rem] font-medium leading-[1.28] tracking-[-0.03em] text-[#111111]">
              I bridge{' '}
              <span className="text-[#9CA3AF]">product strategy, design &amp; engineering</span>{' '}
              to turn ambitious ideas into shipped products{' '}
              <span className="font-editorial text-[1.16em] font-normal text-[#111111]">
                people love to use.
              </span>
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            {/* Left: Interactive Lanyard ID Card with soft lime aura behind it */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="relative lg:col-span-5"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[420px] w-[420px] sm:h-[480px] sm:w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full aura-radial opacity-55"
              />
              <div className="relative z-10">
                <AboutLanyardCard />
              </div>
            </motion.div>

            {/* Right: Kicker, mixed-tone headline, bio, minimal timeline */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-7 lg:pt-4"
            >
              <SectionKicker>/ Who Am I</SectionKicker>
              <h2 className="mt-4 text-4xl sm:text-5xl md:text-[3.4rem] font-bold leading-[1.06] tracking-[-0.035em] text-[#111111]">
                Bridging Product,{' '}
                <span className="text-[#9CA3AF]">Design &amp; Code</span>
              </h2>
              <p className="mt-6 max-w-2xl text-base sm:text-[17px] leading-relaxed text-[#6B7280]">
                {OWNER.aboutBio}
              </p>

              {/* Experience Timeline */}
              <div className="mt-12 divide-y divide-[#EAEAEA] border-t border-b border-[#EAEAEA]">
                {EXPERIENCES.map((exp) => (
                  <div
                    key={exp.company}
                    className="group grid grid-cols-1 gap-1.5 py-5 sm:grid-cols-12 sm:items-center transition-colors hover:bg-[#F9FAFB]/70 px-2 -mx-2 rounded-xl"
                  >
                    <p className="sm:col-span-5 text-sm sm:text-[15px] font-semibold text-[#111111]">
                      {exp.role}
                    </p>
                    <p className="sm:col-span-4 text-sm text-[#6B7280]">
                      {exp.company}
                    </p>
                    <p className="sm:col-span-3 sm:text-right font-editorial text-xl text-[#6B7280] group-hover:text-[#111111] transition-colors">
                      {exp.period}
                    </p>
                  </div>
                ))}
              </div>

              {/* Impact stats */}
              <div className="mt-10 flex items-stretch gap-8 sm:gap-12">
                {[
                  { value: '10', label: 'Total completed projects' },
                  { value: '5', label: 'Total happy clients' },
                ].map((stat, i) => (
                  <div
                    key={stat.label}
                    className={`${i > 0 ? 'border-l border-[#EAEAEA] pl-8 sm:pl-12' : ''}`}
                  >
                    <div className="flex items-start gap-1">
                      <span className="mt-2 text-lg font-medium text-[#65A30D]">+</span>
                      <span className="text-5xl sm:text-6xl font-semibold leading-none tracking-[-0.04em] text-[#111111]">
                        {stat.value}
                      </span>
                    </div>
                    <p className="mt-3 max-w-[9rem] text-[11px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS (process + toolkit merged) */}
      <section id="process" className="relative py-20 sm:py-24 lg:py-28 overflow-x-clip">
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="mb-12 text-center sm:mb-16"
          >
            <SectionKicker align="center">/ Our Process</SectionKicker>
            <h2 className="mt-3 text-4xl sm:text-5xl md:text-[3.5rem] font-bold tracking-[-0.035em] text-[#111111]">
              Here&apos;s how it{' '}
              <span className="font-editorial font-normal">works</span>
            </h2>
          </motion.div>

          <WorkflowShowcase />
        </div>
      </section>

      {/* 5. PROJECTS SECTION (Selected Works) */}
      <section id="projects" className="relative py-20 sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-16 h-[320px] w-[600px] -translate-x-1/2 rounded-full aura-radial opacity-55"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="text-center"
          >
            <SectionKicker align="center">/ Best Projects</SectionKicker>
            <h2 className="mt-3 text-4xl sm:text-5xl md:text-[3.75rem] font-bold tracking-[-0.035em] text-[#111111]">
              Selected{' '}
              <span className="font-editorial font-normal">Works</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-[#6B7280]">
              Each case study shifts into its own atmospheric color system—click any
              card to explore the full design story.
            </p>
          </motion.div>

          <div className="mt-14 sm:mt-16 grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
            {PROJECTS.map((project, idx) => {
              const cardClassName =
                'group relative flex h-[320px] sm:h-[350px] flex-col justify-between overflow-hidden rounded-3xl border border-[#EAEAEA] bg-[#F4F5F6] card-ambient card-ambient-hover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5';
              const cardContent = (
                <>
                  {/* Full-bleed motion graphic / mockup canvas */}
                  {project.slug === 'marketing-bsd-city' ||
                  project.slug === 'marketing-bintaro-jaya' ? (
                    <div className="absolute inset-0 h-full w-full will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
                      <ProjectMotionCard slug={project.slug} />
                    </div>
                  ) : project.coverImage ? (
                    <div className="absolute inset-0 will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:scale-[1.04]">
                      <img
                        src={project.coverImage}
                        alt={`${project.title} mockup preview`}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                  ) : (
                    <div
                      className="absolute inset-0 flex items-center justify-center p-6 sm:p-8 pb-20 sm:pb-24 will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-6 group-hover:scale-[1.02]"
                      style={{
                        backgroundImage: `radial-gradient(ellipse 85% 75% at 50% 0%, ${project.theme.badgeBg}, transparent 75%)`,
                      }}
                    >
                      <div className="w-full">
                        <ProjectMockup project={project} variant="card" />
                      </div>
                    </div>
                  )}

                  {/* Subtle bottom gradient scrim so default title stays crisp */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#111111]/65 via-[#111111]/25 to-transparent transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-0"
                  />

                  {/* DEFAULT BOTTOM BAR (fades out softly on hover) */}
                  <div className="relative z-10 mt-auto flex items-end justify-between gap-4 p-6 sm:p-7 will-change-transform transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-2 group-hover:opacity-0">
                    <h3 className="flex items-baseline gap-2.5 text-2xl sm:text-[1.7rem] font-bold tracking-[-0.025em] text-white drop-shadow-sm">
                      {project.title}
                      <span className="font-editorial text-xl font-normal text-white/75">
                        {project.index}
                      </span>
                    </h3>

                    <span
                      aria-hidden="true"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  {/* HOVER DETAIL SHEET (silky lift + subtle scale + staggered inner reveal) */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 translate-y-10 scale-[0.98] opacity-0 will-change-transform rounded-t-[1.75rem] border-t border-white/15 bg-[#1A1A1A]/92 p-6 sm:p-7 text-white backdrop-blur-xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:pointer-events-auto group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100">
                    {/* Top pills: Category + Year */}
                    <div className="flex flex-wrap items-center gap-2 translate-y-2 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 group-hover:delay-75 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                      {project.categories.map((cat) => (
                        <span
                          key={cat}
                          className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-white/85"
                        >
                          {cat}
                        </span>
                      ))}
                      <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-[11px] font-medium tracking-[0.04em] text-white/80">
                        {project.year}
                      </span>
                    </div>

                    {/* Title & concise summary */}
                    <div className="translate-y-3 opacity-0 transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 group-hover:delay-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                      <h3 className="mt-4 flex items-baseline gap-2.5 text-2xl sm:text-[1.7rem] font-bold tracking-[-0.025em] text-white">
                        {project.title}
                        <span className="font-editorial text-xl font-normal text-white/55">
                          {project.index}
                        </span>
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/75">
                        {project.summary}
                      </p>
                    </div>

                    {/* Divider + footer meta & white CTA pill */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 translate-y-3 opacity-0 transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 group-hover:delay-150 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                      <div className="flex items-center gap-2 text-xs sm:text-sm text-white/70">
                        <span>{project.role}</span>
                        <span aria-hidden="true" className="text-white/35">
                          ·
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-white/85">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-lime-400"
                          />
                          {project.projectType ?? 'Case Study'}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#111111] shadow-sm transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
                        View Project
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </>
              );

              return (
                <motion.div
                  key={project.slug}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: idx * 0.06 }}
                >
                  {project.externalUrl ? (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={cardClassName}
                    >
                      {cardContent}
                    </a>
                  ) : (
                    <Link to={`/projects/${project.slug}`} className={cardClassName}>
                      {cardContent}
                    </Link>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5b. A WALL OF RECENT WORK (rolling dual-row marquee) */}
      <RecentWorkWall />

      {/* 5c. AWARDEE SECTION (Awards & Certificates) */}
      <AwardeeSection />

      {/* 6. TESTIMONY SECTION */}
      <section
        id="testimonials"
        className="relative py-20 sm:py-24 lg:py-28 border-t border-[#EAEAEA]/80 overflow-x-clip"
      >
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <SectionKicker>/ Testimonials</SectionKicker>
            <h2 className="mt-3 text-4xl sm:text-5xl md:text-[3.4rem] font-bold tracking-[-0.035em] text-[#111111]">
              What people{' '}
              <span className="font-editorial font-normal">
                say about my work.
              </span>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0">
            {TESTIMONIALS.map((item, idx) => (
              <motion.blockquote
                key={item.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                className={`flex flex-col justify-between ${
                  idx === 0
                    ? 'lg:col-span-7 lg:pr-14'
                    : 'lg:col-span-5 lg:border-l lg:border-[#EAEAEA] lg:pl-14 pt-10 lg:pt-0 border-t border-[#EAEAEA] lg:border-t-0'
                }`}
              >
                <div>
                  <Quote className="h-10 w-10 text-[#EAEAEA] fill-[#F9FAFB]" />
                  <p
                    className={`mt-6 leading-[1.42] tracking-[-0.02em] text-[#111111] ${
                      idx === 0
                        ? 'text-2xl sm:text-3xl font-medium'
                        : 'text-xl sm:text-2xl font-normal text-[#374151]'
                    }`}
                  >
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-8 flex items-center gap-3.5">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="h-11 w-11 rounded-full object-cover grayscale"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#111111]">{item.name}</p>
                    <p className="text-xs text-[#6B7280]">{item.role}</p>
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT US SECTION (Soft horizontal lime-green aura banner) */}
      <section id="contact" className="relative py-20 sm:py-24 lg:py-28 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-[380px] -translate-y-1/2 aura-band"
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8"
        >
          <SectionKicker align="center">/ Let&apos;s Talk</SectionKicker>
          <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] text-[#111111]">
            Let&apos;s Make It{' '}
            <span className="font-editorial font-normal">Happen</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-sm sm:text-base leading-relaxed text-[#4B5563]">
            Have an internship opportunity, product challenge, or collaboration in mind?
            I&apos;m ready to contribute full-time right away.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={OWNER.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium shadow-[0_14px_30px_-10px_rgba(17,17,17,0.45)] transition-all duration-300 hover:scale-[1.03] cursor-pointer"
            >
              Get In Touch
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="pill-glass inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111] cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-4 w-4 text-lime-600" />
                  Email Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#6B7280]" />
                  {OWNER.email}
                </>
              )}
            </button>
          </div>
        </motion.div>
      </section>
    </main>
  );
};
