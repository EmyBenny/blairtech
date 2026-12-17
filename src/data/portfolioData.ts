export type ShowcaseCategory =
  | 'All'
  | 'Hospitality'
  | 'AI & SaaS'
  | 'Fintech'
  | 'Logistics'
  | 'E-Commerce'
  | 'Social & Dating';

export type PreviewArchetype =
  | 'hotel-booking'
  | 'ai-workspace'
  | 'retail-storefront'
  | 'gps-logistics'
  | 'dating-cards'
  | 'trading-terminal';

export interface ProjectScreenshot {
  src: string;
  label: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ShowcaseCategory, 'All'>;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl: string;
  deployedDate: string;
  sortDate: string;
  featuredImage?: string;
  homepageScreenshots: ProjectScreenshot[];
  previewArchetype: PreviewArchetype;
  locationOrScope: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  organization: string;
  location: string;
  track: 'Engineering' | 'Social & Content' | 'Education';
  summary: string;
  highlights: string[];
  tools: string[];
  impactMetric: string;
}

export type TimeframeKey = '30D' | '90D' | '1Y';
export type PlatformKey = 'All' | 'Instagram' | 'TikTok' | 'YouTube' | 'X & LinkedIn';

export interface PlatformStat {
  platform: Exclude<PlatformKey, 'All'>;
  handle: string;
  followers: string;
  growthPct: string;
  engagementRate: string;
  avgReach: string;
  shareOfTraffic: number;
}

export interface ContentLedgerItem {
  id: string;
  title: string;
  platform: Exclude<PlatformKey, 'All'>;
  format: string;
  published: string;
  impressions: number;
  engagementRate: number;
  saves: number;
  linkClicks: number;
}

export interface BlogPost {
  id: string;
  title: string;
  category: 'Engineering' | 'Creator Strategy' | 'Design Systems' | 'Social Analytics';
  publishedAt: string;
  readTime: string;
  excerpt: string;
  coverImage?: string;
  coverAlt: string;
  codeSnippet?: {
    filename: string;
    code: string;
  };
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  keyTakeaways: string[];
}

export const HERO_PORTRAIT = '/src/assets/images/hero_creator_portrait_1797518753471.jpg';

export const SHOWCASE_CATEGORIES: ShowcaseCategory[] = [
  'All',
  'Hospitality',
  'AI & SaaS',
  'Fintech',
  'Logistics',
  'E-Commerce',
  'Social & Dating',
];

export const OVERVIEW_KPIS = [
  { label: 'Live Deployed Projects', value: '20', detail: 'Production web apps & design systems' },
  { label: 'Industry Verticals', value: '6', detail: 'AI, Fintech, Hospitality, Logistics, Retail, Social' },
  { label: 'Combined Creator Reach', value: '184K+', detail: 'Organic followers across 4 channels' },
  { label: 'Avg. Campaign Engagement', value: '6.4%', detail: 'Measured across 90-day brand sprints' },
];

const RAW_PROJECTS: Omit<Project, 'homepageScreenshots'>[] = [
  {
    id: 'winnershotel-suites',
    index: '01',
    title: 'Winners Hotel & Suites',
    subtitle: 'Hospitality Booking & Operations Suite',
    category: 'Hospitality',
    description:
      'Real-time room reservations, secure payment processing, guest loyalty rewards, and an integrated hotel operations dashboard built for Winners Hotel and Suites in Agbor, Delta State.',
    highlights: [
      'Real-time room availability and instant reservation flow',
      'Guest loyalty tier tracking and member perks',
      'Back-office room occupancy and operations dashboard',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://winnershotel-suites.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-27',
    featuredImage: '/src/assets/images/project_social_campaign_1797518753614.jpg',
    previewArchetype: 'hotel-booking',
    locationOrScope: 'Agbor, Delta State',
  },
  {
    id: 'jokerhotel',
    index: '02',
    title: 'Joker Hotel & Suites',
    subtitle: 'Luxury Suite Reservations & Guest Portal',
    category: 'Hospitality',
    description:
      'End-to-end hospitality web platform featuring real-time suite reservations, secure payment checkout, guest rewards, and streamlined property management for Benin City.',
    highlights: [
      'Interactive suite gallery with instant date availability',
      'Integrated guest rewards and checkout confirmation',
      'Responsive staff operations overview panel',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://jokerhotel.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-26',
    previewArchetype: 'hotel-booking',
    locationOrScope: 'Benin City, Edo',
  },
  {
    id: 'same',
    index: '03',
    title: 'Same — Coaching Platform',
    subtitle: 'Employee Growth & Professional Coaching',
    category: 'AI & SaaS',
    description:
      'B2B SaaS product design concept for employee development, executive coaching workflows, goal alignment, and privacy-preserving team capability insights.',
    highlights: [
      'Privacy-preserving team health and coaching analytics',
      'Structured 1-on-1 session planning and growth milestones',
      'Clean enterprise typography and warm workspace hierarchy',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://same-wine.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-25',
    featuredImage: '/src/assets/images/project_creator_studio_1797518753593.jpg',
    previewArchetype: 'ai-workspace',
    locationOrScope: 'B2B SaaS Concept',
  },
  {
    id: 'youglob',
    index: '04',
    title: 'YouGlob Technology',
    subtitle: 'Hardware & Workstation E-Commerce',
    category: 'E-Commerce',
    description:
      'Modern commerce storefront for high-performance laptops, custom desktop workstations, 4K monitors, mechanical keyboards, and storage with live stock and Naira checkout.',
    highlights: [
      'Real-time inventory indicators across hardware categories',
      'Naira-native cart and streamlined checkout drawer',
      'Specification comparison and accessory filtering',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://youglob.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-23',
    previewArchetype: 'retail-storefront',
    locationOrScope: 'Hardware Retail',
  },
  {
    id: 'metroparcels',
    index: '05',
    title: 'Metro Parcel Service',
    subtitle: 'Real-Time GPS Parcel Tracking & PWA',
    category: 'Logistics',
    description:
      'Real-time GPS parcel tracking platform with geofencing arrival and deviation alerts, historical route playback, delivery analytics, and stamped receipts with offline PWA support.',
    highlights: [
      'Live GPS corridor tracking with geofence alert triggers',
      'Historical route playback and delivery telemetry',
      'Stamped digital waybill receipts and offline PWA mode',
    ],
    stack: ['React', 'TypeScript', 'PWA', 'Vercel'],
    liveUrl: 'https://metroparcels.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-22',
    featuredImage: '/src/assets/images/project_design_system_1797518754557.jpg',
    previewArchetype: 'gps-logistics',
    locationOrScope: 'Global Logistics PWA',
  },
  {
    id: 'vinco',
    index: '06',
    title: 'Vinco & More',
    subtitle: 'Home Linen & Apparel Storefront',
    category: 'E-Commerce',
    description:
      'Curated marketplace for organic cotton towels, bathrobes, pyjamas, bedcovers, and blankets featuring live stock management and smooth Naira checkout.',
    highlights: [
      'Editorial product catalog with variant selection',
      'Real-time stock sync and slide-out shopping bag',
      'Localized Naira pricing and order summary flow',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://vinco-tawny.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-21',
    previewArchetype: 'retail-storefront',
    locationOrScope: 'Home & Lifestyle Retail',
  },
  {
    id: 'golden',
    index: '07',
    title: 'Golden Courier',
    subtitle: 'GPS Parcel & Geofence Alert Platform',
    category: 'Logistics',
    description:
      'Express logistics tracking portal with live GPS coordinates, arrival and route-deviation geofence alerts, historical playback, and verifiable digital receipts.',
    highlights: [
      'Instant consignment lookup and milestone timeline',
      'Deviation and hub arrival notification engine',
      'Offline-resilient Progressive Web App architecture',
    ],
    stack: ['React', 'TypeScript', 'PWA', 'Vercel'],
    liveUrl: 'https://golden-seven-sandy.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-21',
    previewArchetype: 'gps-logistics',
    locationOrScope: 'Express Courier',
  },
  {
    id: 'express-courier',
    index: '08',
    title: 'EDEX Express',
    subtitle: 'Consignment Tracking & Dispatch Hub',
    category: 'Logistics',
    description:
      'Real-time courier tracking dashboard with live shipment updates, instant dispatch notifications, rate quote estimation, and an interactive global hub finder.',
    highlights: [
      'Live WebSocket-style shipment status updates',
      'Interactive shipping rate calculator and hub directory',
      'Multi-leg parcel dispatch and customs timeline',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://express-courier-puce.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-20',
    previewArchetype: 'gps-logistics',
    locationOrScope: 'Global Dispatch',
  },
  {
    id: 'courier',
    index: '09',
    title: 'Global Courier',
    subtitle: 'International Air Express & Customs',
    category: 'Logistics',
    description:
      'Door-to-door international express parcel delivery portal covering dedicated air cargo corridors and bonded customs clearance across 195+ countries worldwide.',
    highlights: [
      '195+ country corridor estimator and transit planner',
      'Bonded customs clearance checkpoint visibility',
      'Air cargo booking inquiry and tracking console',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://courier-khaki-zeta.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-18',
    previewArchetype: 'gps-logistics',
    locationOrScope: '195+ Countries',
  },
  {
    id: 'primesystem',
    index: '10',
    title: 'Prime System Group',
    subtitle: 'Architectural Systems & Industrial Commerce',
    category: 'E-Commerce',
    description:
      'Japanese manufacturing and architectural systems showcase covering fabrication, security glass, aluminium doors and windows, ceilings, heavy machinery, and pool systems.',
    highlights: [
      'Multi-vertical industrial catalog and spec sheets',
      'Quote request and architectural project consultation flow',
      'Precision-engineered technical product taxonomy',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://primesystem-lilac.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-13',
    previewArchetype: 'retail-storefront',
    locationOrScope: 'Industrial & Architecture',
  },
  {
    id: 'amora',
    index: '11',
    title: 'Amora',
    subtitle: 'Cross-Platform Dating & Matchmaking',
    category: 'Social & Dating',
    description:
      'Cross-platform dating and matchmaking web experience with fluid swipe interactions, compatibility chemistry scoring, profile filters, real-time messaging, and Flutter code export.',
    highlights: [
      'Fluid card swiping and compatibility chemistry engine',
      'Real-time chat thread simulation and match alerts',
      'Companion Flutter/Dart architecture blueprint',
    ],
    stack: ['React', 'TypeScript', 'Flutter Spec', 'Vercel'],
    liveUrl: 'https://amora-delta-sepia.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-12',
    featuredImage: '/src/assets/images/blog_architecture_cover_1797518754608.jpg',
    previewArchetype: 'dating-cards',
    locationOrScope: 'Cross-Platform Social',
  },
  {
    id: 'ten9ja',
    index: '12',
    title: 'Ten9ja',
    subtitle: 'Naija Mobile-First Dating Platform',
    category: 'Social & Dating',
    description:
      'Warm, confident mobile-first dating experience crafted for Nigeria featuring interactive card swiping, OTP onboarding, verified profiles, real-time chat, and a community feed.',
    highlights: [
      'OTP verification flow and identity trust badges',
      'Gesture-friendly discovery deck and community stream',
      'Culturally resonant visual identity and micro-copy',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://ten9ja.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-09',
    previewArchetype: 'dating-cards',
    locationOrScope: 'Nigeria Social',
  },
  {
    id: '9jadating',
    index: '13',
    title: 'Tender — 9jaDating',
    subtitle: 'Verified Matchmaking & Community App',
    category: 'Social & Dating',
    description:
      'Modern mobile-first Nigerian dating application with tactile card swiping, OTP phone onboarding, real-time messaging, verified profile checks, and full MVP architecture.',
    highlights: [
      'Clean mobile-first touch targets and swipe mechanics',
      'Verified member onboarding and safety controls',
      'Integrated chat inbox and match notifications',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://9jadating.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-08',
    previewArchetype: 'dating-cards',
    locationOrScope: 'Nigeria Social MVP',
  },
  {
    id: 'invoicy',
    index: '14',
    title: 'Invoicy',
    subtitle: 'SME Business Receipt & Order Manager',
    category: 'Fintech',
    description:
      'Commercial receipt and customer order management system for SMEs featuring offline local persistence, automated tax and total calculations, and instant PDF receipt generation.',
    highlights: [
      'Instant client-side PDF invoice and receipt export',
      'Offline-ready local storage for uninterrupted retail',
      'Automated line-item tax, discount, and balance math',
    ],
    stack: ['React', 'TypeScript', 'PDF Export', 'Vercel'],
    liveUrl: 'https://invoicy-olive.vercel.app/',
    deployedDate: 'Oct 2026',
    sortDate: '2026-10-28',
    previewArchetype: 'trading-terminal',
    locationOrScope: 'SME Business Suite',
  },
  {
    id: 'unity-core-bank',
    index: '15',
    title: 'Unity Core Bank',
    subtitle: 'Digital Banking & Admin Platform',
    category: 'Fintech',
    description:
      'Modern online banking interface featuring customizable user and admin dashboards, multi-account balances, transaction ledgers, virtual card controllers, and financial charts.',
    highlights: [
      'Dual user and administrator banking control views',
      'Virtual debit card freeze, limit, and PIN controls',
      'Interactive cashflow visualization and ledger filters',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://unity-core-bank.vercel.app/',
    deployedDate: 'Jun 2026',
    sortDate: '2026-06-22',
    previewArchetype: 'trading-terminal',
    locationOrScope: 'Digital Banking',
  },
  {
    id: 'apextrade',
    index: '16',
    title: 'ApexTrade Brokerages',
    subtitle: 'Multi-Asset Terminal & AI Co-Pilot',
    category: 'Fintech',
    description:
      'Multi-asset brokerage dashboard with precision real-time SVG candlestick charting, customizable leverage controls, open positions ledger, copy-trading, and an AI Market Co-pilot.',
    highlights: [
      'Custom SVG candlestick engine with live order book',
      'Gemini-powered AI Market Co-pilot for trade context',
      'Institutional copy-trading and leverage risk sliders',
    ],
    stack: ['React', 'TypeScript', 'Gemini API', 'Vercel'],
    liveUrl: 'https://apex-trade-gold.vercel.app/',
    deployedDate: 'Jun 2026',
    sortDate: '2026-06-21',
    featuredImage: '/src/assets/images/project_fintech_app_1797518753599.jpg',
    previewArchetype: 'trading-terminal',
    locationOrScope: 'Trading & AI Co-Pilot',
  },
  {
    id: 'africal',
    index: '17',
    title: 'AfriCall',
    subtitle: 'AI-Powered Low-Bandwidth Collaboration',
    category: 'AI & SaaS',
    description:
      'AI communication and collaboration platform engineered for African businesses—delivering low-bandwidth voice/video calls, live transcription, translation, and automated meeting notes.',
    highlights: [
      'Adaptive low-bandwidth call resilience architecture',
      'Real-time speech transcription and multilingual translation',
      'Automated action-item extraction and meeting summaries',
    ],
    stack: ['React', 'TypeScript', 'Gemini API', 'Vercel'],
    liveUrl: 'https://afri-cal-amber.vercel.app/',
    deployedDate: 'Jun 2026',
    sortDate: '2026-06-17',
    previewArchetype: 'ai-workspace',
    locationOrScope: 'Enterprise Comms AI',
  },
  {
    id: 'danvillahotel',
    index: '18',
    title: 'DanVilla Hotel',
    subtitle: 'Full-Stack Hotel Reservation Platform',
    category: 'Hospitality',
    description:
      'Full-stack hotel booking platform for DanVilla Hotel featuring real-time room availability checks, persistent reservation records, and a seamless checkout gateway.',
    highlights: [
      'Date-range room availability and rate calculation',
      'Persistent booking confirmation and guest itinerary',
      'Clean hospitality layout built for mobile bookings',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://dan-villa-hotel.vercel.app/',
    deployedDate: 'Jun 2026',
    sortDate: '2026-06-11',
    previewArchetype: 'hotel-booking',
    locationOrScope: 'Hotel Reservations',
  },
  {
    id: 'matchmaking',
    index: '19',
    title: 'International Matchmaking',
    subtitle: 'Cross-Border Relationships Editorial Hub',
    category: 'Social & Dating',
    description:
      'Editorial resource and matchmaking portal focused on cross-cultural relationships, international dating guidance, and thoughtful insights for meaningful global connections.',
    highlights: [
      'Editorial story layout with readable typographic rhythm',
      'Cross-cultural relationship guides and matching tips',
      'Lightweight, fast-loading responsive static architecture',
    ],
    stack: ['HTML', 'CSS', 'Responsive UI', 'Vercel'],
    liveUrl: 'https://matchmaking-tawny.vercel.app/',
    deployedDate: 'Jun 2026',
    sortDate: '2026-06-02',
    previewArchetype: 'dating-cards',
    locationOrScope: 'Global Matchmaking',
  },
  {
    id: 'rias-scale-ai',
    index: '20',
    title: "Ria's Scale AI",
    subtitle: 'AI Business Growth Operating System',
    category: 'AI & SaaS',
    description:
      'AI-powered growth operating system for service professionals and agencies—generating qualified leads, outreach campaigns, tailored proposals, and managing prospects in an intelligent CRM.',
    highlights: [
      'AI lead generation and personalized outreach writer',
      'Automated client proposal drafting and pipeline CRM',
      'Unified agency workflow dashboard',
    ],
    stack: ['React', 'TypeScript', 'Gemini API', 'Vercel'],
    liveUrl: 'https://ria-s-scale-ai.vercel.app/',
    deployedDate: 'Jun 2026',
    sortDate: '2026-06-01',
    previewArchetype: 'ai-workspace',
    locationOrScope: 'Agency Growth AI',
  },
];

export const PROJECTS: Project[] = RAW_PROJECTS.map((project) => ({
  ...project,
  homepageScreenshots: [
    { src: `/src/assets/screenshots/${project.id}_1.jpg`, label: 'Homepage Hero' },
    { src: `/src/assets/screenshots/${project.id}_2.jpg`, label: 'Page Overview' },
  ],
}));

export const TIMELINE_ITEMS: TimelineEntry[] = [
  {
    id: 'role-blair',
    period: '2025 — Present',
    title: 'Lead Web & Mobile Engineer',
    organization: 'Blair Tech Studio',
    location: 'Remote · Global',
    track: 'Engineering',
    summary:
      'Designing and shipping 20+ production web applications across AI products, fintech brokerages, hospitality suites, GPS logistics PWAs, and digital storefronts.',
    highlights: [
      'Engineered real-time trading terminals, banking admin consoles, and AI-assisted collaboration tools with sub-50ms interactions.',
      'Delivered localized commerce platforms with live inventory sync, Naira checkout flows, and instant PDF receipt generation.',
      'Maintained strict responsive accessibility and token-driven design architecture from Figma concept to Vercel deployment.',
    ],
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Gemini API', 'PWA'],
    impactMetric: '20 Production Deployments',
  },
  {
    id: 'role-creator',
    period: '2022 — Present',
    title: 'Tech Creator & Social Media Strategist',
    organization: '@blairtech · Independent Studio',
    location: 'Instagram · TikTok · YouTube',
    track: 'Social & Content',
    summary:
      'Producing high-retention developer workflows, UI breakdowns, and behind-the-scenes build logs while advising tech startups on organic growth.',
    highlights: [
      'Grew an organic cross-platform audience past 184,000 developers, designers, and founders.',
      'Directed launch campaigns for digital products and consumer brands generating 14.2M+ cumulative views.',
      'Maintained an average 6.4% organic engagement rate through data-backed retention curve scripting.',
    ],
    tools: ['DaVinci Resolve', 'Figma', 'UTM Attribution', 'Short-Form Scripting', 'Brand Partnerships'],
    impactMetric: '184K+ Audience · 14.2M Views',
  },
  {
    id: 'role-pulseframe',
    period: '2023 — 2025',
    title: 'Product Engineer & Creator Lead',
    organization: 'Pulseframe Labs',
    location: 'Remote',
    track: 'Engineering',
    summary:
      'Owned end-to-end product engineering and community launch strategy for a creator analytics SaaS platform from seed to 1,450+ paying teams.',
    highlights: [
      'Built the core analytics dashboard, OAuth social connectors, and tabular reporting engine in Next.js.',
      'Spearheaded the build-in-public content engine that drove 68% of inbound organic signups.',
      'Reduced client dashboard bundle footprint by 48% through server components and custom SVG charts.',
    ],
    tools: ['Next.js', 'PostgreSQL', 'Node.js', 'REST & OAuth APIs', 'SVG Data Viz'],
    impactMetric: '1,450+ Teams Onboarded',
  },
  {
    id: 'role-verve',
    period: '2021 — 2023',
    title: 'Frontend & Design Systems Engineer',
    organization: 'Verve Digital',
    location: 'Remote · UK / NG',
    track: 'Engineering',
    summary:
      'Translated complex editorial and e-commerce concepts into responsive web applications and reusable component foundations.',
    highlights: [
      'Delivered 11 client web builds with median Lighthouse performance scores above 98/100.',
      'Introduced automated accessibility linting and responsive visual snapshots into the agency CI pipeline.',
    ],
    tools: ['React', 'TypeScript', 'CSS Architecture', 'Storybook', 'Playwright'],
    impactMetric: '11 Production Launches',
  },
  {
    id: 'edu-cs',
    period: '2017 — 2021',
    title: 'B.Sc. Computer Science & Digital Media',
    organization: 'Computer Science Honours',
    location: 'Undergraduate Thesis',
    track: 'Education',
    summary:
      'First Class Honours. Focused on human-computer interaction, low-latency visual feedback, and scalable web interfaces.',
    highlights: [
      'Awarded Dean’s List honours for final-year interactive mobile telemetry thesis.',
      'Led student developer workshops on modern React UI engineering and digital product design.',
    ],
    tools: ['Algorithms', 'HCI Research', 'UI Systems', 'Visual Communication'],
    impactMetric: 'First Class Honours',
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Web & App Engineering',
    items: ['TypeScript', 'React 19 & Next.js', 'React Native / Flutter Spec', 'Tailwind CSS', 'Node.js & Express', 'Gemini AI Integration'],
  },
  {
    category: 'Design & Motion',
    items: ['Figma Systems', 'Interactive Prototyping', 'Editorial Typography', 'WCAG Accessibility', '120fps Micro-Interactions', 'Data Visualization'],
  },
  {
    category: 'Social & Creator Growth',
    items: ['Short-Form Direction', 'Retention Analytics', 'Brand Campaign Strategy', 'Community Flywheels', '4K Studio Production', 'Attribution Modeling'],
  },
];

export const ANALYTICS_SERIES: Record<
  TimeframeKey,
  {
    labels: string[];
    reach: number[];
    engagement: number[];
    conversions: number[];
    summary: {
      totalReach: string;
      reachDelta: string;
      avgEngagement: string;
      engagementDelta: string;
      netFollowers: string;
      followersDelta: string;
      attributedClicks: string;
      clicksDelta: string;
    };
  }
> = {
  '30D': {
    labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'],
    reach: [310, 385, 360, 490, 540, 620],
    engagement: [5.4, 5.9, 5.7, 6.4, 6.8, 7.1],
    conversions: [4200, 5100, 4850, 6900, 7400, 8650],
    summary: {
      totalReach: '2.71M',
      reachDelta: '+24.8% vs prior 30d',
      avgEngagement: '6.4%',
      engagementDelta: '+0.9 pts',
      netFollowers: '+14,820',
      followersDelta: '+18.2% velocity',
      attributedClicks: '37,100',
      clicksDelta: '4.3% link CTR',
    },
  },
  '90D': {
    labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    reach: [1120, 1340, 1580, 1490, 1920, 2340],
    engagement: [5.1, 5.5, 6.0, 5.8, 6.5, 6.9],
    conversions: [14800, 18200, 21400, 20100, 27600, 34200],
    summary: {
      totalReach: '9.79M',
      reachDelta: '+41.2% QoQ',
      avgEngagement: '6.1%',
      engagementDelta: '+1.2 pts',
      netFollowers: '+42,600',
      followersDelta: 'Organic share 94%',
      attributedClicks: '136,300',
      clicksDelta: '4.6% link CTR',
    },
  },
  '1Y': {
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    reach: [2850, 3920, 5140, 7480],
    engagement: [4.8, 5.4, 6.0, 6.7],
    conversions: [41200, 58900, 79400, 118500],
    summary: {
      totalReach: '19.39M',
      reachDelta: '+112% YoY',
      avgEngagement: '5.9%',
      engagementDelta: '+1.6 pts',
      netFollowers: '+108,400',
      followersDelta: 'Zero paid boost',
      attributedClicks: '298,000',
      clicksDelta: '4.8% annual CTR',
    },
  },
};

export const PLATFORM_STATS: PlatformStat[] = [
  {
    platform: 'Instagram',
    handle: '@blairtech.dev',
    followers: '78,400',
    growthPct: '+14.2%',
    engagementRate: '6.8%',
    avgReach: '142K / reel',
    shareOfTraffic: 42,
  },
  {
    platform: 'TikTok',
    handle: '@blairtech',
    followers: '64,200',
    growthPct: '+22.6%',
    engagementRate: '7.4%',
    avgReach: '188K / video',
    shareOfTraffic: 31,
  },
  {
    platform: 'YouTube',
    handle: 'Blair Tech Studio',
    followers: '26,900',
    growthPct: '+9.8%',
    engagementRate: '5.2%',
    avgReach: '38K / episode',
    shareOfTraffic: 17,
  },
  {
    platform: 'X & LinkedIn',
    handle: '@blairtech',
    followers: '15,100',
    growthPct: '+11.4%',
    engagementRate: '4.6%',
    avgReach: '24K / thread',
    shareOfTraffic: 10,
  },
];

export const CONTENT_LEDGER: ContentLedgerItem[] = [
  {
    id: 'post-1',
    title: 'Building a 120fps Fintech Terminal with SVG Candlesticks',
    platform: 'Instagram',
    format: 'Reel · 52s',
    published: 'Dec 11, 2026',
    impressions: 412800,
    engagementRate: 7.9,
    saves: 18420,
    linkClicks: 6410,
  },
  {
    id: 'post-2',
    title: 'Shipping 20 Production Web Apps in 2026: Stack & Lessons',
    platform: 'TikTok',
    format: 'Short · 38s',
    published: 'Dec 06, 2026',
    impressions: 589300,
    engagementRate: 8.4,
    saves: 24110,
    linkClicks: 7920,
  },
  {
    id: 'post-3',
    title: 'Tailwind v4 Dark Mode Architecture Without Flash',
    platform: 'YouTube',
    format: 'Deep Dive · 11m',
    published: 'Nov 28, 2026',
    impressions: 94600,
    engagementRate: 6.2,
    saves: 5890,
    linkClicks: 4380,
  },
  {
    id: 'post-4',
    title: 'Designing Hospitality Reservation Flows That Convert',
    platform: 'Instagram',
    format: 'Carousel · 8 slides',
    published: 'Nov 19, 2026',
    impressions: 248900,
    engagementRate: 6.7,
    saves: 11250,
    linkClicks: 5190,
  },
  {
    id: 'post-5',
    title: 'Why 80% of SaaS Dashboards Fail Contrast Audits',
    platform: 'X & LinkedIn',
    format: 'Case Thread',
    published: 'Nov 12, 2026',
    impressions: 132400,
    engagementRate: 5.1,
    saves: 4120,
    linkClicks: 3840,
  },
  {
    id: 'post-6',
    title: 'Offline-First GPS Tracking PWAs for Express Logistics',
    platform: 'TikTok',
    format: 'Build Log · 60s',
    published: 'Nov 03, 2026',
    impressions: 476100,
    engagementRate: 7.6,
    saves: 19340,
    linkClicks: 8110,
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'optimistic-mobile-feeds',
    title: 'Designing Zero-Latency Mobile Feeds with Optimistic UI',
    category: 'Engineering',
    publishedAt: 'Oct 18, 2026',
    readTime: '7 min read',
    excerpt:
      'How decoupling local mutation state from network round-trips turns sluggish React Native feeds into crisp, tactile 120fps experiences.',
    coverImage: '/src/assets/images/blog_architecture_cover_1797518754608.jpg',
    coverAlt: 'Minimalist concrete and glass architectural atrium with sharp geometric daylight shadows',
    codeSnippet: {
      filename: 'useOptimisticBookmark.ts',
      code: `export function useOptimisticBookmark(initialIds: string[]) {
  const [savedIds, setSavedIds] = useState<Set<string>>(() => new Set(initialIds));

  const toggle = async (id: string) => {
    const next = new Set(savedIds);
    const wasSaved = next.has(id);
    wasSaved ? next.delete(id) : next.add(id);
    setSavedIds(next); // Immediate UI commit (<16ms)

    try {
      await api.bookmarks.sync(id, !wasSaved);
    } catch {
      setSavedIds(savedIds); // Deterministic rollback on failure
    }
  };

  return { savedIds, toggle };
}`,
    },
    sections: [
      {
        heading: 'Latency Is Perceived Before It Is Measured',
        paragraphs: [
          'When a user taps a bookmark or filter chip on a mobile device, any pause longer than 100 milliseconds breaks the illusion of direct manipulation. Even a fast 240ms GraphQL round-trip feels hesitant when a button waits for a server acknowledgment before updating its state.',
          'By modeling local state transitions as deterministic optimistic patches—paired with clean rollback handlers—we make every interaction settle within a single 8ms frame budget.',
        ],
      },
      {
        heading: 'Isolate Animations to the Compositor Thread',
        paragraphs: [
          'Never tie layout dimensions like width or margin to gesture scrubbers. Keep transitions strictly on opacity and transform properties so the GPU compositor owns the motion curve even while JavaScript parses incoming payloads.',
        ],
      },
    ],
    keyTakeaways: [
      'Commit optimistic state locally before dispatching network requests.',
      'Always keep an immutable snapshot for deterministic error rollback.',
      'Restrict scroll and hover feedback strictly to transform and opacity.',
    ],
  },
  {
    id: 'technical-storytelling-audience',
    title: 'How Technical Storytelling Built an 184K Developer Audience',
    category: 'Creator Strategy',
    publishedAt: 'Sep 24, 2026',
    readTime: '6 min read',
    excerpt:
      'Lessons from four years of translating complex software engineering sprints into concise, high-retention visual stories for builders and brands.',
    coverAlt: 'Editorial typography composition on technical storytelling',
    sections: [
      {
        heading: 'Lead with the Tension, Not the Tech Stack',
        paragraphs: [
          'Developers rarely pause scrolling for a list of package names. They pause when you frame a concrete tension: why a chart dropped frames at 10,000 points, or how a single CSS specificity bug broke dark mode across 40 screens.',
          'Start every short-form video or technical thread by showing the broken state side-by-side with the fixed outcome inside the first three seconds.',
        ],
      },
      {
        heading: 'Treat Content Calendars Like Product Sprints',
        paragraphs: [
          'Instead of chasing daily trends, organize content into focused two-week themes tied directly to active engineering work. Every shipped feature becomes three natural artifacts: an architectural breakdown, a 45-second studio reel, and a reusable code snippet.',
        ],
      },
    ],
    keyTakeaways: [
      'Anchor every video hook around a real engineering constraint and visible outcome.',
      'Repurpose active shipping work rather than fabricating detached content.',
      'Measure saves and link-throughs over passive view counts.',
    ],
  },
  {
    id: 'monochrome-contrast-math',
    title: 'Monochrome Design Systems: Contrast Math in Light & Dark Modes',
    category: 'Design Systems',
    publishedAt: 'Aug 12, 2026',
    readTime: '8 min read',
    excerpt:
      'Why true monochrome interfaces require disciplined surface elevation steps, optical weight adjustments, and strict 60-30-10 accent restraint.',
    coverAlt: 'Monochrome design system contrast ratio geometry',
    codeSnippet: {
      filename: 'tokens.css',
      code: `@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

:root {
  --surface-canvas: #fafafa;
  --surface-card: #ffffff;
  --border-hairline: #e4e4e7;
  --accent-primary: #2563eb;
}`,
    },
    sections: [
      {
        heading: 'Avoid the Split-Brain Surface Trap',
        paragraphs: [
          'When retrofitting dark mode onto crisp light interfaces, teams often invert background colors globally without adjusting border luminance. In light mode, a 7% luminance step separates a card from its canvas; in dark mode, you need up to 10–12% plus a hairline border to keep structural hierarchy legible.',
        ],
      },
      {
        heading: 'Reserving 10% for High-Intent Cobalt',
        paragraphs: [
          'Monochrome systems fail when every link, badge, and divider competes for attention. Keep 90% of the canvas strictly neutral zinc and reserve your single accent hue exclusively for primary calls to action and active states.',
        ],
      },
    ],
    keyTakeaways: [
      'Bind Tailwind v4 dark utilities to explicit .dark class selectors.',
      'Use hairline borders instead of heavy drop shadows in dark mode.',
      'Compensate light-on-dark typography with slightly wider letter-spacing.',
    ],
  },
  {
    id: 'retention-curves-first-three-seconds',
    title: 'Short-Form Retention Curves: Engineering the First Three Seconds',
    category: 'Social Analytics',
    publishedAt: 'Jul 05, 2026',
    readTime: '5 min read',
    excerpt:
      'Auditing frame-by-frame drop-off telemetry across 120 brand reels to identify what keeps technical and design audiences watching.',
    coverAlt: 'Video retention curve telemetry grid',
    sections: [
      {
        heading: 'Cut the Throat-Clearing Intro',
        paragraphs: [
          'Across 120 audited videos, intros starting with "Hey guys, today I want to show you..." lost 44% of viewers before second 2.5. Replacing spoken throat-clearing with an immediate visual state transition lifted 3-second hold rates from 56% to 81%.',
        ],
      },
      {
        heading: 'Audio Pacing & Visual Pattern Interrupts',
        paragraphs: [
          'Every 4 to 6 seconds should introduce a deliberate visual shift—moving from studio camera framing to a crisp screen capture, terminal diff, or annotated UI spec.',
        ],
      },
    ],
    keyTakeaways: [
      'Eliminate verbal preambles; open directly on the visual subject.',
      'Alternate framing every 4–6 seconds to sustain attention naturally.',
      'Track 3-second hold rate alongside total saves per 1,000 impressions.',
    ],
  },
];
