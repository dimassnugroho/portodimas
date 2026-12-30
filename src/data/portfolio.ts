export interface ProjectTheme {
  name: string;
  primary: string;
  secondary: string;
  tint: string;
  border: string;
  ink: string;
  badgeBg: string;
  accentHex: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ProjectHighlight {
  title: string;
  caption: string;
  layout: 'full' | 'half';
  variant: 'overview' | 'analytics' | 'mobile' | 'system';
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  subtitleItalic: string;
  tagline: string;
  summary: string;
  categories: string[];
  year: string;
  role: string;
  timeline: string;
  client: string;
  projectType?: string;
  externalUrl?: string;
  tools: string[];
  theme: ProjectTheme;
  mockupKey: 'lumina' | 'solstice' | 'kinetix' | 'verdant';
  coverImage?: string;
  challenge: string;
  approach: string;
  context: string;
  decisions: string[];
  highlights: ProjectHighlight[];
  metrics: ProjectMetric[];
}

export interface HeroPortraitFrame {
  id: string;
  label: string;
  src: string;
  alt: string;
  objectPosition: string;
  zoom: number;
  flip?: boolean;
  tilt: number;
  className?: string;
}

export interface AwardItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  period: string;
  issuer: string;
  badge: string;
  role: string;
  description: string;
  image: string;
  imageAlt: string;
  accentTint: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
}

export const OWNER = {
  firstName: 'Dimas',
  lastName: 'Setyo Nugroho',
  wordmark: 'Dimassen',
  fullWordmark: 'Dimassen',
  roleLine1: 'Product & UI/UX Designer',
  roleLine2: 'Product Manager',
  rotatingStatements: [
    'I love figuring out what to build.',
    'I love figuring out how it feels.',
    'I love figuring out how it works.',
  ],
  email: 'nugrohodimas871@gmail.com',
  phone: '08118087072',
  whatsappUrl: `https://api.whatsapp.com/send/?phone=628118087072&text=${encodeURIComponent(
    'Halo Dimas, saya mengunjungi portofolio Anda dan tertarik untuk berdiskusi lebih lanjut.\n\nNama: \nAsal/Perusahaan: \nKeperluan (Magang / Kolaborasi / Proyek): \nPesan singkat: '
  )}&type=phone_number&app_absent=0`,
  linkedin: 'https://www.linkedin.com/in/dimas-setyo-nugroho',
  portfolioDrive:
    'https://drive.google.com/file/d/1OCx8wYxsgi80eYpEonsvzejQa-pOVOav/view?usp=sharing',
  location: 'Tangerang Selatan, Indonesia',
  availability: 'Available for full-time internship',
  awardBadge: '2nd Runner Up · PTKIN National Hackathon 2025',
  heroBio:
    'Final-year Informatics Engineering student (GPA 3.79) bridging product management, UI/UX design, and Agile delivery.',
  aboutBio:
    "I'm Dimas — a final-year Informatics Engineering student at UIN Jakarta who genuinely enjoys sitting between product strategy, UI/UX design, and engineering. From scoping PRDs to prototyping in Figma and validating features before launch, I care about making digital products feel clear, thoughtful, and genuinely useful.",
  trustNote: '3 feature launches · 13 product improvements',
};

export const HERO_PORTRAIT_URL = '/images/WhatsApp Image 2026-12-24 at 21.17.15.webp';

// Mathematically normalized using each image's exact head-to-shirt-bottom (torso) bounds
// so all 4 angles render half-body at the exact same size with ZERO black pants showing.
export const HERO_PORTRAITS: HeroPortraitFrame[] = [
  {
    id: 'front-straight',
    label: 'Front straight',
    src: '/images/WhatsApp Image 2026-12-24 at 21.17.15.webp',
    alt: 'Dimas Setyo Nugroho front portrait',
    objectPosition: '50% 100%',
    zoom: 2.15,
    tilt: 0,
  },
  {
    id: 'lean-warm',
    label: 'Slight lean-in',
    src: '/images/Gemini_Generated_Image_bfe551e0d0d20e13.webp',
    alt: 'Dimas Setyo Nugroho tilted portrait',
    objectPosition: '50% 100%',
    zoom: 1.88,
    tilt: 0,
  },
  {
    id: 'angle-right',
    label: 'Three-quarter right',
    src: '/images/Gemini_Generated_Image_2883075b9e85417e.webp',
    alt: 'Dimas Setyo Nugroho right angle portrait',
    objectPosition: '50% 100%',
    zoom: 2.11,
    tilt: 0,
  },
  {
    id: 'angle-left',
    label: 'Three-quarter left',
    src: '/images/Gemini_Generated_Image_d5773a90d2926255.webp',
    alt: 'Dimas Setyo Nugroho left angle portrait',
    objectPosition: '50% 100%',
    zoom: 1.95,
    tilt: 0,
  },
];

export const ABOUT_PORTRAIT_URL = '/images/Gemini_Generated_Image_bfe551e0d0d20e13.webp';

export const CLIENT_AVATARS = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80',
  'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=160&q=80',
];

export const EXPERIENCES = [
  {
    role: 'Product Designer – Intern',
    company: 'Bitbybit Studio (B2B SaaS)',
    period: 'Aug → Dec 2026',
  },
  {
    role: 'Product Manager – Intern',
    company: 'CoinLabs (B2B SaaS)',
    period: 'Apr → Jun 2026',
  },
  {
    role: 'Product Designer – Intern',
    company: 'Gipsy Research (B2B SaaS)',
    period: 'Apr → Jun 2026',
  },
  {
    role: 'Head of UIUX & PM Division',
    company: 'GDGoC UIN Jakarta',
    period: 'Dec 2025 → Jun 2026',
  },
  {
    role: 'Vice President',
    company: 'HIMTI UIN Jakarta',
    period: 'May 2025 → May 2026',
  },
];

export interface WorkflowStep {
  number: string;
  title: string;
  italic: string;
  description: string;
  tools: string[];
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Research',
    italic: 'understand the problem',
    description:
      'User interviews, feedback audits, and competitor analysis to spot real pain points before designing any screen.',
    tools: ['User Interviews', 'Competitive Analysis', 'Surveys', 'FigJam'],
  },
  {
    number: '02',
    title: 'Discover',
    italic: 'decide what to build',
    description:
      'Turning findings into a scoped MVP, RICE/MoSCoW priorities, and clear PRDs that align design and engineering.',
    tools: ['PRD Writing', 'MVP Scoping', 'RICE', 'MoSCoW', 'Jira', 'Confluence', 'Trello', 'ClickUp'],
  },
  {
    number: '03',
    title: 'Design',
    italic: 'shape how it feels',
    description:
      'User flows, wireframes, and scalable Figma interfaces validated through Maze usability testing early on.',
    tools: ['Figma', 'User Flows', 'Wireframing', 'Design Systems', 'Maze', 'Usability Testing'],
  },
  {
    number: '04',
    title: 'AI Prototyping',
    italic: 'test it fast',
    description:
      'Rapid clickable prototypes with Framer and AI tools so stakeholders can test motion and flows before sprint build.',
    tools: ['Framer', 'Figma', 'Claude Code', 'Antigravity', 'Cursor', 'Codex'],
  },
  {
    number: '05',
    title: 'Development',
    italic: 'make it work',
    description:
      'Hands-on sprint reviews, QA, and production UAT — plus building responsive frontends and data flows when needed.',
    tools: [
      'React.js',
      'JavaScript',
      'Tailwind CSS',
      'HTML',
      'CSS',
      'PHP',
      'Laravel',
      'MySQL',
      'PostgreSQL',
      'UAT & QA',
    ],
  },
];

// Placeholder testimonials — ganti dengan kutipan & nama asli rekan/klien kamu kapan saja.
export const TESTIMONIALS = [
  {
    quote:
      'Dimas exhibited excellent professionalism, learns rapidly, and is thoroughly reliable. He delivered results that measured up to our expectations and was a great team player — collaborative, friendly, and an asset to any company that employs him.',
    name: 'Prasetyo Budi Utomo',
    role: 'Product Lead at Bitbybit Studio',
    avatar: '/images/prasetyo-budi-utomo.webp',
  },
  {
    quote:
      'Working with Dimas made sprint planning and handoff noticeably smoother. His prototypes were easy to validate with users and straightforward for our engineers to build.',
    name: 'Nadia Kusuma',
    role: 'Engineering Lead, CoinLabs (Placeholder)',
    avatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=180&q=80',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'bitbybit-studio',
    index: '01',
    title: 'Bitbybit Studio',
    subtitleItalic: 'product design',
    tagline: '30+ UI screens and 13 product improvements across 6 B2B SaaS sprints.',
    summary:
      'End-to-end product design internship translating B2B SaaS requirements into PRDs, refined Figma interfaces, and validated production releases.',
    categories: ['B2B SaaS', 'Product Design'],
    year: '2026',
    role: 'Product Designer – Intern',
    timeline: 'Aug – Dec 2026',
    client: 'Bitbybit Studio',
    tools: ['Figma', 'Jira', 'Confluence', 'Usability Testing', 'UAT'],
    theme: {
      name: 'Electric Blue',
      primary: '#38BDF8',
      secondary: '#BAE6FD',
      tint: 'rgba(56, 189, 248, 0.24)',
      border: 'rgba(56, 189, 248, 0.45)',
      ink: '#0369A1',
      badgeBg: 'rgba(56, 189, 248, 0.12)',
      accentHex: '#0EA5E9',
    },
    mockupKey: 'lumina',
    challenge:
      'The product team needed to ship rapid improvements across multiple B2B SaaS workflows while keeping design quality consistent with engineering velocity and clear product requirements.',
    approach:
      'Conducted product research, competitive analysis, and ideation sessions, then translated requirements directly into PRDs and modular Figma screens reviewed closely during each sprint.',
    context:
      'Worked across 6 Agile-Scrum sprints alongside product managers and engineers, monitoring live implementation through design evaluations and production UAT.',
    decisions: [
      'Authored structured PRDs aligned with UI flows before handing designs over to sprint backlogs.',
      'Designed 30+ reusable, high-clarity interface screens in Figma to reduce QA friction.',
      'Ran usability testing and production UAT to catch edge cases before final release.',
    ],
    highlights: [
      {
        title: 'Refined B2B Workspace',
        caption: 'High-density SaaS workflows redesigned for faster daily navigation.',
        layout: 'full',
        variant: 'overview',
      },
      {
        title: 'Sprint Delivery Cadence',
        caption: 'Tracked 13 improvements across 6 consecutive Agile sprints.',
        layout: 'half',
        variant: 'analytics',
      },
      {
        title: 'Responsive Review Flows',
        caption: 'Consistent UI behavior validated on desktop and mobile breakpoints.',
        layout: 'half',
        variant: 'mobile',
      },
    ],
    metrics: [
      {
        value: '30+',
        label: 'UI Screens Designed',
        detail: 'New and improved production interfaces crafted in Figma.',
      },
      {
        value: '13',
        label: 'Product Improvements',
        detail: 'Features and UX enhancements shipped across 6 sprints.',
      },
      {
        value: '6',
        label: 'Agile Sprints',
        detail: 'End-to-end participation from discovery through production UAT.',
      },
    ],
  },
  {
    slug: 'coinlabs',
    index: '02',
    title: 'CoinLabs',
    subtitleItalic: 'product management',
    tagline: 'Roadmapping, PRDs, and release coordination for 3 B2B SaaS launches.',
    summary:
      'Leading sprint planning, stakeholder alignment, and QA validation to ship three B2B SaaS features in line with quarterly business goals.',
    categories: ['B2B SaaS', 'Product Mgmt'],
    year: '2026',
    role: 'Product Manager – Intern',
    timeline: 'Apr – Jun 2026',
    client: 'CoinLabs',
    tools: ['Jira', 'Confluence', 'Figma', 'Agile-Scrum', 'QA Testing'],
    theme: {
      name: 'Soft Violet',
      primary: '#A78BFA',
      secondary: '#DDD6FE',
      tint: 'rgba(167, 139, 250, 0.25)',
      border: 'rgba(167, 139, 250, 0.45)',
      ink: '#5B21B6',
      badgeBg: 'rgba(167, 139, 250, 0.12)',
      accentHex: '#8B5CF6',
    },
    mockupKey: 'solstice',
    challenge:
      'Engineering, design, and business teams needed tighter alignment around quarterly priorities, clear acceptance criteria, and dependable release readiness for upcoming launches.',
    approach:
      'Built product roadmaps and authored 3 comprehensive PRDs with prioritized backlogs, then facilitated sprint planning across 3+ cycles to keep delivery transparent.',
    context:
      'Bridged engineering, design, and business stakeholders from initial scoping through user validation, QA testing, and go-to-market readiness.',
    decisions: [
      'Structured PRDs with explicit user stories, scope boundaries, and success criteria.',
      'Aligned sprint backlogs directly to quarterly business OKRs to cut scope creep.',
      'Ran pre-release user validation and QA sign-offs for every feature launch.',
    ],
    highlights: [
      {
        title: 'PRD & Spec Alignment',
        caption: 'Clear documentation connecting product goals directly to sprint tickets.',
        layout: 'full',
        variant: 'overview',
      },
      {
        title: 'Sprint Velocity Overview',
        caption: 'Coordinated 3+ sprint cycles with predictable release checkpoints.',
        layout: 'half',
        variant: 'analytics',
      },
      {
        title: 'Go-To-Market Readiness',
        caption: 'User validation and QA checklists guiding clean production rollouts.',
        layout: 'half',
        variant: 'mobile',
      },
    ],
    metrics: [
      {
        value: '3',
        label: 'Feature Launches',
        detail: 'Shipped end-to-end with QA and go-to-market coordination.',
      },
      {
        value: '3',
        label: 'PRDs Authored',
        detail: 'Aligning engineering, design, and business stakeholders.',
      },
      {
        value: '3+',
        label: 'Sprint Cycles Led',
        detail: 'Planned and tracked against quarterly product goals.',
      },
    ],
  },
  {
    slug: 'gipsy-research',
    index: '03',
    title: 'Gipsy Research',
    subtitleItalic: 'interactive prototypes',
    tagline: 'User flows, Figma prototypes, and Framer web layouts for B2B SaaS.',
    summary:
      'Designing two new product features and UI upgrades backed by user feedback, brought to life via interactive Figma and Framer prototypes.',
    categories: ['UI/UX', 'Framer'],
    year: '2026',
    role: 'Product Designer – Intern',
    timeline: 'Apr – Jun 2026',
    client: 'Gipsy Research',
    tools: ['Figma', 'Framer', 'User Flows', 'Wireframing', 'Prototyping'],
    theme: {
      name: 'Warm Coral',
      primary: '#FB923C',
      secondary: '#FED7AA',
      tint: 'rgba(251, 146, 60, 0.25)',
      border: 'rgba(251, 146, 60, 0.45)',
      ink: '#C2410C',
      badgeBg: 'rgba(251, 146, 60, 0.12)',
      accentHex: '#F97316',
    },
    mockupKey: 'kinetix',
    challenge:
      'Static mockups were slowing down stakeholder feedback and handoff clarity when iterating on new SaaS features driven by real user feedback.',
    approach:
      'Mapped clear user flows and wireframes first, then built interactive Figma prototypes and live Framer web layouts to test motion and responsiveness before engineering build.',
    context:
      'Partnered with product stakeholders to translate business requirements and customer feedback into two new shipped features and polished UI improvements.',
    decisions: [
      'Used rapid wireframing to validate flow logic before investing in high-fidelity UI.',
      'Built live interactive web layouts in Framer for smoother design-to-dev handoff.',
      'Structured component hierarchy for clean responsiveness across viewports.',
    ],
    highlights: [
      {
        title: 'Feature Experience Redesign',
        caption: 'Streamlined core SaaS workflows guided directly by user feedback.',
        layout: 'full',
        variant: 'overview',
      },
      {
        title: 'Feedback Iteration Loops',
        caption: 'Quick prototype revisions accelerating alignment with stakeholders.',
        layout: 'half',
        variant: 'analytics',
      },
      {
        title: 'Interactive Mobile Previews',
        caption: 'Responsive layouts tested natively before developer handoff.',
        layout: 'half',
        variant: 'mobile',
      },
    ],
    metrics: [
      {
        value: '2',
        label: 'New Features Designed',
        detail: 'Built from user feedback and core business requirements.',
      },
      {
        value: '100%',
        label: 'Interactive Handoff',
        detail: 'Supported with clickable Figma prototypes & Framer layouts.',
      },
      {
        value: '3 mo',
        label: 'Focused Sprint Cycle',
        detail: 'Rapid end-to-end iteration from user flow to launch.',
      },
    ],
  },
  {
    slug: 'rantaiberkah',
    index: '04',
    title: 'RantaiBerkah',
    subtitleItalic: 'halal traceability',
    tagline: '2nd Runner Up · National Mini Hackathon PTKIN Across Indonesia 2025.',
    summary:
      'A 1-week digital solution enabling consumers to directly verify the halal status of raw-material supply chains used by MSME (UMKM) sellers.',
    categories: ['Hackathon', 'UI/UX & PM'],
    year: '2025',
    role: 'Project Manager & UI/UX Designer',
    timeline: '1 Week Sprint',
    client: 'PTKIN National Competition',
    tools: ['Figma', 'Maze', 'Product Scoping', 'Pitch Deck', 'Agile'],
    theme: {
      name: 'Emerald Teal',
      primary: '#34D399',
      secondary: '#A7F3D0',
      tint: 'rgba(52, 211, 153, 0.24)',
      border: 'rgba(52, 211, 153, 0.45)',
      ink: '#047857',
      badgeBg: 'rgba(52, 211, 153, 0.12)',
      accentHex: '#10B981',
    },
    mockupKey: 'verdant',
    challenge:
      'Consumers often struggle to verify whether MSME (UMKM) raw-material suppliers genuinely hold valid halal certification, creating trust friction at purchase time.',
    approach:
      'Working in a 3-member team over a tight 1-week sprint, I scoped the MVP, designed the end-to-end verification flow in Figma, and coordinated development and pitching tasks.',
    context:
      'Built for the Mini Hackathon Competition of PTKIN Across Indonesia (May – June 2025), earning a national Top-3 finish (2nd Runner Up).',
    decisions: [
      'Prioritized instant QR/supply-chain status lookup as the single core MVP flow.',
      'Designed clear trust badges distinguishing verified vs. pending raw-material sources.',
      'Balanced parallel design and development milestones to hit the 7-day deadline.',
    ],
    highlights: [
      {
        title: 'Supply-Chain Verification Flow',
        caption: 'Transparent breakdown linking UMKM products directly to halal supplier proofs.',
        layout: 'full',
        variant: 'overview',
      },
      {
        title: 'Trust & Status Metrics',
        caption: 'Clear traceability indicators designed for rapid consumer comprehension.',
        layout: 'half',
        variant: 'analytics',
      },
      {
        title: 'Design System Primitives',
        caption: 'Cohesive emerald visual tokens crafted under a 1-week hackathon timeline.',
        layout: 'half',
        variant: 'system',
      },
    ],
    metrics: [
      {
        value: 'Top 3',
        label: 'National Placement',
        detail: '2nd Runner Up across PTKIN universities in Indonesia.',
      },
      {
        value: '7 Days',
        label: 'Idea to Prototype',
        detail: 'End-to-end MVP scoping, UI design, and pitch execution.',
      },
      {
        value: '3',
        label: 'Team Members',
        detail: 'Coordinated design, engineering, and presentation workflow.',
      },
    ],
  },
  {
    slug: 'marketing-bsd-city',
    index: '05',
    title: 'Marketing BSD City',
    subtitleItalic: 'residential showcase',
    tagline: 'Modern property marketing website designed and built for effortless home discovery in BSD City.',
    summary:
      'A freelance conversion-focused marketing website designed and developed to help prospective buyers explore residential clusters, compare house types and installments, and schedule private visits.',
    categories: ['Freelance', 'UI/UX & Dev'],
    year: '2025',
    role: 'UI/UX Designer & Developer',
    timeline: '4 Weeks',
    client: 'BSD City Marketing (Freelance)',
    projectType: 'Freelance Project',
    externalUrl: 'https://dimassnugroho.github.io/bsdcitydeployment1/',
    tools: ['Figma', 'React', 'Responsive Web', 'Wireframing', 'Prototyping'],
    theme: {
      name: 'Sky Azure',
      primary: '#0EA5E9',
      secondary: '#BAE6FD',
      tint: 'rgba(14, 165, 233, 0.22)',
      border: 'rgba(14, 165, 233, 0.40)',
      ink: '#0369A1',
      badgeBg: 'rgba(14, 165, 233, 0.12)',
      accentHex: '#0284C7',
    },
    mockupKey: 'lumina',
    coverImage: '/images/Carousel Project/Mockup 1 - BSD City.webp',
    challenge:
      'Prospective homebuyers needed a clear, trustworthy way to browse available BSD City housing clusters, understand installment simulations, and reach a marketing advisor without friction.',
    approach:
      'Designed a clean editorial property landing page with clear cluster navigation, highlight promos, neighborhood access accordions, and direct WhatsApp consultation CTAs.',
    context:
      'Built as a responsive residential marketing showcase tailored for mobile and desktop property seekers across Jabodetabek.',
    decisions: [
      'Structured the hero around clear value proposition and instant cluster catalog CTA.',
      'Organized nearby toll gates, transit, hospitals, and lifestyle hubs into scannable sections.',
      'Optimized inquiry CTAs for fast WhatsApp consultation scheduling.',
    ],
    highlights: [
      {
        title: 'Landing Page & Hero Showcase',
        caption: 'Airy residential hero crafted to build trust and guide buyers straight to listings.',
        layout: 'full',
        variant: 'overview',
      },
      {
        title: 'Cluster Comparison & Promos',
        caption: 'Clean hierarchy for comparing home types, pricing, and active offers.',
        layout: 'half',
        variant: 'analytics',
      },
      {
        title: 'Mobile-First Inquiry Flow',
        caption: 'Streamlined responsive layout for seamless browsing on smartphones.',
        layout: 'half',
        variant: 'mobile',
      },
    ],
    metrics: [
      {
        value: '100%',
        label: 'Responsive Layouts',
        detail: 'Designed across desktop and mobile property browsing journeys.',
      },
      {
        value: '1-Click',
        label: 'Visit Scheduling',
        detail: 'Direct consultation CTA connected to marketing advisors.',
      },
      {
        value: '4 Wks',
        label: 'Design Delivery',
        detail: 'End-to-end wireframing, UI design, and interactive handoff.',
      },
    ],
  },
  {
    slug: 'marketing-bintaro-jaya',
    index: '06',
    title: 'Marketing Bintaro Jaya',
    subtitleItalic: 'digital property catalog',
    tagline: 'Mobile-first property marketing website designed and built for discovering homes and promos in Bintaro Jaya.',
    summary:
      'A freelance digital showcase designed and developed to help buyers discover ideal residential units, explore exclusive Bintaro Jaya promos, and connect directly with property specialists.',
    categories: ['Freelance', 'UI/UX & Dev'],
    year: '2025',
    role: 'UI/UX Designer & Developer',
    timeline: '4 Weeks',
    client: 'Bintaro Jaya Marketing (Freelance)',
    projectType: 'Freelance Project',
    externalUrl: 'https://infohunianbintaro.id/',
    tools: ['Figma', 'React', 'Mobile UI', 'Design System', 'Prototyping'],
    theme: {
      name: 'Royal Cobalt',
      primary: '#3B82F6',
      secondary: '#BFDBFE',
      tint: 'rgba(59, 130, 246, 0.22)',
      border: 'rgba(59, 130, 246, 0.42)',
      ink: '#1D4ED8',
      badgeBg: 'rgba(59, 130, 246, 0.12)',
      accentHex: '#2563EB',
    },
    mockupKey: 'kinetix',
    coverImage: '/images/Carousel Project/Mockup - Bintaro Jaya.webp',
    challenge:
      'Many prospective Bintaro Jaya buyers browse listings on mobile, where cluttered property catalogs make it hard to spot promos and compare homes quickly.',
    approach:
      'Crafted a mobile-first UI centered on crisp typography, editorial photography, highlighted promotional units, and effortless one-tap contact actions.',
    context:
      'Created for Bintaro Jaya digital property marketing to modernize lead generation and elevate brand perception online.',
    decisions: [
      'Used bold pill badges and airy spacing to surface key promos at a glance.',
      'Designed thumb-friendly navigation and persistent contact actions on mobile.',
      'Paired rich property imagery with concise value highlights to boost inquiries.',
    ],
    highlights: [
      {
        title: 'Mobile Discovery Experience',
        caption: 'Clean editorial layout tailored for effortless home browsing on mobile.',
        layout: 'full',
        variant: 'overview',
      },
      {
        title: 'Featured Promo Showcase',
        caption: 'Clear visual emphasis for seasonal offers and best-deal clusters.',
        layout: 'half',
        variant: 'system',
      },
      {
        title: 'Responsive Web Preview',
        caption: 'Consistent brand identity scaled smoothly across device sizes.',
        layout: 'half',
        variant: 'mobile',
      },
    ],
    metrics: [
      {
        value: 'Mobile',
        label: 'First Approach',
        detail: 'Built around fast, thumb-friendly residential exploration.',
      },
      {
        value: 'Clear',
        label: 'Promo Hierarchy',
        detail: 'Surfaces best-deal units and contact CTAs without clutter.',
      },
      {
        value: '4 Wks',
        label: 'Concept to UI',
        detail: 'Delivered complete responsive screens and interactive prototype.',
      },
    ],
  },
];

export const AWARDS: AwardItem[] = [
  {
    id: 'ptkin-hackathon-2025',
    index: '01',
    title: 'Juara Harapan 2 Mini Hackathon Lomba PTKIN Se-Indonesia',
    subtitle: 'Tech For Ummah · Islamic Apps and Web',
    period: 'May – June 2025',
    issuer: 'FORDEK FST PTKIN & UIN Raden Fatah Palembang',
    badge: '2nd Runner-Up · Favorit II',
    role: 'Project Manager & UI/UX Designer',
    description:
      'Won 2nd Runner-Up in the Mini Hackathon held by PTKIN throughout Indonesia, contributing in the team as Project Manager & UI/UX Designer.',
    image: '/images/certificates/ptkin-hackathon-2025.webp',
    imageAlt:
      'Sertifikat Penghargaan Favorit II Lomba Mini Hackathon Tech For Ummah KI-PTKIN 2025 untuk Dimas Setyo Nugroho',
    accentTint: 'rgba(16, 185, 129, 0.14)',
    badgeBg: 'rgba(16, 185, 129, 0.10)',
    badgeText: '#047857',
    badgeBorder: 'rgba(16, 185, 129, 0.28)',
  },
  {
    id: 'sanbercode-uiux-2024',
    index: '02',
    title: 'Peserta Terbaik Bootcamp UI/UX SanberCode',
    subtitle: 'UI/UX Design Intensive Bootcamp',
    period: 'Mar – Apr 2024',
    issuer: 'SanberCode · Bandung',
    badge: 'Best Participant',
    role: 'UI/UX Design',
    description:
      'Recognized as the Best Participant in the 2024 UI/UX Design Bootcamp by SanberCode for outstanding performance and mastery of design skills.',
    image: '/images/certificates/sanbercode-uiux-2024.webp',
    imageAlt:
      'Sertifikat Best Participant UI/UX Design Bootcamp SanberCode 2024 untuk Dimas Setyo Nugroho',
    accentTint: 'rgba(14, 165, 233, 0.14)',
    badgeBg: 'rgba(14, 165, 233, 0.10)',
    badgeText: '#0369A1',
    badgeBorder: 'rgba(14, 165, 233, 0.28)',
  },
];
