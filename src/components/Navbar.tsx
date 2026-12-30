import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { OWNER, PROJECTS } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'About', hash: '#about', index: '01' },
  { label: 'Process', hash: '#process', index: '02' },
  { label: 'Projects', hash: '#projects', index: '03' },
  { label: 'Testimonials', hash: '#testimonials', index: '04' },
  { label: 'Contact', hash: '#contact', index: '05' },
];

interface NavbarProps {
  hideBrand?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ hideBrand = false }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('theme') === 'dark';
  });
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (hash: string) => {
    setMenuOpen(false);
    const targetHash = hash === '#experience' ? '#about' : hash;

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        if (targetHash === '#top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.querySelector(targetHash)?.scrollIntoView({ behavior: 'smooth' });
        }
      }, 120);
      return;
    }

    if (targetHash === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.querySelector(targetHash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? isDark
              ? 'bg-[#0B0B0C]/82 backdrop-blur-xl border-b border-white/10 py-3.5 shadow-[0_8px_30px_-16px_rgba(0,0,0,0.7)]'
              : 'bg-white/82 backdrop-blur-xl border-b border-[#EAEAEA]/85 py-3.5 shadow-[0_8px_24px_-16px_rgba(17,17,17,0.08)]'
            : 'bg-transparent py-5 md:py-6'
        }`}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: Lime dot accent + Wordmark */}
          <Link
            id="navbar-brand"
            to="/"
            className={`flex items-center gap-2.5 transition-opacity ${
              hideBrand ? 'opacity-0 pointer-events-none' : 'opacity-100 hover:opacity-75'
            } ${
              isDark ? 'text-[#F3F4F6]' : 'text-[#111111]'
            }`}
            aria-label="Home"
          >
            <span className="h-2.5 w-2.5 rotate-45 rounded-[3px] bg-[#B4F835] shadow-[0_0_12px_rgba(180,248,53,0.75)]" />
            <span className="font-editorial text-[2rem] md:text-[2.1rem] leading-none">
              {OWNER.wordmark}
            </span>
          </Link>

          {/* Right: Inline links + Theme toggle + CTA button (desktop) */}
          <div className="flex items-center gap-2 sm:gap-3 lg:gap-6">
            <nav
              className="hidden lg:flex items-center gap-7"
              aria-label="Primary navigation"
            >
              {NAV_LINKS.map((item) => (
                <button
                  key={item.hash}
                  type="button"
                  onClick={() => handleNavClick(item.hash)}
                  className={`text-sm font-medium transition-colors cursor-pointer ${
                    isDark
                      ? 'text-[#A1A1AA] hover:text-white'
                      : 'text-[#6B7280] hover:text-[#111111]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              {/* Theme Toggle Circle */}
              <button
                type="button"
                onClick={() => setIsDark((prev) => !prev)}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                title={isDark ? 'Light mode' : 'Dark mode'}
                className={`flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-sm transition-all duration-300 cursor-pointer ${
                  isDark
                    ? 'border-white/15 bg-[#18181B]/90 text-[#B4F835] hover:border-[#B4F835]/60'
                    : 'border-[#EAEAEA] bg-white/90 text-[#111111] shadow-[0_4px_16px_-6px_rgba(0,0,0,0.08)] hover:border-[#111111]'
                }`}
              >
                {isDark ? (
                  <Sun className="h-[17px] w-[17px] text-[#B4F835]" />
                ) : (
                  <Moon className="h-[17px] w-[17px]" />
                )}
              </button>

              {/* Solid CTA Pill Button */}
              <a
                href={OWNER.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary hidden sm:inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:scale-[1.03] cursor-pointer"
              >
                Let&apos;s talk
              </a>

              {/* Mobile Menu Trigger */}
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open navigation menu"
                className={`flex lg:hidden h-10 w-10 items-center justify-center rounded-full border backdrop-blur-sm transition-all duration-300 cursor-pointer ${
                  isDark
                    ? 'border-white/15 bg-[#18181B]/90 text-[#F3F4F6] hover:border-white/40'
                    : 'border-[#EAEAEA] bg-white/90 text-[#111111] shadow-[0_4px_16px_-6px_rgba(0,0,0,0.08)] hover:border-[#111111]'
                }`}
              >
                <Menu className="h-[17px] w-[17px]" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/25 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-[460px] flex-col justify-between bg-white px-7 py-6 sm:px-10 sm:py-8 shadow-2xl border-l border-[#EAEAEA] overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-5">
                  <span className="font-editorial text-3xl text-[#111111]">
                    {OWNER.wordmark}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EAEAEA] bg-[#F9FAFB] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white cursor-pointer"
                  >
                    <X className="h-[18px] w-[18px]" />
                  </button>
                </div>

                <nav className="mt-8 space-y-2" aria-label="Mobile navigation">
                  <p className="font-editorial text-lg text-[#6B7280] mb-4">
                    / Navigation
                  </p>
                  {NAV_LINKS.map((item) => (
                    <button
                      key={item.hash}
                      type="button"
                      onClick={() => handleNavClick(item.hash)}
                      className="group flex w-full items-baseline justify-between rounded-2xl px-3 py-3 text-left transition-colors hover:bg-[#F9FAFB] cursor-pointer"
                    >
                      <span className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111] group-hover:translate-x-1 transition-transform">
                        {item.label}
                      </span>
                      <span className="font-editorial text-xl text-[#9CA3AF]">
                        {item.index}
                      </span>
                    </button>
                  ))}
                </nav>

                <div className="mt-8 pt-6 border-t border-[#EAEAEA]">
                  <p className="font-editorial text-lg text-[#6B7280] mb-3">
                    / Case Studies
                  </p>
                  <div className="grid grid-cols-1 gap-1.5">
                    {PROJECTS.map((project) => (
                      <Link
                        key={project.slug}
                        to={`/projects/${project.slug}`}
                        className="group flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-[#111111] transition-colors hover:bg-[#F9FAFB]"
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: project.theme.accentHex }}
                          />
                          {project.title}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#9CA3AF] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#111111]" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#EAEAEA] flex flex-col gap-4">
                <p className="text-sm text-[#6B7280]">{OWNER.email}</p>
                <a
                  href={OWNER.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-sm font-medium text-white transition-transform hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                >
                  Let&apos;s talk
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
