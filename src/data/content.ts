// Central content model. Every section of the site renders from this file —
// update records here and the layout takes care of itself.

/* ---------------------------------------------------------------- services */

export interface Service {
  id: string;
  index: string;
  name: string;
  summary: string;
  items: string[];
}

export const services: Service[] = [
  {
    id: 'custom-systems',
    index: 'u.01',
    name: 'Custom Business Systems',
    summary:
      'The core of what we do — systems built around the way your business actually operates, not the other way around. If a process lives in spreadsheets, chat threads, or disconnected tools today, we can build the system around it.',
    items: [
      'Employee management systems',
      'CRM & customer management',
      'Sales & lead management',
      'Appointment & booking systems',
      'Inventory management',
      'Logistics & transportation systems',
      'Project & task management',
      'Internal & customer portals',
      'SaaS platforms',
      'Business automation',
      'Custom dashboards & reporting',
      'API & third-party integrations',
    ],
  },
  {
    id: 'web-software',
    index: 'u.02',
    name: 'Web & Software Development',
    summary:
      'Complete coverage from frontend to deployment — the websites, applications, and platforms your business and your customers run on.',
    items: [
      'Business websites',
      'Web applications',
      'Progressive Web Apps',
      'SaaS applications',
      'Backend & API systems',
      'Database-driven applications',
      'Admin dashboards',
      'Customer-facing platforms',
      'Internal company platforms',
    ],
  },
  {
    id: 'ecommerce',
    index: 'u.03',
    name: 'E-commerce',
    summary:
      'More than a basic online store — complete selling infrastructure shaped around your products, your operation, and the systems behind it.',
    items: [
      'Online stores',
      'Product & catalog management',
      'Customer accounts',
      'Orders & payments',
      'Inventory',
      'Admin dashboards',
      'Custom e-commerce workflows',
      'Business-specific integrations',
    ],
  },
  {
    id: 'mobile',
    index: 'u.04',
    name: 'Mobile & Cross-Platform Solutions',
    summary:
      'Your operations in your team\u2019s and your customers\u2019 pockets — mobile experiences connected to one central backend.',
    items: [
      'Mobile applications',
      'Mobile-connected business systems',
      'GPS & location-enabled applications',
      'PWA solutions',
      'Web-to-mobile integrations',
      'Apps on a central business backend',
    ],
  },
  {
    id: 'cloud-infrastructure',
    index: 'u.05',
    name: 'Cloud, Backend & Infrastructure',
    summary:
      'The reliable technical foundation under everything we deliver — secure, monitored, and maintained for the long run.',
    items: [
      'Cloud deployment',
      'Server configuration',
      'Database architecture',
      'API development',
      'System integrations',
      'Storage & authentication',
      'Infrastructure support',
      'Maintenance & monitoring',
    ],
  },
  {
    id: 'ai-integration',
    index: 'u.06',
    name: 'AI Integration & Automation',
    summary:
      'AI built into the systems you already run — your website, your CRM, your internal tools — where it saves time or answers questions your team keeps asking.',
    items: [
      'AI assistants inside your platforms',
      'AI in CRMs & sales workflows',
      'Website chat & lead qualification',
      'Document & data processing',
      'Process automation',
      'Intelligent reporting',
    ],
  },
];

/* ------------------------------------------------------------- partnership */

export interface Perk {
  id: string;
  title: string;
  detail: string;
  highlight?: boolean;
}

export const perks: Perk[] = [
  {
    id: 'free-website',
    title: 'A free public business website',
    detail:
      'Your main system is the engagement. Your public company website is designed and built alongside it — at no additional development cost.',
    highlight: true,
  },
  {
    id: 'feature-requests',
    title: 'Continuous feature requests',
    detail:
      'Your system keeps evolving after launch. Request new features and improvements throughout the agreement — not a change-order invoice every time.',
  },
  {
    id: 'second-platform',
    title: 'A platform for your other business',
    detail:
      'Run more than one business? Once your primary system is delivered, a second platform can be built for another business you operate, within the agreement\u2019s scope.',
  },
  {
    id: 'maintenance',
    title: 'Maintenance & support included',
    detail:
      'Bug fixes, monitoring, and technical support are part of the partnership — you are never billed just for asking for help with your own system.',
  },
  {
    id: 'workspace',
    title: 'The Catalyst client workspace',
    detail:
      'Follow projects, tasks, progress, announcements, and deliverables in your own workspace — and talk directly to the team building your system.',
  },
  {
    id: 'creative',
    title: 'Creative & media support',
    detail:
      'Graphics, marketing materials, and business visuals for appropriate projects — from the same team that builds your software.',
  },
];

export const perksFootnote =
  'Included under the applicable 2-year Ugnexa agreement and its scope and terms.';

/* ------------------------------------------------------------------- stats */

export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  note: string;
}

export const stats: Stat[] = [
  {
    id: 'engineers',
    value: 80,
    suffix: '+',
    label: 'software engineers',
    note: 'across frontend, backend, mobile, cloud, QA, and AI',
  },
  {
    id: 'regions',
    value: 6,
    suffix: '',
    label: 'regions served',
    note: 'Philippines, Australia & NZ, Asia, the UAE, USA, Europe',
  },
  {
    id: 'agreement',
    value: 2,
    suffix: '-yr',
    label: 'partnership agreements',
    note: 'maintenance and feature requests included',
  },
  {
    id: 'workspace',
    value: 1,
    suffix: '',
    label: 'workspace per client',
    note: 'full project visibility through Catalyst',
  },
];

/* --------------------------------------------------------------- industries */

export interface Industry {
  id: string;
  label: string;
}

export const industries: Industry[] = [
  { id: 'automotive', label: 'Automotive & dealerships' },
  { id: 'realestate', label: 'Real estate & property' },
  { id: 'construction', label: 'Construction' },
  { id: 'logistics', label: 'Logistics & transportation' },
  { id: 'retail', label: 'Retail & e-commerce' },
  { id: 'recruitment', label: 'Recruitment & HR' },
  { id: 'professional', label: 'Professional services' },
  { id: 'corporate', label: 'Corporate businesses' },
  { id: 'services', label: 'Service-based organizations' },
  { id: 'education', label: 'Education' },
  { id: 'manufacturing', label: 'Manufacturing' },
  { id: 'distribution', label: 'Distribution' },
];

/* ----------------------------------------------------------------- process */

export interface ProcessStage {
  id: string;
  label: string;
  title: string;
  detail: string;
}

export const processStages: ProcessStage[] = [
  {
    id: 'understand',
    label: 'understand',
    title: 'Understand the problem',
    detail:
      'We start with the business, not the backlog — the people involved, the process as it really runs, and what a good outcome looks like.',
  },
  {
    id: 'analyze',
    label: 'analyze',
    title: 'Analyze the process',
    detail:
      'We map requirements, constraints, existing systems, and trade-offs, and agree on clear outcomes before committing to a build.',
  },
  {
    id: 'design',
    label: 'design',
    title: 'Design the solution',
    detail:
      'Architecture, data, and interface decisions made deliberately — favoring solutions the team can understand and maintain.',
  },
  {
    id: 'build',
    label: 'build',
    title: 'Develop the system',
    detail:
      'Clean, reviewed, production-oriented code with clear owners, honest progress updates, and documented decisions.',
  },
  {
    id: 'test',
    label: 'test',
    title: 'Test & refine',
    detail:
      'Acceptance criteria agreed up front, changes reviewed and tested, release risks addressed openly before anything ships.',
  },
  {
    id: 'deploy',
    label: 'deploy',
    title: 'Deploy & integrate',
    detail:
      'Reliable deployment into your environment, integrated with the systems your operations already depend on.',
  },
  {
    id: 'improve',
    label: 'improve',
    title: 'Continuously improve',
    detail:
      'Monitoring, optimization, and ongoing engineering. What we learn in production feeds the next cycle — the loop never really closes.',
  },
];

/* -------------------------------------------------------------- tech layers */

export interface TechLayer {
  id: string;
  name: string;
  role: string;
  items: string[];
}

export const techLayers: TechLayer[] = [
  {
    id: 'interface',
    name: 'Interface',
    role: 'What people see and use — fast, responsive, accessible.',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Progressive Web Apps', 'Modern CSS'],
  },
  {
    id: 'application',
    name: 'Application',
    role: 'The logic that runs the business — services, rules, and APIs.',
    items: ['Node.js', 'Express', 'REST APIs', 'Authentication & RBAC', 'Background jobs'],
  },
  {
    id: 'data',
    name: 'Data',
    role: 'Structured, safe, and ready to answer questions.',
    items: ['SQL databases', 'MongoDB', 'Data modeling', 'Reporting & analytics', 'Data synchronization'],
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure',
    role: 'Where it all runs — secure, monitored, and built to scale.',
    items: ['AWS', 'Cloud services', 'CI/CD & deployment', 'Monitoring', 'Security'],
  },
  {
    id: 'intelligence',
    name: 'Intelligence & Automation',
    role: 'Applied where it creates measurable value.',
    items: ['AI integrations', 'AI assistants', 'Process automation', 'Intelligent workflows', 'Data processing'],
  },
];

/* --------------------------------------------------------------- solutions */

export interface Project {
  id: string;
  category: string;
  title: string;
  summary: string;
  stack: string[];
  status: 'Representative build' | 'Case study' | 'In delivery';
}

// Representative records of the systems Ugnexa delivers. Swap these for real
// client projects as case studies become public.
export const projects: Project[] = [
  {
    id: 'dealership-crm',
    category: 'Automotive',
    title: 'Dealership CRM & sales platform',
    summary:
      'Lead pipelines, SMS and telephony, appointments, and workflow automation shaped around how a dealership actually sells and serves.',
    stack: ['React', 'REST APIs', 'MongoDB', 'Telephony & SMS'],
    status: 'Representative build',
  },
  {
    id: 'logistics-platform',
    category: 'Logistics',
    title: 'Logistics & fleet operations platform',
    summary:
      'Dispatch, GPS tracking, delivery workflows, and customer visibility — one platform replacing radio calls and spreadsheets.',
    stack: ['Node.js', 'GPS & maps', 'Mobile', 'Dashboards'],
    status: 'Representative build',
  },
  {
    id: 'booking-system',
    category: 'Services',
    title: 'Appointment & booking system',
    summary:
      'Scheduling, reminders, staff availability, and payments for service businesses — built around the calendar the business already runs on.',
    stack: ['React', 'Node.js', 'Payments', 'Notifications'],
    status: 'Representative build',
  },
  {
    id: 'ecommerce-platform',
    category: 'Retail & e-commerce',
    title: 'Custom e-commerce platform',
    summary:
      'Catalog, orders, payments, inventory, and an admin dashboard — with workflows and integrations a template store cannot provide.',
    stack: ['Next.js', 'TypeScript', 'Payments', 'Inventory'],
    status: 'Representative build',
  },
  {
    id: 'business-management',
    category: 'Enterprise',
    title: 'Business management platform',
    summary:
      'Inventory, scheduling, approvals, and reporting unified into a single internal platform with clear ownership of data.',
    stack: ['React', 'Node.js', 'SQL', 'Role-based access'],
    status: 'Representative build',
  },
  {
    id: 'customer-pwa',
    category: 'Mobile & PWA',
    title: 'Customer-facing progressive web app',
    summary:
      'One codebase, installable on any device — offline-tolerant, fast on low-end hardware, and easy to keep updated.',
    stack: ['PWA', 'React', 'TypeScript', 'Service workers'],
    status: 'Representative build',
  },
];

/* ---------------------------------------------------------- differentiators */

export interface Differentiator {
  id: string;
  term: string;
  description: string;
}

export const differentiators: Differentiator[] = [
  {
    id: 'engineering-first',
    term: 'Engineering first',
    description:
      'Founded by software engineers, we understand the realities of building, maintaining, scaling, and supporting technology — because we live them.',
  },
  {
    id: 'scale',
    term: '80+ engineers, one team',
    description:
      'More than 80 software engineers across frontend, backend, mobile, cloud, QA, and AI — assembled around your project, not rented out by the hour.',
  },
  {
    id: 'accessible-cost',
    term: 'Without the traditional price tag',
    description:
      'Custom software at a cost startups and growing businesses can actually plan around — not a traditional software-firm invoice for every conversation.',
  },
  {
    id: 'business-before-tech',
    term: 'Business before technology',
    description:
      'We understand the problem, the process, and the desired outcome before deciding what technology it requires.',
  },
  {
    id: 'long-term-partner',
    term: 'Partners, not vendors',
    description:
      '2-year agreements with maintenance, support, and feature requests included. We stay after launch — the system keeps improving.',
  },
  {
    id: 'transparency',
    term: 'Full visibility, always',
    description:
      'Every client works inside the Catalyst workspace — progress, tasks, announcements, and communication in one place. You always know where things stand.',
  },
];

/* ------------------------------------------------------------------ tracks */

export interface Track {
  id: string;
  audience: string;
  situation: string;
  outcome: string;
}

export const tracks: Track[] = [
  {
    id: 'idea',
    audience: 'Startups',
    situation: 'You need to launch fast — an MVP, a SaaS platform, a portal, or a store.',
    outcome: 'We turn it into a working, scalable product — architecture, build, launch, and iteration.',
  },
  {
    id: 'growing',
    audience: 'Growing businesses',
    situation:
      'You\u2019ve outgrown spreadsheets, chat-thread workflows, and generic off-the-shelf tools.',
    outcome: 'We build a system around your actual operations so the business can grow without friction.',
  },
  {
    id: 'established',
    audience: 'Established organizations',
    situation: 'You run complex or legacy systems that need to improve without disrupting the business.',
    outcome: 'We modernize, extend, integrate, and continuously engineer what you already rely on.',
  },
];

/* --------------------------------------------------------------- blueprint */

export const blueprint = {
  tags: ['structured discovery', 'practical blueprint', 'no tech specs needed'],
  steps: [
    {
      id: 'tell',
      num: '01',
      title: 'Tell us how your business works',
      detail: 'Plain language. No specs, no diagrams, no tech vocabulary needed.',
    },
    {
      id: 'review',
      num: '02',
      title: 'We review your processes',
      detail: 'Workflows, pain points, tools, and the opportunities in between.',
    },
    {
      id: 'receive',
      num: '03',
      title: 'Receive your system blueprint',
      detail: 'Features, roles, architecture, MVP scope & roadmap — in one document.',
    },
    {
      id: 'build',
      num: '04',
      title: 'Build with us — or anywhere',
      detail: 'The plan is yours. Our 80+ engineers are ready when you are.',
    },
  ],
  deliverables: [
    'Business process & workflow review',
    'Key operational problems & opportunities',
    'Recommended system features & modules',
    'User roles & access requirements',
    'High-level system architecture',
    'Recommended technology approach',
    'Automation & integration opportunities',
    'MVP & feature priorities',
    'Development roadmap',
    'Recommended next steps',
  ],
};

/* ---------------------------------------------------------------- showcase */

export interface ShowcaseVideo {
  id: string;
  src: string;
  label: string;
  title: string;
}

export const showcaseVideos: ShowcaseVideo[] = [
  {
    id: 'hype',
    src: '/media/ugnexa-ad-hype.mp4',
    label: 'ugnexa — brand spot',
    title: 'We design the technology behind it.',
  },
  {
    id: 'system',
    src: '/media/ugnexa-ad-system.mp4',
    label: 'ugnexa — system spot',
    title: 'From how you work to what we build.',
  },
];

/* ------------------------------------------------------------------ regions */

export interface Region {
  id: string;
  name: string;
  city: string;
  tz: string;
  location: [number, number];
  home?: boolean;
}

// Where Ugnexa works. `city` is the local-time reference shown in the hero.
export const regions: Region[] = [
  { id: 'ph', name: 'Philippines', city: 'Manila', tz: 'Asia/Manila', location: [14.5995, 120.9842], home: true },
  { id: 'anz', name: 'Australia & NZ', city: 'Sydney', tz: 'Australia/Sydney', location: [-33.8688, 151.2093] },
  { id: 'asia', name: 'Asia', city: 'Singapore', tz: 'Asia/Singapore', location: [1.3521, 103.8198] },
  { id: 'uae', name: 'UAE', city: 'Dubai', tz: 'Asia/Dubai', location: [25.2048, 55.2708] },
  { id: 'europe', name: 'Europe', city: 'London', tz: 'Europe/London', location: [51.5072, -0.1276] },
  { id: 'usa', name: 'USA', city: 'New York', tz: 'America/New_York', location: [40.7128, -74.006] },
];

/* --------------------------------------------------------------------- faq */

export interface Faq {
  id: string;
  q: string;
  a: string;
}

export const faqs: Faq[] = [
  {
    id: 'specs',
    q: 'Do I need technical specifications before we talk?',
    a: 'No. Describe how your business works in plain language. Understanding the problem is the first stage of our process, and the System Blueprint exists to turn that conversation into features, roles, architecture, and a roadmap.',
  },
  {
    id: 'included',
    q: 'What does a partnership include?',
    a: 'Engagements run under a 2-year agreement that includes your main system, a public business website at no additional development cost, continuous feature requests, maintenance and support, access to the Catalyst client workspace, and creative and media support for appropriate projects, all within the agreement\u2019s scope and terms.',
  },
  {
    id: 'regions',
    q: 'Where are your clients, and how do you work across time zones?',
    a: 'We work remotely with organizations across the Philippines, Australia & New Zealand, Asia, the United Arab Emirates, the United States, and Europe. Progress, tasks, and conversations live in your Catalyst workspace, so you always know where things stand, whatever the hour.',
  },
  {
    id: 'existing',
    q: 'Can you work with the systems we already have?',
    a: 'Yes. We modernize, extend, and integrate existing platforms as well as building new ones, connecting your system to the tools your operations already depend on.',
  },
  {
    id: 'ai',
    q: 'Can you add AI to our website or CRM?',
    a: 'Yes. We integrate AI into websites, CRMs, and other business systems, applied where it creates measurable value: assistants, lead qualification, document processing, and automated workflows.',
  },
  {
    id: 'progress',
    q: 'How will I follow progress during the build?',
    a: 'Every client gets the Catalyst workspace: live project progress, tasks and their status, announcements and deliverables, and direct communication with the engineers building your system.',
  },
];

/* ------------------------------------------------------------------ contact */

export const contact = {
  email: 'inquiries@ugnexa-catalyst.com',
  calendly: 'https://calendly.com/rj-turingan-ugnexa-catalyst/30min',
  whatsapp: 'https://wa.me/639682185957',
  whatsappLabel: '+63 968 218 5957',
  facebook: 'https://www.facebook.com/profile.php?id=61594116821394',
  linkedin: 'https://www.linkedin.com/company/ugnexa-catalyst-technology-group',
  slogan: 'Engineering Change Through Technology',
};
