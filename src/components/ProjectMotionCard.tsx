import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2,
  Car,
  CheckCircle2,
  ChevronRight,
  Hospital,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  TrainFront,
} from 'lucide-react';

interface ProjectMotionCardProps {
  slug: 'marketing-bsd-city' | 'marketing-bintaro-jaya';
}

const BSD_CLUSTERS = {
  Residensial: [
    {
      name: 'Izzi 5',
      area: 'BSD Barat',
      lb: '55m²',
      lt: '55m²',
      price: '6 Juta',
      badge: 'Free DP',
      tint: 'from-slate-200 via-sky-50 to-white',
    },
    {
      name: 'Terrania',
      area: 'BSD Timur',
      lb: '72m²',
      lt: '84m²',
      price: '9 Juta',
      badge: 'Siap Huni',
      tint: 'from-emerald-100 via-teal-50 to-white',
    },
  ],
  Komersial: [
    {
      name: 'West Business Park',
      area: 'BSD Barat',
      lb: '120m²',
      lt: '90m²',
      price: '18 Juta',
      badge: 'Prime Spot',
      tint: 'from-zinc-200 via-neutral-100 to-white',
    },
    {
      name: 'North Point Ruko',
      area: 'BSD City',
      lb: '145m²',
      lt: '108m²',
      price: '22 Juta',
      badge: 'Corner Unit',
      tint: 'from-amber-100 via-stone-50 to-white',
    },
  ],
} as const;

const BSD_SIDEBAR = ['Semua', 'Izzi', 'Vireya', 'Terrania', 'Myza', 'Navapark'];

const BSD_ACCESS = [
  {
    num: '01',
    title: 'Gerbang Tol Langsung',
    icon: Car,
    desc: 'Akses cepat ke Tol Serpong–Balaraja dan JORR 2 menuju Jakarta.',
    tags: ['Tol Serbaraja', 'JORR 2'],
  },
  {
    num: '02',
    title: 'Kereta Komuter & Shuttle Bus',
    icon: TrainFront,
    desc: 'Terhubung langsung ke stasiun KRL dan jaringan BSD Link gratis.',
    tags: ['Cisauk Station', 'BSD Link'],
  },
  {
    num: '03',
    title: 'Pusat Layanan Medis',
    icon: Hospital,
    desc: 'Rumah sakit bertaraf internasional dalam hitungan menit.',
    tags: ['Eka Hospital', 'RS Medika'],
  },
  {
    num: '05',
    title: 'Hiburan dan Perbelanjaan',
    icon: ShoppingBag,
    desc: 'Kuliner tepi danau dan belanja keluarga di pusat gaya hidup BSD.',
    tags: ['AEON Mall', 'The Breeze', 'QBig'],
  },
] as const;

const BINTARO_LISTINGS = [
  {
    name: 'Belissa',
    area: 'Parigi Baru, Tangsel',
    lt: '128m²',
    lb: '92m²',
    price: '10 Juta',
    badge: 'Siap Huni · Free PPN',
    tint: 'from-sky-100 via-slate-50 to-white',
  },
  {
    name: 'Dharmawangsa',
    area: 'Pondok Aren, Tangsel',
    lt: '204m²',
    lb: '294m²',
    price: '35 Juta',
    badge: 'Premium Cluster',
    tint: 'from-amber-50 via-stone-100 to-white',
  },
  {
    name: 'Maika',
    area: 'Parigi Baru, Tangsel',
    lt: '105m²',
    lb: '139m²',
    price: '14 Juta',
    badge: 'Siap Huni · Free PPN',
    tint: 'from-blue-100 via-sky-50 to-white',
  },
  {
    name: 'Nordic',
    area: 'Pondok Aren, Tangsel',
    lt: '84m²',
    lb: '92m²',
    price: '9 Juta',
    badge: 'Best Deal',
    tint: 'from-cyan-100 via-slate-50 to-white',
  },
] as const;

const BsdMotionScene: React.FC = () => {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 2400);
    return () => clearInterval(id);
  }, []);

  // Alternate between Catalog view (ticks 0-1) and Access Accordion view (ticks 2-3)
  const scene = Math.floor(tick / 2) % 2;
  const tab: 'Residensial' | 'Komersial' = tick % 2 === 0 ? 'Residensial' : 'Komersial';
  const activeSidebar = tick % BSD_SIDEBAR.length;
  const activeAccordion = tick % BSD_ACCESS.length;
  const activeClusters = BSD_CLUSTERS[tab];

  return (
    <div className="relative h-full w-full overflow-hidden bg-white p-5 sm:p-6 pb-20 sm:pb-24">
      {/* Subtle architectural background tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-sky-100/70 blur-3xl"
      />

      {/* Scene switcher pills */}
      <div className="relative z-10 mb-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-[#F9FAFB] px-2.5 py-1 text-[10px] font-medium text-[#111111]">
          <motion.span
            aria-hidden="true"
            animate={{ opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-[#0284C7]"
          />
          BSD City Showcase
        </span>
        <div className="flex items-center gap-1" aria-hidden="true">
          {[0, 1].map((idx) => (
            <span
              key={idx}
              className={`h-1 rounded-full transition-all duration-300 ${
                scene === idx ? 'w-5 bg-[#111111]' : 'w-1.5 bg-[#D1D5DB]'
              }`}
            />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {scene === 0 ? (
          <motion.div
            key="bsd-catalog"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-[calc(100%-2rem)] flex-col"
          >
            <div className="text-center">
              <p className="font-editorial text-lg sm:text-xl leading-tight text-[#111111]">
                Temukan Hunian yang Sesuai
              </p>

              {/* Animated segmented toggle */}
              <div className="mx-auto mt-2.5 inline-flex rounded-full border border-[#EAEAEA] bg-[#F9FAFB] p-0.5">
                {(['Residensial', 'Komersial'] as const).map((item) => {
                  const isActive = tab === item;
                  return (
                    <div
                      key={item}
                      className={`relative rounded-full px-3 py-1 text-[10px] font-medium transition-colors ${
                        isActive ? 'text-white' : 'text-[#6B7280]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="bsd-tab-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#111111]"
                        />
                      )}
                      <span className="relative z-10">{item}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-3.5 grid flex-1 grid-cols-12 gap-3 min-h-0">
              {/* Mini sidebar */}
              <div className="hidden sm:flex col-span-3 flex-col gap-1 border-r border-[#EAEAEA] pr-2">
                {BSD_SIDEBAR.map((name, idx) => (
                  <div
                    key={name}
                    className={`relative rounded-lg px-2 py-1 text-[10px] transition-colors ${
                      idx === activeSidebar
                        ? 'font-semibold text-[#111111]'
                        : 'text-[#9CA3AF]'
                    }`}
                  >
                    {idx === activeSidebar && (
                      <motion.span
                        layoutId="bsd-sidebar-active"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-[#F3F4F6]"
                      />
                    )}
                    <span className="relative z-10">{name}</span>
                  </div>
                ))}
              </div>

              {/* Property cards */}
              <div className="col-span-12 sm:col-span-9 grid grid-cols-2 gap-2.5">
                <AnimatePresence mode="wait">
                  {activeClusters.map((unit, idx) => (
                    <motion.div
                      key={`${tab}-${unit.name}`}
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.98 }}
                      transition={{
                        duration: 0.35,
                        delay: idx * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex flex-col justify-between rounded-xl border border-[#EAEAEA] bg-white p-2.5 shadow-[0_10px_24px_-16px_rgba(17,17,17,0.18)]"
                    >
                      <div>
                        <div
                          className={`relative h-16 sm:h-20 w-full overflow-hidden rounded-lg bg-gradient-to-br ${unit.tint}`}
                        >
                          <Building2 className="absolute bottom-2 right-2 h-8 w-8 text-[#111111]/12" />
                          <span className="absolute left-2 top-2 rounded-full bg-white/95 px-2 py-0.5 text-[9px] font-semibold text-[#111111] shadow-sm">
                            {unit.badge}
                          </span>
                        </div>
                        <p className="mt-2 truncate text-xs font-bold text-[#111111]">
                          {unit.name}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1 text-[9px] text-[#6B7280]">
                          <MapPin className="h-2.5 w-2.5 shrink-0" />
                          {unit.area}
                        </p>
                        <div className="mt-1.5 flex items-center gap-1.5 text-[9px] text-[#4B5563]">
                          <span className="rounded bg-[#F3F4F6] px-1.5 py-0.5">
                            LB {unit.lb}
                          </span>
                          <span className="rounded bg-[#F3F4F6] px-1.5 py-0.5">
                            LT {unit.lt}
                          </span>
                        </div>
                      </div>

                      <div className="mt-2 flex items-center justify-between border-t border-[#F3F4F6] pt-2">
                        <p className="text-[10px] font-bold text-[#111111]">
                          {unit.price}
                          <span className="font-normal text-[#9CA3AF]">/bln</span>
                        </p>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-2 py-0.5 text-[8.5px] font-medium text-white">
                          <MessageCircle className="h-2.5 w-2.5" />
                          WA
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="bsd-access"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-[calc(100%-2rem)] flex-col"
          >
            <p className="text-center font-editorial text-lg sm:text-xl leading-tight text-[#111111]">
              Terhubung ke Mana Pun Anda Menuju
            </p>
            <div className="mt-3 divide-y divide-[#EAEAEA] rounded-xl border border-[#EAEAEA] bg-white px-3.5 shadow-[0_12px_28px_-18px_rgba(17,17,17,0.16)]">
              {BSD_ACCESS.map((item, idx) => {
                const Icon = item.icon;
                const open = idx === activeAccordion;
                return (
                  <div key={item.num} className="py-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[9px] font-medium text-[#9CA3AF]">
                          {item.num}
                        </span>
                        <Icon className="h-3.5 w-3.5 shrink-0 text-[#111111]" />
                        <span className="truncate text-[11px] font-semibold text-[#111111]">
                          {item.title}
                        </span>
                      </div>
                      {open ? (
                        <Minus className="h-3 w-3 shrink-0 text-[#111111]" />
                      ) : (
                        <Plus className="h-3 w-3 shrink-0 text-[#9CA3AF]" />
                      )}
                    </div>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pl-5 pt-1.5 text-[10px] leading-relaxed text-[#6B7280]">
                            {item.desc}
                          </p>
                          <div className="flex flex-wrap gap-1.5 pl-5 pt-1.5 pb-1">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-2 py-0.5 text-[9px] font-medium text-[#0369A1]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const BintaroMotionScene: React.FC = () => {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 2300);
    return () => clearInterval(id);
  }, []);

  // Alternate Hero view (ticks 0-1) and Property Grid view (ticks 2-3)
  const scene = Math.floor(tick / 2) % 2;
  const activeCard = tick % BINTARO_LISTINGS.length;

  return (
    <div className="relative h-full w-full overflow-hidden bg-white p-5 sm:p-6 pb-20 sm:pb-24">
      {/* Soft sky-blue top glow matching Bintaro Jaya site */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-12 h-48 w-48 rounded-full bg-sky-200/65 blur-3xl"
      />

      {/* Top mini navbar */}
      <div className="relative z-10 mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold tracking-tight text-[#0369A1]">
            Bintaro Jaya
          </span>
          <span className="hidden sm:inline-block text-[9px] text-[#9CA3AF]">
            the professional&apos;s city
          </span>
        </div>
        <div className="flex items-center gap-1" aria-hidden="true">
          {[0, 1].map((idx) => (
            <span
              key={idx}
              className={`h-1 rounded-full transition-all duration-300 ${
                scene === idx ? 'w-5 bg-[#0284C7]' : 'w-1.5 bg-[#BFDBFE]'
              }`}
            />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {scene === 0 ? (
          <motion.div
            key="bintaro-hero"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-[calc(100%-2rem)] flex-col justify-between"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-[#F0F9FF] px-2.5 py-0.5 text-[9px] font-medium text-[#0369A1]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7]" />
                Explore, Discover and Buy
              </span>
              <div className="mt-2 flex items-end justify-between gap-3">
                <p className="max-w-[240px] text-lg sm:text-xl font-bold leading-tight tracking-[-0.025em] text-[#111111]">
                  Temukan Rumah Ideal Anda
                </p>
                <motion.span
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-[#0284C7] to-[#2563EB] px-3 py-1.5 text-[9.5px] font-semibold text-white shadow-[0_8px_18px_-6px_rgba(37,99,235,0.6)]"
                >
                  Contact Us
                  <ChevronRight className="h-3 w-3" />
                </motion.span>
              </div>
            </div>

            {/* Cropped live showcase from the real Bintaro Jaya hero design */}
            <div className="relative mt-3 flex-1 overflow-hidden rounded-2xl border border-[#EAEAEA] bg-[#F8FAFC] shadow-[0_14px_32px_-16px_rgba(17,17,17,0.18)]">
              <motion.img
                src="/images/Carousel Project/Design 2 - Bintaro Jaya.webp"
                alt="Bintaro Jaya residential showcase"
                loading="lazy"
                decoding="async"
                animate={{ scale: [1.14, 1.22, 1.14], y: ['-6%', '-10%', '-6%'] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                className="h-full w-full object-cover object-bottom"
              />
              <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[9px] font-semibold text-[#111111] shadow-sm backdrop-blur-sm">
                <CheckCircle2 className="h-3 w-3 text-[#0284C7]" />
                Siap Huni · Free PPN
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="bintaro-grid"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-[calc(100%-2rem)] flex-col"
          >
            <div className="flex items-center justify-between">
              <p className="text-base sm:text-lg font-bold tracking-[-0.025em] text-[#111111]">
                Unlock Your Ideal Livespace
              </p>
              <span className="rounded-full bg-[#EFF6FF] px-2 py-0.5 text-[9px] font-semibold text-[#1D4ED8]">
                4 Clusters
              </span>
            </div>

            <div className="mt-3 grid flex-1 grid-cols-2 gap-2.5 min-h-0">
              {BINTARO_LISTINGS.map((item, idx) => {
                const isFocused = idx === activeCard;
                return (
                  <motion.div
                    key={item.name}
                    animate={{
                      y: isFocused ? -3 : 0,
                      borderColor: isFocused ? 'rgba(37,99,235,0.5)' : '#EAEAEA',
                      boxShadow: isFocused
                        ? '0 14px 28px -14px rgba(37,99,235,0.32)'
                        : '0 6px 14px -12px rgba(17,17,17,0.12)',
                    }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col justify-between rounded-xl border bg-white p-2.5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`inline-block rounded-full bg-gradient-to-r ${item.tint} border border-[#E5E7EB] px-2 py-0.5 text-[8.5px] font-semibold text-[#1E3A8A]`}
                        >
                          {item.badge}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs font-bold text-[#111111]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 truncate text-[9px] text-[#6B7280]">
                        <MapPin className="h-2.5 w-2.5 shrink-0" />
                        {item.area}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center justify-between border-t border-[#F3F4F6] pt-1.5">
                      <p className="text-[10px] font-bold text-[#111111]">
                        {item.price}
                        <span className="font-normal text-[#9CA3AF]">/bln</span>
                      </p>
                      <span className="rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-2 py-0.5 text-[8.5px] font-medium text-[#1D4ED8]">
                        {item.lb}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const ProjectMotionCard: React.FC<ProjectMotionCardProps> = ({ slug }) => {
  const [videoFailed, setVideoFailed] = useState(false);

  if (slug === 'marketing-bsd-city') {
    if (videoFailed) {
      return <BsdMotionScene />;
    }

    return (
      <div className="relative h-full w-full overflow-hidden bg-[#1D8CE0]">
        <video
          src="/videos/UIX-Hero-Motion.mp4"
          poster="/images/Carousel Project/Mockup 1 - BSD City.webp"
          preload="metadata"
          autoPlay
          loop
          muted
          playsInline
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </div>
    );
  }

  if (videoFailed) {
    return <BintaroMotionScene />;
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-white">
      <video
        src="/videos/BintaroJaya-Video-Scroll-16-9.mp4"
        poster="/images/Carousel Project/Design 2 - Bintaro Jaya.webp"
        preload="metadata"
        autoPlay
        loop
        muted
        playsInline
        onError={() => setVideoFailed(true)}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
    </div>
  );
};
