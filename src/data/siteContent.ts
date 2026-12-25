export type ServicePillarKey = 'design' | 'develop' | 'manage-grow';

export type BrandGlyphName =
  | 'convergePeak'
  | 'twinArcs'
  | 'concaveDiamond'
  | 'mirrorArcs'
  | 'arcArrow'
  | 'openRing'
  | 'nodePerson'
  | 'quarterGrid'
  | 'growthArcs'
  | 'orbitNodes'
  | 'shieldArc'
  | 'cornerBrackets';

export interface IndividualService {
  id: string;
  number: string;
  title: string;
  shortIntro: string;
  description: string;
  capabilities: string[];
  benefits: string[];
  glyph: BrandGlyphName;
  visualVariant: 'arc-grid' | 'concentric' | 'signal' | 'modules' | 'flow';
}

export interface ServicePillar {
  key: ServicePillarKey;
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  cardDescription: string;
  cardCta: string;
  menuCta: string;
  heroHeadline: string;
  heroSupporting: string;
  introHeading: string;
  introBody: string;
  glyph: BrandGlyphName;
  services: IndividualService[];
  process: { step: string; title: string; description: string }[];
  benefits: { title: string; description: string; glyph: BrandGlyphName }[];
  faqs: { question: string; answer: string }[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  clientLabel: string;
  industry: string;
  category:
    | 'Branding'
    | 'Website Design'
    | 'UI/UX Design'
    | 'Web Development'
    | 'App Development'
    | 'Digital Solutions';
  pillar: ServicePillarKey;
  servicesProvided: string[];
  year: string;
  shortDescription: string;
  image?: string;
  patternVariant?: 'navy-arcs' | 'blue-lattice' | 'slate-modules';
  featuredSpan?: 'wide' | 'standard';
  isPlaceholder: boolean;
  metrics?: { value: string; label: string }[];
  overview: string;
  challenge: string;
  researchStrategy: string;
  designApproach: string;
  developmentProcess: string;
  finalSolution: string;
  resultsNote: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  category:
    | 'Design'
    | 'Technology'
    | 'Business'
    | 'Branding'
    | 'Development'
    | 'Digital Growth';
  date: string;
  readingTime: string;
  author: string;
  authorRole: string;
  excerpt: string;
  image?: string;
  patternVariant?: 'navy-arcs' | 'blue-lattice' | 'slate-modules';
  featured?: boolean;
  isPlaceholder: boolean;
  sections: { heading: string; body: string }[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  designation: string;
  companyName: string;
  portrait?: string;
  isPlaceholder: boolean;
}

export interface CareerRole {
  id: string;
  title: string;
  department: string;
  experience: string;
  employmentType: string;
  location: string;
  summary: string;
  isPlaceholder: boolean;
}

export const SITE_CONFIG = {
  companyName: 'Quote in Code',
  tagline: 'We Design. We Develop. We Manage. We Grow.',
  logoSrc: '/assets/aistudio/quote_in_code_logo_8ac2fdcf.png',
  // Editable contact placeholders — replace with verified company contact details
  contact: {
    email: 'hello@quoteincode.com',
    careersEmail: 'careers@quoteincode.com',
    phone: '+1 (000) 000-0000',
    address: 'Office Address Placeholder, City, Country',
    hours: 'Mon – Fri, 9:00 AM – 6:00 PM',
  },
  socialLinks: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Facebook', href: 'https://www.facebook.com/' },
    { label: 'X (Twitter)', href: 'https://x.com/' },
  ],
  // Configurable session popup: switch triggerMode to 'submissions' to open after submissionThreshold successful inquiries
  popup: {
    triggerMode: 'dwell' as 'dwell' | 'submissions',
    dwellDelayMs: 15000,
    submissionThreshold: 15,
    headline: 'Planning Your Next Digital Move?',
    body: 'Share a quick overview of what you are building and our team will prepare a clear scope, timeline, and next steps.',
    ctaLabel: 'Start a Project',
    ctaTo: '/contact',
  },
};

// Reference design stats — replace values with verified company figures when ready
export const HOME_STATS: {
  id: string;
  value: string;
  label: string;
  description: string;
  glyph: BrandGlyphName;
}[] = [
  {
    id: 'clients',
    value: '50+',
    label: 'Clients Served',
    description: 'Clients Served Building lasting partnerships through work.',
    glyph: 'convergePeak',
  },
  {
    id: 'projects',
    value: '100+',
    label: 'Projects Delivered',
    description: 'Projects Delivered Turning business requirements into reality.',
    glyph: 'twinArcs',
  },
  {
    id: 'experts',
    value: '15+',
    label: 'Skilled Engineers',
    description: 'Skilled engineers building reliable, scalable digital solutions.',
    glyph: 'concaveDiamond',
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    key: 'design',
    slug: 'design',
    path: '/services/design',
    title: 'Design',
    shortTitle: 'Design',
    cardDescription:
      'We create meaningful identities and intuitive digital experiences that connect brands with people.',
    cardCta: 'Explore Design',
    menuCta: 'Explore Design Services',
    heroHeadline: 'Design That Gives Your Brand a Distinct Identity.',
    heroSupporting:
      'We create meaningful brand identities and digital experiences that combine creativity, clarity, and purpose.',
    introHeading: 'Strategic design systems built for clarity and lasting recognition.',
    introBody:
      'Every visual decision serves a business objective. From foundational brand marks to complex product interfaces, we design cohesive systems that feel unmistakable across every customer touchpoint.',
    glyph: 'openRing',
    services: [
      {
        id: 'logo-design',
        number: '01',
        title: 'Logo Design',
        shortIntro: 'Distinctive symbols anchored in strategy, proportion, and recall.',
        description:
          'We begin with logo strategy and competitive positioning before exploring geometric symbol concepts, custom wordmarks, and balanced lockups. Every mark is refined for legibility from app icons to architectural signage.',
        capabilities: [
          'Logo strategy and positioning',
          'Conceptualization and symbol development',
          'Custom typography and wordmark refinement',
          'Responsive lockups and clear-space rules',
          'Final production logo systems',
        ],
        benefits: [
          'Scales cleanly across digital interfaces and print collateral.',
          'Creates immediate visual differentiation in crowded categories.',
          'Delivered with clear usage rules for internal teams.',
        ],
        glyph: 'convergePeak',
        visualVariant: 'concentric',
      },
      {
        id: 'brand-design',
        number: '02',
        title: 'Brand Design',
        shortIntro: 'Complete visual languages that keep every touchpoint aligned.',
        description:
          'A strong brand goes well beyond a logo. We build cohesive visual identity systems covering color palettes, typographic hierarchy, modular geometric patterns, layout grids, and practical brand guidelines.',
        capabilities: [
          'Comprehensive brand identity systems',
          'Color palette and typography architecture',
          'Custom iconography and pattern systems',
          'Brand guidelines documentation',
          'Stationery, pitch decks, and digital applications',
        ],
        benefits: [
          'Reduces guesswork when launching new campaigns or pages.',
          'Builds trust through visual consistency across channels.',
          'Equips marketing and product teams with reusable assets.',
        ],
        glyph: 'quarterGrid',
        visualVariant: 'arc-grid',
      },
      {
        id: 'ui-ux-design',
        number: '03',
        title: 'UI/UX Design',
        shortIntro: 'Research-informed interfaces crafted for effortless usability.',
        description:
          'We translate complex business workflows into calm, intuitive interfaces. Our process pairs user research, information architecture, and wireframing with polished interface design, interactive prototypes, and scalable design systems.',
        capabilities: [
          'User research and journey mapping',
          'Information architecture and user flows',
          'Low- and high-fidelity wireframing',
          'Responsive interface design and prototyping',
          'Component libraries and Figma design systems',
        ],
        benefits: [
          'Reduces friction across onboarding, checkout, and core tasks.',
          'Validates product decisions before engineering effort begins.',
          'Accelerates handoff with documented, reusable UI components.',
        ],
        glyph: 'mirrorArcs',
        visualVariant: 'modules',
      },
      {
        id: 'graphic-design',
        number: '04',
        title: 'Graphic Design',
        shortIntro: 'Editorial marketing assets designed to communicate with precision.',
        description:
          'From campaign visuals and social media templates to investor presentations and digital collateral, we craft sharp graphic assets that preserve your brand voice across every format and screen size.',
        capabilities: [
          'Marketing and campaign creatives',
          'Social media visual systems and templates',
          'Digital banners, ebooks, and report layouts',
          'Executive and sales presentations',
          'Print-ready promotional materials',
        ],
        benefits: [
          'Maintains agency-grade polish across day-to-day marketing.',
          'Adapts smoothly across print, web, and social dimensions.',
          'Speeds up campaign execution with structured templates.',
        ],
        glyph: 'twinArcs',
        visualVariant: 'signal',
      },
      {
        id: 'creative-design',
        number: '05',
        title: 'Creative Design',
        shortIntro: 'Original visual direction for launches and standout brand moments.',
        description:
          'When a launch or campaign demands fresh visual storytelling, we step in with art direction, concept development, and integrated creative systems that unite digital media, editorial design, and interactive moments.',
        capabilities: [
          'Creative direction and art direction',
          'Launch campaign visual concepts',
          'Editorial storytelling and lookbooks',
          'Custom geometric brand illustrations',
          'Interactive brand experience concepts',
        ],
        benefits: [
          'Elevates major announcements and product launches.',
          'Unifies imagery, typography, and motion around one idea.',
          'Helps brands stand apart without sacrificing clarity.',
        ],
        glyph: 'concaveDiamond',
        visualVariant: 'flow',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Discovery & Research',
        description: 'We study your business goals, audience expectations, and competitive landscape.',
      },
      {
        step: '02',
        title: 'Direction & Concepts',
        description: 'We establish visual territories, information architecture, and foundational geometry.',
      },
      {
        step: '03',
        title: 'System & Craft',
        description: 'We refine interfaces, identity elements, and prototypes through collaborative reviews.',
      },
      {
        step: '04',
        title: 'Handoff & Guidelines',
        description: 'We deliver organized source files, component specs, and clear usage documentation.',
      },
    ],
    benefits: [
      {
        title: 'Design Connected to Engineering',
        description: 'Every layout and component is shaped with real technical implementation in mind.',
        glyph: 'twinArcs',
      },
      {
        title: 'Modular Brand Systems',
        description: 'Reusable grids, icons, and tokens let your identity grow cleanly over time.',
        glyph: 'quarterGrid',
      },
      {
        title: 'Clarity Over Decoration',
        description: 'We remove visual clutter so your message and product stand out immediately.',
        glyph: 'openRing',
      },
    ],
    faqs: [
      {
        question: 'Can we start with just a logo or UI/UX audit?',
        answer:
          'Yes. You can engage us for a focused deliverable such as logo design, a landing page concept, or a product UX audit, and expand into a full system later.',
      },
      {
        question: 'What files are delivered at the end of a branding project?',
        answer:
          'You receive editable vector files (SVG, AI, PDF), web-ready raster exports (PNG), typography and color specs, and a structured brand guidelines document.',
      },
      {
        question: 'Do you hand off designs ready for our developers?',
        answer:
          'Yes. UI/UX deliverables include organized Figma libraries, spacing tokens, responsive breakpoints, interaction notes, and developer walkthroughs.',
      },
    ],
  },
  {
    key: 'develop',
    slug: 'develop',
    path: '/services/develop',
    title: 'Develop',
    shortTitle: 'Develop',
    cardDescription:
      'We transform ideas into powerful, scalable digital products and technology solutions.',
    cardCta: 'Explore Development',
    menuCta: 'Explore Development Services',
    heroHeadline: 'Powerful Technology. Built Around Your Business.',
    heroSupporting:
      'We develop reliable, scalable, and user-focused digital solutions that turn business ideas into reality.',
    introHeading: 'Engineering tailored to real workflows, performance, and longevity.',
    introBody:
      'Clean architecture prevents costly rewrites. Whether building a flagship marketing platform, mobile product, or custom operational system, we engineer maintainable software built to grow alongside your organization.',
    glyph: 'mirrorArcs',
    services: [
      {
        id: 'website-development',
        number: '01',
        title: 'Website Development',
        shortIntro: 'Fast, responsive websites engineered for clarity and conversion.',
        description:
          'We design and engineer custom corporate websites, marketing platforms, and campaign landing pages focused on speed, clean semantics, accessibility, SEO structure, and straightforward content updates.',
        capabilities: [
          'Corporate and multi-page business websites',
          'High-converting product and campaign landing pages',
          'Responsive mobile-first frontends',
          'CMS-ready structured content architectures',
          'Performance, accessibility, and SEO foundations',
        ],
        benefits: [
          'Loads rapidly across desktop and mobile connections.',
          'Makes content updates manageable for non-technical teams.',
          'Creates a credible first impression with prospects and partners.',
        ],
        glyph: 'arcArrow',
        visualVariant: 'arc-grid',
      },
      {
        id: 'app-development',
        number: '02',
        title: 'App Development',
        shortIntro: 'Thoughtful mobile applications built for dependable daily use.',
        description:
          'From customer-facing products to field-service tools, we handle mobile architecture, UI implementation, API integration, testing, and store release readiness across relevant iOS and Android platforms.',
        capabilities: [
          'Cross-platform and native mobile development',
          'Intuitive mobile interface implementation',
          'Backend API and third-party service integration',
          'Offline resilience and performance optimization',
          'QA testing and deployment support',
        ],
        benefits: [
          'Keeps experiences smooth across varied screen sizes and devices.',
          'Simplifies maintenance through clean, modular codebases.',
          'Connects seamlessly with existing business tools and data.',
        ],
        glyph: 'openRing',
        visualVariant: 'modules',
      },
      {
        id: 'web-app-development',
        number: '03',
        title: 'Web App Development',
        shortIntro: 'Custom portals, dashboards, and interactive digital platforms.',
        description:
          'When off-the-shelf software limits your process, we build custom web applications—client portals, internal dashboards, booking systems, and collaborative platforms engineered for security and speed.',
        capabilities: [
          'Custom SaaS and customer-facing web platforms',
          'Executive dashboards and reporting interfaces',
          'Role-based access control and authentication flows',
          'REST and webhook API integrations',
          'Cloud deployment and monitoring readiness',
        ],
        benefits: [
          'Streamlines complex operations into clear web workflows.',
          'Scales smoothly as user volume and data grow.',
          'Reduces reliance on fragmented spreadsheets and manual steps.',
        ],
        glyph: 'quarterGrid',
        visualVariant: 'concentric',
      },
      {
        id: 'crm-development',
        number: '04',
        title: 'CRM Development',
        shortIntro: 'Tailored relationship workflows that keep pipelines moving.',
        description:
          'We craft custom CRM modules and workflow automations shaped around how your sales and service teams actually operate—centralizing lead tracking, follow-ups, account history, and pipeline visibility.',
        capabilities: [
          'Custom lead and pipeline management systems',
          'Automated follow-up rules and notifications',
          'Customer profile and communication timelines',
          'Form, email, and third-party tool integrations',
          'Pipeline reporting and activity dashboards',
        ],
        benefits: [
          'Eliminates missed leads and duplicated manual entry.',
          'Gives leadership clear visibility across active opportunities.',
          'Adapts precisely to your team’s sales stages and permissions.',
        ],
        glyph: 'nodePerson',
        visualVariant: 'signal',
      },
      {
        id: 'erp-solutions',
        number: '05',
        title: 'ERP Solutions',
        shortIntro: 'Connected operational systems built to unify business data.',
        description:
          'We design and integrate enterprise resource planning workflows connecting inventory, procurement, billing, HR processes, and executive reporting into one dependable operational foundation.',
        capabilities: [
          'Custom business process modeling and modules',
          'Inventory, invoicing, and operations workflows',
          'Cross-system API and legacy software integrations',
          'Audit trails and role-based data governance',
          'Phased migration and team onboarding support',
        ],
        benefits: [
          'Brings disconnected departments onto one reliable data layer.',
          'Cuts repetitive reconciliation and reporting delays.',
          'Rolls out incrementally to minimize operational disruption.',
        ],
        glyph: 'shieldArc',
        visualVariant: 'flow',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Architecture & Scoping',
        description: 'We map technical requirements, integrations, data structures, and milestones.',
      },
      {
        step: '02',
        title: 'Iterative Builds',
        description: 'Features are delivered in clear, testable sprints with transparent progress reviews.',
      },
      {
        step: '03',
        title: 'Quality & Security Testing',
        description: 'We validate responsiveness, edge cases, input security, and load reliability.',
      },
      {
        step: '04',
        title: 'Launch & Handover',
        description: 'We deploy smoothly, document the system, and support ongoing iteration.',
      },
    ],
    benefits: [
      {
        title: 'Built for Maintainability',
        description: 'Readable, well-typed codebases keep future feature additions predictable.',
        glyph: 'shieldArc',
      },
      {
        title: 'End-to-End Integration',
        description: 'Frontends, APIs, forms, and third-party tools are wired together cleanly.',
        glyph: 'orbitNodes',
      },
      {
        title: 'Practical Scalability',
        description: 'We choose proven technology that supports growth without unnecessary complexity.',
        glyph: 'arcArrow',
      },
    ],
    faqs: [
      {
        question: 'Can you integrate with our existing software or APIs?',
        answer:
          'Yes. We routinely integrate new websites and custom platforms with existing CRMs, payment processors, ERPs, analytics suites, and internal APIs.',
      },
      {
        question: 'How do you handle testing and quality assurance?',
        answer:
          'Every build goes through structured functional checks, responsive viewport verification, input validation testing, and accessibility reviews before launch.',
      },
      {
        question: 'Do we own the source code once the project completes?',
        answer:
          'Yes. Upon project completion and final settlement, full ownership of custom code and deliverables transfers directly to your organization.',
      },
    ],
  },
  {
    key: 'manage-grow',
    slug: 'manage-grow',
    path: '/services/manage-grow',
    title: 'Manage & Grow',
    shortTitle: 'Manage & Grow',
    cardDescription:
      'We manage, optimize, and grow your digital presence to help your business perform better.',
    cardCta: 'Explore Growth',
    menuCta: 'Explore Growth Services',
    heroHeadline: 'Beyond Launch. We Help Your Business Grow.',
    heroSupporting:
      'From managing digital operations to improving visibility and engagement, we help your business keep moving forward.',
    introHeading: 'Long-term stewardship that turns launched products into sustained momentum.',
    introBody:
      'Launching a website or product is the starting line, not the finish. We coordinate delivery, strengthen organic search visibility, run focused digital campaigns, and keep your social presence active and aligned.',
    glyph: 'growthArcs',
    services: [
      {
        id: 'project-management',
        number: '01',
        title: 'Project Management',
        shortIntro: 'Structured execution that keeps timelines, teams, and quality aligned.',
        description:
          'Complex initiatives succeed with steady coordination. We oversee planning, milestone tracking, stakeholder alignment, risk mitigation, and cross-functional delivery across design and engineering streams.',
        capabilities: [
          'Roadmap planning and milestone scheduling',
          'Cross-team design and engineering coordination',
          'Transparent status reporting and review cadences',
          'Scope, dependency, and risk management',
          'Launch readiness and post-release follow-through',
        ],
        benefits: [
          'Keeps stakeholders informed without endless meeting overhead.',
          'Prevents surprises by surfacing blockers early.',
          'Bridges creative ambition with practical delivery deadlines.',
        ],
        glyph: 'cornerBrackets',
        visualVariant: 'modules',
      },
      {
        id: 'seo',
        number: '02',
        title: 'SEO',
        shortIntro: 'Foundational search optimization built for durable organic visibility.',
        description:
          'We combine technical site health, semantic page architecture, on-page optimization, and purposeful content planning so qualified customers discover your business organically over time.',
        capabilities: [
          'Technical SEO audits and crawlability improvements',
          'Site speed, Core Web Vitals, and mobile readiness',
          'On-page metadata, headings, and internal linking',
          'Keyword and search-intent content planning',
          'Search performance tracking and iterative refinements',
        ],
        benefits: [
          'Builds compounding visibility rather than relying solely on paid spend.',
          'Improves overall clarity and usability for both visitors and search engines.',
          'Aligns content topics directly with customer buying questions.',
        ],
        glyph: 'growthArcs',
        visualVariant: 'flow',
      },
      {
        id: 'digital-marketing',
        number: '03',
        title: 'Digital Marketing',
        shortIntro: 'Focused online campaigns tailored to measurable business outcomes.',
        description:
          'We plan and execute practical digital campaigns spanning search, social, content, and landing page conversion—focusing on clear messaging and disciplined measurement instead of vanity metrics.',
        capabilities: [
          'Digital channel strategy and campaign planning',
          'Performance marketing setup and optimization',
          'Conversion-focused landing page alignment',
          'Audience segmentation and messaging frameworks',
          'Clear monthly reporting and next-step recommendations',
        ],
        benefits: [
          'Connects campaign creative directly to landing experiences.',
          'Keeps budgets focused on channels showing real engagement.',
          'Provides clear visibility into what is working and why.',
        ],
        glyph: 'orbitNodes',
        visualVariant: 'signal',
      },
      {
        id: 'social-media-management',
        number: '04',
        title: 'Social Media Management',
        shortIntro: 'Consistent visual presence and meaningful audience engagement.',
        description:
          'We maintain a thoughtful, recognizable voice across your active social channels through content planning, brand-aligned creative assets, publishing schedules, and community engagement.',
        capabilities: [
          'Social media strategy and channel positioning',
          'Monthly editorial calendars and content planning',
          'Brand-consistent graphic and copy production',
          'Scheduled publishing and platform formatting',
          'Community monitoring and audience engagement',
        ],
        benefits: [
          'Keeps your brand active and reliable between major launches.',
          'Reuses consistent design grammar across feeds and stories.',
          'Saves internal team bandwidth while maintaining quality.',
        ],
        glyph: 'nodePerson',
        visualVariant: 'arc-grid',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Baseline Audit',
        description: 'We review current operations, search visibility, content, and audience touchpoints.',
      },
      {
        step: '02',
        title: 'Prioritized Plan',
        description: 'We align clear goals, calendars, and deliverables around realistic timelines.',
      },
      {
        step: '03',
        title: 'Consistent Execution',
        description: 'Designers, strategists, and engineers ship improvements on a steady rhythm.',
      },
      {
        step: '04',
        title: 'Review & Refine',
        description: 'We evaluate real performance signals and adjust priorities each cycle.',
      },
    ],
    benefits: [
      {
        title: 'Continuous Momentum',
        description: 'Your digital presence stays current, secure, and aligned with business changes.',
        glyph: 'growthArcs',
      },
      {
        title: 'Unified Team Context',
        description: 'The same team supporting your site can design and ship updates without friction.',
        glyph: 'mirrorArcs',
      },
      {
        title: 'Clear Reporting',
        description: 'Straightforward updates focus on progress, insights, and actionable next steps.',
        glyph: 'concaveDiamond',
      },
    ],
    faqs: [
      {
        question: 'Do we need to have built our website with Quote in Code to use Manage & Grow?',
        answer:
          'Not at all. We regularly audit, manage, optimize, and support existing websites, products, and marketing channels built by other teams.',
      },
      {
        question: 'Can you tailor a monthly support plan to our team size?',
        answer:
          'Yes. Engagements can focus on a single capability like SEO or project management, or combine several areas under one coordinated retainer.',
      },
      {
        question: 'How soon do SEO and growth efforts show results?',
        answer:
          'Technical fixes and campaign improvements can be measured quickly, while compounding organic search gains typically build steadily over several months of consistent work.',
      },
    ],
  },
];

export const ALL_INDIVIDUAL_SERVICES = SERVICE_PILLARS.flatMap((pillar) =>
  pillar.services.map((service) => ({
    ...service,
    pillarKey: pillar.key,
    pillarTitle: pillar.title,
    href: `${pillar.path}#${service.id}`,
  }))
);

// Editable sample case studies — replace with verified client work and metrics before launch
export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'sample-brand-identity-system',
    title: 'Sample Brand Identity & Guidelines System',
    clientLabel: '[Client Name — Placeholder]',
    industry: 'B2B Technology',
    category: 'Branding',
    pillar: 'design',
    servicesProvided: ['Logo Design', 'Brand Design', 'Graphic Design'],
    year: 'Editable Sample',
    shortDescription:
      'Placeholder case study demonstrating a modular identity system, color guidelines, and stationery applications.',
    image: '/src/assets/images/work_brand_identity_1798029231277.jpg',
    featuredSpan: 'wide',
    isPlaceholder: true,
    metrics: [
      { value: '12+', label: 'Brand Assets' },
      { value: '1', label: 'Unified System' },
      { value: '100%', label: 'Vector Ready' },
    ],
    overview:
      'This editable case study outlines how Quote in Code documents brand strategy, visual identity design, and multi-channel rollout for growing organizations. Replace this text with approved client details.',
    challenge:
      '[Insert business challenge: e.g., fragmented visual assets across sales decks, website pages, and partner materials limiting brand recognition.]',
    researchStrategy:
      '[Insert research & strategy summary: stakeholder interviews, positioning audit, and typographic/geometric direction chosen to clarify market presence.]',
    designApproach:
      'Built around disciplined Swiss grids, balanced typography, and a focused primary blue and deep navy palette with clear guidelines for digital and print use.',
    developmentProcess:
      'Delivered structured digital asset kits, SVG mark libraries, and web-ready CSS token references to support smooth engineering handoff.',
    finalSolution:
      'A unified brand system encompassing primary and responsive logos, stationery templates, presentation decks, and practical usage documentation.',
    resultsNote:
      'No verified client metrics supplied yet. Add approved qualitative feedback or verified outcomes here once the project is published.',
  },
  {
    slug: 'sample-corporate-web-platform',
    title: 'Sample Corporate Website Redesign',
    clientLabel: '[Client Name — Placeholder]',
    industry: 'Professional Services',
    category: 'Website Design',
    pillar: 'develop',
    servicesProvided: ['UI/UX Design', 'Website Development', 'SEO'],
    year: 'Editable Sample',
    shortDescription:
      'Placeholder case study showcasing an editorial multi-page corporate website engineered for clarity and speed.',
    image: '/src/assets/images/work_web_platform_1798029229523.jpg',
    featuredSpan: 'standard',
    isPlaceholder: true,
    metrics: [
      { value: '10+', label: 'Key Pages' },
      { value: 'A+', label: 'Mobile Ready' },
      { value: '3×', label: 'Clearer Flows' },
    ],
    overview:
      'An editable template illustrating how strategy, clean page hierarchy, and modern frontend engineering come together in a corporate website engagement.',
    challenge:
      '[Insert business challenge: e.g., outdated navigation, unclear service structure, and poor mobile responsiveness reducing qualified inquiries.]',
    researchStrategy:
      '[Insert research & strategy summary: content inventory, sitemap restructuring, and conversion path simplification.]',
    designApproach:
      'Editorial typography, generous whitespace, and structured service pages allow visitors to understand offerings and reach the inquiry form effortlessly.',
    developmentProcess:
      'Implemented semantic responsive layouts, accessible dropdown navigation, optimized assets, and a validated server-side inquiry endpoint.',
    finalSolution:
      'A fast, multi-page corporate website with dedicated service landing pages, structured project showcases, and an easy-to-edit content model.',
    resultsNote:
      'No verified performance metrics supplied yet. Insert approved post-launch analytics here when available.',
  },
  {
    slug: 'sample-mobile-product-experience',
    title: 'Making Every Journey Shared',
    clientLabel: 'Express Gaadi (Reference Sample)',
    industry: 'Mobility & Transport',
    category: 'App Development',
    pillar: 'develop',
    servicesProvided: ['UI/UX Design', 'App Development', 'Project Management'],
    year: 'Editable Sample',
    shortDescription:
      'Express Gaadi connects drivers and passengers travelling in the same direction, making intercity travel more accessible.',
    image: '/src/assets/images/work_mobile_app_1798029230393.jpg',
    featuredSpan: 'standard',
    isPlaceholder: true,
    metrics: [
      { value: '10k+', label: 'App Downloads' },
      { value: '8k+', label: 'Registered Users' },
      { value: '4k+', label: 'Total Rides' },
    ],
    overview:
      'Editable sample demonstrating mobile product design and implementation connecting drivers and passengers for streamlined intercity travel.',
    challenge:
      '[Insert business challenge: e.g., commuters lacking a trustworthy, simple mobile experience to coordinate shared intercity journeys.]',
    researchStrategy:
      '[Insert research & strategy summary: rider interviews, quick-booking ergonomics, and trust-first verification flows.]',
    designApproach:
      'High-contrast light-mode layouts with clear trip cards, concise labels, and single-thumb navigation patterns.',
    developmentProcess:
      'Structured component architecture connecting mobile screens to validated API endpoints with clear loading and error handling.',
    finalSolution:
      'A cohesive mobile application template enabling clear trip discovery, rider profiles, and seamless booking.',
    resultsNote:
      'Reference metrics shown from design mockup — confirm and update with verified production analytics prior to final launch.',
  },
  {
    slug: 'sample-enterprise-workflow-dashboard',
    title: 'Sample CRM & Operations Platform',
    clientLabel: '[Client Name — Placeholder]',
    industry: 'Enterprise Software',
    category: 'Web Development',
    pillar: 'develop',
    servicesProvided: ['Web App Development', 'CRM Development', 'ERP Solutions'],
    year: 'Editable Sample',
    shortDescription:
      'Placeholder case study highlighting a unified internal dashboard for pipeline management and deployment visibility.',
    image: '/src/assets/images/work_enterprise_system_1798029232427.jpg',
    featuredSpan: 'wide',
    isPlaceholder: true,
    metrics: [
      { value: '5+', label: 'Core Modules' },
      { value: '24/7', label: 'Live Visibility' },
      { value: '100%', label: 'Role-Based' },
    ],
    overview:
      'Editable sample presenting how Quote in Code documents custom internal software, dashboards, and integrated workflow platforms.',
    challenge:
      '[Insert business challenge: e.g., teams switching across disconnected tools to track project delivery, customer accounts, and alerts.]',
    researchStrategy:
      '[Insert research & strategy summary: workflow mapping, permission matrix definition, and data integration architecture.]',
    designApproach:
      'Calm modular card hierarchy, tabular numeric alignment, and restrained blue/navy visual signals keep dense information readable.',
    developmentProcess:
      'API-driven frontend architecture with validated form workflows, role-based access rules, and clean state management.',
    finalSolution:
      'A centralized web application template supporting clear account tracking, operational visibility, and future module expansion.',
    resultsNote:
      'No verified efficiency metrics supplied yet. Replace with measured client results when available.',
  },
  {
    slug: 'sample-product-design-system',
    title: 'Sample UI/UX Design System',
    clientLabel: '[Client Name — Placeholder]',
    industry: 'Digital Product',
    category: 'UI/UX Design',
    pillar: 'design',
    servicesProvided: ['UI/UX Design', 'Creative Design'],
    year: 'Editable Sample',
    shortDescription:
      'Placeholder case study illustrating reusable components, accessibility tokens, and cross-platform interface specs.',
    patternVariant: 'blue-lattice',
    featuredSpan: 'standard',
    isPlaceholder: true,
    overview:
      'Editable sample illustrating a scalable design system crafted to keep designers and engineers working from a single source of truth.',
    challenge:
      '[Insert business challenge: e.g., inconsistent components across product pages slowing down feature releases and increasing QA rework.]',
    researchStrategy:
      '[Insert research & strategy summary: interface audit, token consolidation, and accessibility contrast review.]',
    designApproach:
      'Established consistent typography scales, spacing grids, modular states, and reusable form/navigation primitives.',
    developmentProcess:
      'Mirrored design tokens directly in CSS variables and modular frontend components with documented interaction guidelines.',
    finalSolution:
      'A shared visual language ready to accelerate new pages and product features across future sprints.',
    resultsNote:
      'No verified velocity metrics supplied yet. Replace with real team outcomes once available.',
  },
  {
    slug: 'sample-digital-growth-program',
    title: 'Sample Search & Content Growth Program',
    clientLabel: '[Client Name — Placeholder]',
    industry: 'Multi-Channel Retail',
    category: 'Digital Solutions',
    pillar: 'manage-grow',
    servicesProvided: ['SEO', 'Digital Marketing', 'Social Media Management'],
    year: 'Editable Sample',
    shortDescription:
      'Placeholder case study representing ongoing technical SEO, campaign coordination, and brand-aligned content.',
    patternVariant: 'navy-arcs',
    featuredSpan: 'standard',
    isPlaceholder: true,
    overview:
      'Editable sample capturing how ongoing management, search optimization, and content planning work together after launch.',
    challenge:
      '[Insert business challenge: e.g., inconsistent publishing cadence, unoptimized landing pages, and fragmented campaign messaging.]',
    researchStrategy:
      '[Insert research & strategy summary: technical SEO audit, audience intent mapping, and quarterly editorial calendar planning.]',
    designApproach:
      'Created repeatable campaign and social graphic templates anchored in consistent brand typography and geometric motifs.',
    developmentProcess:
      'Resolved semantic markup, metadata templates, page performance bottlenecks, and clear conversion tracking events.',
    finalSolution:
      'A coordinated ongoing growth program aligning search health, creative production, and transparent reporting.',
    resultsNote:
      'No verified traffic or conversion figures supplied yet. Add approved client metrics here prior to launch.',
  },
];

export const VALUE_PROPOSITIONS: {
  number: string;
  title: string;
  description: string;
  glyph: BrandGlyphName;
}[] = [
  {
    number: '01',
    title: 'One Partner, Complete Solutions',
    description:
      'Design, development, and management working together under one roof — so strategy never gets lost between handoffs.',
    glyph: 'quarterGrid',
  },
  {
    number: '02',
    title: 'Strategy Before Execution',
    description:
      'We take time to understand business goals, user needs, and technical constraints before creating solutions.',
    glyph: 'convergePeak',
  },
  {
    number: '03',
    title: 'Built for the Future',
    description:
      'We focus on scalable, reliable, and practical digital solutions designed to evolve cleanly alongside your business.',
    glyph: 'shieldArc',
  },
  {
    number: '04',
    title: 'Partnership Beyond Delivery',
    description:
      'We believe in long-term relationships, continuous improvement, and dependable ongoing support after launch.',
    glyph: 'growthArcs',
  },
];

export const VALUE_PROPOSITIONS_HOME: {
  title: string;
  description: string;
  glyph: BrandGlyphName;
}[] = [
  {
    title: 'One team, start to finish',
    description:
      'Design, development and management sit together, so you only brief us once.',
    glyph: 'convergePeak',
  },
  {
    title: 'Built to grow with you',
    description:
      'Practical, scalable foundations that make room for new features as you grow.',
    glyph: 'openRing',
  },
  {
    title: 'Strategy comes first',
    description:
      'We learn your goals and your users before we design a screen or write code.',
    glyph: 'twinArcs',
  },
  {
    title: 'With you after launch',
    description:
      'We keep improving and supporting your product after the first release.',
    glyph: 'mirrorArcs',
  },
];

// Reference design testimonial slots — replace with approved client testimonials before publishing
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      '"Quote in Code understood our vision perfectly and transformed our ideas into a clean, professional digital experience. The entire process felt smooth and well-organized. We appreciated how they balanced our business requirements with thoughtful design."',
    clientName: 'Rahul Sharma',
    designation: 'Founder, Startup Company',
    companyName: 'Quote in Code Partner',
    portrait: '/src/assets/images/testimonial_portrait_1798183613989.jpg',
    isPlaceholder: true,
  },
  {
    id: 't2',
    quote:
      '"From brand guidelines to our responsive web platform, having design and engineering under one roof saved us weeks of back-and-forth and kept every detail consistent."',
    clientName: '[Client Name — Slot 2]',
    designation: 'Director of Operations',
    companyName: '[Company Name]',
    portrait: '/src/assets/images/about_studio_culture_1798029229362.jpg',
    isPlaceholder: true,
  },
  {
    id: 't3',
    quote:
      '"Their team asked the right questions before touching a screen or line of code. The resulting workflow platform feels intuitive for our staff from day one."',
    clientName: '[Client Name — Slot 3]',
    designation: 'Product Lead',
    companyName: '[Company Name]',
    portrait: '/src/assets/images/work_enterprise_system_1798029232427.jpg',
    isPlaceholder: true,
  },
  {
    id: 't4',
    quote:
      '"Clear communication, steady milestone updates, and clean handoff documentation made collaborating with Quote in Code effortless across time zones."',
    clientName: '[Client Name — Slot 4]',
    designation: 'Marketing Head',
    companyName: '[Company Name]',
    portrait: '/src/assets/images/work_brand_identity_1798029231277.jpg',
    isPlaceholder: true,
  },
  {
    id: 't5',
    quote:
      '"Beyond launch, their ongoing management and SEO support helped us refine key customer journeys and keep momentum moving forward."',
    clientName: '[Client Name — Slot 5]',
    designation: 'Co-Founder',
    companyName: '[Company Name]',
    portrait: '/src/assets/images/work_web_platform_1798029229523.jpg',
    isPlaceholder: true,
  },
  {
    id: 't6',
    quote:
      '"Replace this slot with verified client feedback showcasing design craft, engineering reliability, and long-term partnership outcomes."',
    clientName: '[Client Name — Slot 6]',
    designation: '[Designation / Role]',
    companyName: '[Company Name]',
    portrait: '/src/assets/images/work_mobile_app_1798029230393.jpg',
    isPlaceholder: true,
  },
];

export const HOME_FAQS: { question: string; answer: string }[] = [
  {
    question: 'What services does Quote in Code provide?',
    answer:
      'We offer end-to-end digital solutions across three core areas: Design (Logo, Brand, UI/UX, Graphic, and Creative Design), Develop (Websites, Mobile Apps, Web Apps, CRM, and ERP Solutions), and Manage & Grow (Project Management, SEO, Digital Marketing, and Social Media Management).',
  },
  {
    question: 'Can you handle both design and development?',
    answer:
      'Yes. Design and engineering work side by side from the start of every project, ensuring visual systems translate accurately into fast, accessible, maintainable software.',
  },
  {
    question: 'Do you work with startups and established businesses?',
    answer:
      'We partner with both ambitious early-stage teams launching their first product and established organizations modernizing their digital identity, websites, or internal operational systems.',
  },
  {
    question: 'How does your project process work?',
    answer:
      'Every engagement follows a clear progression: Discover, Strategize, Design, Develop, Manage, and Grow. You receive defined milestones, transparent reviews, and organized deliverables at each stage.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'Timelines depend on scope and complexity. Focused brand identity or landing page projects generally take a few weeks, while multi-page websites, custom web apps, and ERP/CRM platforms are scoped into phased milestones.',
  },
  {
    question: 'Do you provide ongoing support and maintenance?',
    answer:
      'Yes. Through our Manage & Grow pillar, we offer ongoing project coordination, technical maintenance, SEO improvements, campaign execution, and social media management after launch.',
  },
  {
    question: 'Can you work with our existing team?',
    answer:
      'Absolutely. We regularly collaborate with in-house marketing, product, and engineering teams—whether leading a dedicated track or plugging into your established workflow.',
  },
  {
    question: 'How can we get started?',
    answer:
      'Start by sharing a brief overview through our Contact form or clicking Start Project. We will review your goals and follow up to schedule a focused discovery conversation.',
  },
];

// Clearly marked editable sample articles — replace with published editorial content
export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'design-systems-before-development',
    title: 'Why Building a Modular Design System Saves Time in Engineering',
    category: 'Design',
    date: 'Placeholder Date · Editable',
    readingTime: '5 min read',
    author: '[Author Name]',
    authorRole: 'Design Team, Quote in Code',
    excerpt:
      'How shared typographic scales, modular geometry, and documented UI states reduce friction between creative direction and software delivery.',
    image: '/src/assets/images/work_brand_identity_1798029231277.jpg',
    featured: true,
    isPlaceholder: true,
    sections: [
      {
        heading: 'Aligning Design and Engineering Early',
        body: 'This editable sample article explores why teams that define reusable spacing, color tokens, and typography before building pages avoid inconsistent layouts and repetitive revisions later in the project.',
      },
      {
        heading: 'Modular Thinking Creates Brand Consistency',
        body: 'When visual identity relies on a repeatable geometric language rather than one-off decorations, websites, decks, and mobile interfaces naturally feel unified as a business expands.',
      },
      {
        heading: 'Practical Guidelines Over Heavy Manuals',
        body: 'The most useful design systems are concise, clear, and actively maintained alongside live frontend components so everyone works from one reliable reference.',
      },
    ],
  },
  {
    slug: 'planning-scalable-web-applications',
    title: 'Practical Architecture Decisions for Growing Web Applications',
    category: 'Development',
    date: 'Placeholder Date · Editable',
    readingTime: '6 min read',
    author: '[Author Name]',
    authorRole: 'Engineering Team, Quote in Code',
    excerpt:
      'A plain-language checklist for scoping APIs, data validation, and maintainable component boundaries before writing the first feature.',
    image: '/src/assets/images/work_enterprise_system_1798029232427.jpg',
    isPlaceholder: true,
    sections: [
      {
        heading: 'Start With Real Business Workflows',
        body: 'Effective software architecture begins with mapping how people actually work—identifying approvals, edge cases, and data ownership before selecting libraries or infrastructure.',
      },
      {
        heading: 'Validate Early, Keep Interfaces Calm',
        body: 'Clear form validation, safe API boundaries, and predictable error states turn internal tools and customer portals into systems teams genuinely trust.',
      },
    ],
  },
  {
    slug: 'brand-positioning-digital-products',
    title: 'Translating Brand Strategy Into Clear Digital Interfaces',
    category: 'Branding',
    date: 'Placeholder Date · Editable',
    readingTime: '4 min read',
    author: '[Author Name]',
    authorRole: 'Brand Strategy, Quote in Code',
    excerpt:
      'Why minimal layouts, restrained color usage, and honest copywriting often outperform visual clutter in B2B digital experiences.',
    image: '/src/assets/images/work_web_platform_1798029229523.jpg',
    isPlaceholder: true,
    sections: [
      {
        heading: 'Clarity Signals Confidence',
        body: 'Visitors decide whether a company feels dependable within seconds. Generous whitespace, structured typography, and direct language communicate authority far more effectively than decorative noise.',
      },
      {
        heading: 'Every Touchpoint Reinforces the Story',
        body: 'From the navigation bar to the inquiry confirmation message, consistent voice and visual restraint make the entire experience feel intentionally crafted.',
      },
    ],
  },
  {
    slug: 'sustainable-seo-foundations',
    title: 'Technical Foundations That Keep Organic Search Working Long-Term',
    category: 'Digital Growth',
    date: 'Placeholder Date · Editable',
    readingTime: '5 min read',
    author: '[Author Name]',
    authorRole: 'Growth Team, Quote in Code',
    excerpt:
      'Why clean semantic HTML, fast page rendering, and structured service pages remain the most reliable starting point for search visibility.',
    patternVariant: 'blue-lattice',
    isPlaceholder: true,
    sections: [
      {
        heading: 'Structure Before Tactics',
        body: 'Search visibility begins with clear page hierarchy, descriptive headings, accessible navigation, and dedicated URLs for each core service you offer.',
      },
      {
        heading: 'Measure Progress With Real Intent',
        body: 'Focusing content around genuine customer questions attracts better-aligned visitors than chasing broad, low-relevance traffic spikes.',
      },
    ],
  },
  {
    slug: 'choosing-custom-crm-or-erp',
    title: 'When Custom CRM and ERP Workflows Outgrow Spreadsheets',
    category: 'Business',
    date: 'Placeholder Date · Editable',
    readingTime: '5 min read',
    author: '[Author Name]',
    authorRole: 'Solutions Architecture, Quote in Code',
    excerpt:
      'Practical signs that manual tracking is slowing down operations—and how to transition incrementally without disrupting active teams.',
    image: '/src/assets/images/work_mobile_app_1798029230393.jpg',
    isPlaceholder: true,
    sections: [
      {
        heading: 'Recognizing Operational Bottlenecks',
        body: 'When leadership spends more time reconciling conflicting spreadsheets than acting on insights, connected operational tools deliver immediate clarity.',
      },
      {
        heading: 'Roll Out in Manageable Phases',
        body: 'Replacing core workflows works best incrementally—starting with the highest-friction process and integrating adjacent modules once teams are comfortable.',
      },
    ],
  },
  {
    slug: 'bridging-creative-and-technology',
    title: 'How Integrated Teams Build Better Digital Products Faster',
    category: 'Technology',
    date: 'Placeholder Date · Editable',
    readingTime: '4 min read',
    author: '[Author Name]',
    authorRole: 'Delivery Lead, Quote in Code',
    excerpt:
      'Bringing strategists, designers, engineers, and growth specialists into one conversation eliminates costly translation gaps.',
    patternVariant: 'navy-arcs',
    isPlaceholder: true,
    sections: [
      {
        heading: 'Eliminating the Handoff Gap',
        body: 'Projects stall when brand agencies, dev shops, and marketing vendors operate independently. Shared goals and unified project management keep momentum steady.',
      },
      {
        heading: 'Designing for Iteration After Launch',
        body: 'Real feedback emerges once a product is live. An integrated partner can translate user insights directly into design refinements and engineering updates.',
      },
    ],
  },
];

// Clearly marked editable sample roles — do not claim active vacancies until confirmed
export const CAREER_ROLES: CareerRole[] = [
  {
    id: 'role-ui-ux-designer',
    title: 'UI/UX Designer (Editable Sample)',
    department: 'Design',
    experience: 'Editable · e.g. 2–5 years',
    employmentType: 'Full-Time',
    location: 'Hybrid / Remote (Placeholder)',
    summary:
      'Placeholder role description: Craft user flows, wireframes, responsive interfaces, and modular design systems across client web and mobile projects.',
    isPlaceholder: true,
  },
  {
    id: 'role-fullstack-engineer',
    title: 'Full-Stack Web Developer (Editable Sample)',
    department: 'Develop',
    experience: 'Editable · e.g. 2–5 years',
    employmentType: 'Full-Time',
    location: 'Hybrid / Remote (Placeholder)',
    summary:
      'Placeholder role description: Build maintainable web platforms, APIs, dashboards, and custom CRM/ERP modules with strong attention to code quality.',
    isPlaceholder: true,
  },
  {
    id: 'role-project-coordinator',
    title: 'Project Manager (Editable Sample)',
    department: 'Manage & Grow',
    experience: 'Editable · e.g. 3+ years',
    employmentType: 'Full-Time',
    location: 'On-site / Hybrid (Placeholder)',
    summary:
      'Placeholder role description: Coordinate schedules, milestones, client communication, and delivery quality across design and engineering teams.',
    isPlaceholder: true,
  },
  {
    id: 'role-growth-seo',
    title: 'SEO & Digital Growth Specialist (Editable Sample)',
    department: 'Manage & Grow',
    experience: 'Editable · e.g. 2+ years',
    employmentType: 'Full-Time / Contract',
    location: 'Remote (Placeholder)',
    summary:
      'Placeholder role description: Support technical SEO, content planning, digital campaigns, and ongoing reporting across client accounts.',
    isPlaceholder: true,
  },
];

export const ABOUT_PROCESS_STEPS = [
  { number: '01', title: 'Discover', description: 'Understand business context, users, and constraints.' },
  { number: '02', title: 'Strategize', description: 'Define clear positioning, scope, and technical roadmap.' },
  { number: '03', title: 'Design', description: 'Craft modular identities, interfaces, and prototypes.' },
  { number: '04', title: 'Develop', description: 'Engineer reliable, scalable, responsive software.' },
  { number: '05', title: 'Manage', description: 'Oversee quality, releases, and operational continuity.' },
  { number: '06', title: 'Grow', description: 'Optimize visibility, campaigns, and long-term impact.' },
];
