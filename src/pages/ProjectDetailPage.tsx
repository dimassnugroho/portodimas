import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { SectionKicker } from '../components/SectionKicker';
import { ProjectMockup } from '../components/ProjectMockup';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : PROJECTS[0];
  const nextProject = PROJECTS[(projectIndex >= 0 ? projectIndex + 1 : 1) % PROJECTS.length];

  // Dynamically shift global aura CSS variables to match the active project theme
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--aura-primary', project.theme.primary);
    root.style.setProperty('--aura-secondary', project.theme.secondary);
    root.style.setProperty('--aura-tint', project.theme.tint);
    root.style.setProperty('--aura-border', project.theme.border);
    root.style.setProperty('--aura-ink', project.theme.ink);
    root.style.setProperty('--aura-badge-bg', project.theme.badgeBg);
    window.scrollTo({ top: 0, behavior: 'auto' });

    return () => {
      root.style.setProperty('--aura-primary', '#B4F835');
      root.style.setProperty('--aura-secondary', '#D9FF7A');
      root.style.setProperty('--aura-tint', 'rgba(180, 248, 53, 0.28)');
      root.style.setProperty('--aura-border', 'rgba(180, 248, 53, 0.55)');
      root.style.setProperty('--aura-ink', '#3F6212');
      root.style.setProperty('--aura-badge-bg', 'rgba(180, 248, 53, 0.16)');
    };
  }, [project]);

  return (
    <main className="relative bg-white overflow-x-clip">
      {/* 1. PROJECT HERO */}
      <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-44 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full aura-radial opacity-80"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              className="pill-glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              {project.categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-full px-3 py-1 text-xs font-medium"
                  style={{
                    backgroundColor: project.theme.badgeBg,
                    color: project.theme.ink,
                    border: `1px solid ${project.theme.border}`,
                  }}
                >
                  {cat}
                </span>
              ))}
              <span className="rounded-full border border-[#EAEAEA] bg-white px-3 py-1 text-xs font-medium text-[#6B7280]">
                {project.year}
              </span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 text-center"
          >
            <p className="font-editorial text-2xl text-[#6B7280]">
              / {project.projectType ?? 'Case Study'} {project.index} · {project.theme.name}
            </p>
            <h1 className="mt-3 text-5xl sm:text-6xl md:text-7xl font-bold tracking-[-0.04em] text-[#111111]">
              {project.title}{' '}
              <span className="font-editorial font-normal">
                {project.subtitleItalic}
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#4B5563]">
              {project.summary}
            </p>
          </motion.div>

          {/* Hero Showcase Frame */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12 }}
            className="mt-12 sm:mt-16 rounded-3xl border bg-[#F9FAFB] p-5 sm:p-10 card-ambient"
            style={{ borderColor: project.theme.border }}
          >
            <ProjectMockup project={project} variant="overview" />
          </motion.div>

          {/* Metadata Row */}
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 border-y border-[#EAEAEA] py-6">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#9CA3AF]">Role</p>
              <p className="mt-1 text-sm font-semibold text-[#111111]">{project.role}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-[#9CA3AF]">Timeline</p>
              <p className="mt-1 text-sm font-semibold text-[#111111]">{project.timeline}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-[#9CA3AF]">Client</p>
              <p className="mt-1 text-sm font-semibold text-[#111111]">{project.client}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-[#9CA3AF]">Tech / Tools</p>
              <p className="mt-1 text-sm font-semibold text-[#111111]">
                {project.tools.join(', ')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE STORY / OVERVIEW */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionKicker>/ The Story</SectionKicker>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111111]">
                Context, challenge &amp;{' '}
                <span className="font-editorial font-normal">approach</span>
              </h2>
            </div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-8 space-y-8 text-base sm:text-[17px] leading-relaxed text-[#4B5563]"
            >
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#9CA3AF] mb-2">
                  01 · The Challenge
                </h3>
                <p>{project.challenge}</p>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#9CA3AF] mb-2">
                  02 · The Approach
                </h3>
                <p>{project.approach}</p>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#9CA3AF] mb-2">
                  03 · Collaboration Context
                </h3>
                <p>{project.context}</p>
              </div>

              <div
                className="rounded-3xl border bg-[#F9FAFB] p-6 sm:p-8"
                style={{ borderColor: project.theme.border }}
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-[#9CA3AF] mb-4">
                  Key Design Decisions
                </p>
                <ul className="space-y-3">
                  {project.decisions.map((decision) => (
                    <li
                      key={decision}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-[#111111]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: project.theme.accentHex }}
                      />
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. PROCESS & VISUAL SHOWCASE */}
      <section className="py-16 sm:py-24 bg-[#F9FAFB]/60 border-y border-[#EAEAEA]/80">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12">
            <SectionKicker>/ Visual Showcase</SectionKicker>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111111]">
              Crafted across every{' '}
              <span className="font-editorial font-normal">touchpoint</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {project.highlights.map((item) => (
              <motion.figure
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className={`rounded-3xl border bg-white p-5 sm:p-8 card-ambient ${
                  item.layout === 'full' ? 'md:col-span-2' : ''
                }`}
                style={{ borderColor: project.theme.border }}
              >
                <div
                  className="rounded-2xl p-4 sm:p-7"
                  style={{
                    background: `radial-gradient(ellipse 80% 70% at 50% 0%, ${project.theme.badgeBg}, #F9FAFB 75%)`,
                  }}
                >
                  <ProjectMockup project={project} variant={item.variant} />
                </div>
                <figcaption className="mt-5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                  <h3 className="text-lg font-bold text-[#111111]">{item.title}</h3>
                  <p className="text-sm text-[#6B7280] max-w-md sm:text-right">
                    {item.caption}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4. RESULTS / IMPACT */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <SectionKicker align="center">/ Impact &amp; Results</SectionKicker>
          <h2 className="mt-3 text-center text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[#111111]">
            Measured{' '}
            <span className="font-editorial font-normal">outcomes</span>
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {project.metrics.map((metric) => (
              <motion.div
                key={metric.label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                className="rounded-3xl border border-[#EAEAEA] bg-white p-8 card-ambient"
              >
                <p
                  className="text-4xl sm:text-5xl font-bold tracking-tight"
                  style={{ color: project.theme.ink }}
                >
                  {metric.value}
                </p>
                <p className="mt-4 text-base font-semibold text-[#111111]">
                  {metric.label}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6B7280]">
                  {metric.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. NEXT PROJECT CTA (tinted with next project's gradient color preview) */}
      <section className="relative py-24 sm:py-32 overflow-hidden border-t border-[#EAEAEA]/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-[380px] -translate-y-1/2 blur-[54px] opacity-70"
          style={{
            background: `radial-gradient(ellipse 68% 82% at 50% 50%, ${nextProject.theme.primary} 0%, ${nextProject.theme.secondary} 38%, rgba(255,255,255,0) 76%)`,
          }}
        />

        <div className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8">
          <SectionKicker align="center">
            / Next Project · {nextProject.theme.name}
          </SectionKicker>
          <h2 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] text-[#111111]">
            {nextProject.title}{' '}
            <span className="font-editorial font-normal">
              {nextProject.subtitleItalic}
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm sm:text-base text-[#4B5563]">
            {nextProject.tagline}
          </p>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="btn-primary group mt-8 inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium shadow-[0_14px_30px_-10px_rgba(17,17,17,0.45)] transition-all duration-300 hover:scale-[1.03]"
          >
            Read Case Study
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </main>
  );
};
