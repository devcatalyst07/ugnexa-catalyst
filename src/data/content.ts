// Central content model. Replace or extend these records as the company grows —
// every section of the site renders from this file, not from hardcoded markup.

export interface Service {
  id: string;
  index: string;
  name: string;
  summary: string;
  items: string[];
}

export const services: Service[] = [
  {
    id: 'custom-software',
    index: 'u.01',
    name: 'Custom Software Development',
    summary:
      'Software built around the way your organization actually works — not the other way around.',
    items: [
      'Business management systems',
      'Enterprise applications',
      'Internal tools and platforms',
      'CRM and operational systems',
      'Workflow management',
      'Data-driven dashboards',
    ],
  },
  {
    id: 'web-mobile',
    index: 'u.02',
    name: 'Web & Mobile Applications',
    summary:
      'Modern, scalable digital experiences for customers, employees, and business users.',
    items: [
      'Web applications',
      'Mobile applications',
      'Progressive Web Apps',
      'Customer portals',
      'E-commerce applications',
      'Administrative dashboards',
    ],
  },
  {
    id: 'saas',
    index: 'u.03',
    name: 'SaaS & Platform Development',
    summary:
      'From an idea on paper to a multi-tenant platform with subscriptions, roles, and reporting.',
    items: [
      'SaaS architecture',
      'Multi-tenant applications',
      'Subscription and payment systems',
      'User and organization management',
      'Role-based access control',
      'Analytics and reporting',
    ],
  },
  {
    id: 'ai-automation',
    index: 'u.04',
    name: 'AI & Automation',
    summary:
      'AI where it earns its place — evaluated on usefulness, reliability, security, and cost, not hype.',
    items: [
      'AI-powered applications',
      'AI assistants',
      'Business process automation',
      'Intelligent workflows',
      'Recommendation systems',
      'AI integrations',
    ],
  },
  {
    id: 'integration',
    index: 'u.05',
    name: 'System Integration & APIs',
    summary:
      'Making the systems you already depend on talk to each other, reliably.',
    items: [
      'REST API development',
      'CRM and ERP integrations',
      'Payment integrations',
      'Communication integrations',
      'Data synchronization',
      'Legacy system integration',
    ],
  },
  {
    id: 'cloud',
    index: 'u.06',
    name: 'Cloud & Infrastructure',
    summary:
      'Environments that stay reliable and secure as your operations scale.',
    items: [
      'Cloud architecture',
      'Application deployment',
      'Database architecture',
      'Performance engineering',
      'Security implementation',
      'Monitoring and reliability',
    ],
  },
  {
    id: 'transformation',
    index: 'u.07',
    name: 'Digital Transformation',
    summary:
      'Not just digitizing a process — asking how technology makes the process better.',
    items: [
      'Manual processes to automated workflows',
      'Disconnected systems to integrated platforms',
      'Paper-based operations to digital processes',
      'Fragmented information to centralized data',
      'Outdated applications to modern platforms',
    ],
  },
  {
    id: 'consulting',
    index: 'u.08',
    name: 'Consulting & Engineering Advisory',
    summary:
      'Sometimes the right solution starts before the first line of code is written.',
    items: [
      'Software architecture',
      'Technology strategy',
      'Technical feasibility',
      'Technology selection',
      'System modernization planning',
      'Security and reliability review',
    ],
  },
  {
    id: 'maintenance',
    index: 'u.09',
    name: 'Maintenance & Continuous Engineering',
    summary:
      'Building a system is only the beginning. We stay to keep it fast, secure, and improving.',
    items: [
      'Bug resolution',
      'Performance optimization',
      'Security improvements',
      'Feature development',
      'Technical debt reduction',
      'Long-term technical support',
    ],
  },
  {
    id: 'talent',
    index: 'u.10',
    name: 'Technology Talent & Developer Growth',
    summary:
      'Growing the people behind the technology — engineers, graduates, and aspiring developers.',
    items: [
      'Software and full-stack engineers',
      'Frontend, backend, and mobile developers',
      'QA engineers',
      'DevOps and cloud professionals',
      'AI and automation professionals',
      'Graduating students and aspiring developers',
    ],
  },
];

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

export interface Project {
  id: string;
  category: string;
  title: string;
  summary: string;
  stack: string[];
  status: 'Representative build' | 'Case study' | 'In delivery';
}

// Placeholder records demonstrating the kinds of systems Ugnexa is equipped to
// deliver. Swap these for real client projects as case studies become public.
export const projects: Project[] = [
  {
    id: 'saas-platform',
    category: 'SaaS platform',
    title: 'Multi-tenant subscription platform',
    summary:
      'Organization management, role-based access, billing, and analytics — the foundation a product company grows on.',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'SQL', 'AWS'],
    status: 'Representative build',
  },
  {
    id: 'crm-system',
    category: 'CRM & operations',
    title: 'Industry-specific CRM system',
    summary:
      'Lead pipelines, communications, and workflow automation shaped around how one industry actually sells and serves.',
    stack: ['React', 'REST APIs', 'MongoDB', 'Telephony & SMS'],
    status: 'Representative build',
  },
  {
    id: 'business-management',
    category: 'Enterprise system',
    title: 'Business management platform',
    summary:
      'Inventory, scheduling, approvals, and reporting unified into a single internal platform with clear ownership of data.',
    stack: ['React', 'Node.js', 'SQL', 'Role-based access'],
    status: 'Representative build',
  },
  {
    id: 'ai-assistant',
    category: 'AI-enabled application',
    title: 'AI-assisted operations tool',
    summary:
      'An assistant embedded in daily workflows — drafting, classifying, and summarizing with humans in control of outcomes.',
    stack: ['AI integrations', 'TypeScript', 'Node.js', 'Vector search'],
    status: 'Representative build',
  },
  {
    id: 'workflow-automation',
    category: 'Automation',
    title: 'Workflow automation platform',
    summary:
      'Manual, paper-based processes turned into monitored digital workflows with audit trails and measurable throughput.',
    stack: ['Node.js', 'Queues & jobs', 'Integrations', 'Dashboards'],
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
    id: 'business-before-tech',
    term: 'Business before technology',
    description:
      'We understand the problem, the process, and the desired outcome before deciding what technology it requires.',
  },
  {
    id: 'long-term-value',
    term: 'Built for long-term value',
    description:
      'Maintainability, security, scalability, and reliability come first — not just something that works today.',
  },
  {
    id: 'responsible-innovation',
    term: 'Responsible innovation',
    description:
      'We explore AI, automation, and emerging technology while staying accountable for its security, accuracy, cost, and practical value.',
  },
  {
    id: 'accessible',
    term: 'Accessible to every stage',
    description:
      'Professional engineering expertise for startups and growing businesses, not only large enterprises.',
  },
  {
    id: 'people-centered',
    term: 'People-centered engineering',
    description:
      'Successful technology depends on people. We value collaboration, learning, clear communication, respect, and sustainable work.',
  },
];

export interface Track {
  id: string;
  audience: string;
  situation: string;
  outcome: string;
}

export const tracks: Track[] = [
  {
    id: 'idea',
    audience: 'Founders & startups',
    situation: 'You have an idea, a plan, or an early product that needs to become real.',
    outcome: 'We turn it into a working, scalable product — architecture, build, launch, and iteration.',
  },
  {
    id: 'growing',
    audience: 'Growing businesses',
    situation: 'Your operations have outgrown spreadsheets, manual steps, and disconnected tools.',
    outcome: 'We modernize and connect your systems so the business can keep growing without friction.',
  },
  {
    id: 'established',
    audience: 'Established organizations',
    situation: 'You run complex systems that need to improve without disrupting the business.',
    outcome: 'We extend, integrate, and continuously engineer what you already rely on.',
  },
];

export interface Founder {
  id: string;
  index: string;
  name: string;
  role: string;
  photo: string;
  summary: string;
  focus: string[];
  bio: string[];
}

export const founders: Founder[] = [
  {
    id: 'rj-turingan',
    index: 'f.01',
    name: 'RJ Turingan',
    role: 'Founder & Executive Director',
    photo: '/founders/rj-turingan.png',
    summary:
      'Senior and Lead Software Engineer with experience across software development, technical leadership, IT analysis, and engineering education. RJ sets Ugnexa’s vision, engineering direction, technical standards, and long-term growth strategy.',
    focus: ['Full-stack engineering', 'SaaS development', 'Web architecture', 'Technical leadership'],
    bio: [
      'His primary expertise is in modern web development, full-stack software engineering, SaaS development, and web architecture — designing and developing business applications, scalable web platforms, backend services, APIs, and integrations built around real-world business requirements.',
      'RJ has also served as an Engineering Instructor in multiple colleges and universities, experience that sharpened his technical communication and mentoring and reinforces his belief in continuous learning and strong engineering teams. His work in IT analysis and coordination gives him a broader view of how technology interacts with business operations.',
      'As Executive Director, he focuses on establishing Ugnexa as an engineering-driven company where software is developed with purpose, architecture is carefully considered, and solutions address actual business needs rather than technology trends.',
    ],
  },
  {
    id: 'jovialis-llanita',
    index: 'f.02',
    name: 'Jovialis Llanita',
    role: 'Vice President for Engineering & Technology',
    photo: '/founders/jovialis-llanita.png',
    summary:
      'Senior Software Engineer and Engineering Instructor specializing in web and mobile application development. Jovialis shapes Ugnexa’s engineering practices, technical direction, and software development standards.',
    focus: ['Web development', 'Mobile applications', 'Application architecture', 'Backend integrations'],
    bio: [
      'His expertise centers on modern web development, mobile application development, responsive systems, application architecture, backend integrations, and user-oriented digital products — turning requirements and concepts into functional software while weighing usability, maintainability, performance, and scalability.',
      'His background as a college Engineering Instructor, working with students and aspiring engineers, gives him a strong ability to communicate technical concepts, mentor developers, and contribute to a culture of continuous improvement.',
      'At Ugnexa, he guides the engineering team in developing modern solutions and evaluating technologies that provide practical value to clients, keeping projects maintainable and adaptable as they grow.',
    ],
  },
  {
    id: 'charl-narvaez',
    index: 'f.03',
    name: 'Charl Narvaez',
    role: 'Vice President for Technical Operations',
    photo: '/founders/charl-narvaez.png',
    summary:
      'Senior Software Engineer with a strong background in backend development, cloud infrastructure, data systems, and technical operations. Charl maintains the technical foundation that supports Ugnexa’s software systems and development operations.',
    focus: ['Backend engineering', 'Cloud infrastructure', 'Databases & data systems', 'Reliability & operations'],
    bio: [
      'His expertise focuses on backend engineering, server-side architecture, databases, cloud infrastructure, deployment environments, system integrations, and application reliability — approached from a systems perspective with attention to performance, stability, scalability, security, and maintainability.',
      'Beyond application development, he contributes to the infrastructure and operational side of software systems, ensuring applications have the technical foundation to operate reliably and scale as requirements increase.',
      'He works closely with engineering leadership and the development team so that technical decisions consider both immediate requirements and long-term operational needs — the complete lifecycle from development and deployment to monitoring and data management.',
    ],
  },
];

export const regions = [
  'Philippines',
  'Australia & New Zealand',
  'Asia',
  'USA',
  'Europe',
];

export const contact = {
  email: 'inquiries@ugnexa-catalyst.com',
  slogan: 'Engineering Change Through Technology',
};
