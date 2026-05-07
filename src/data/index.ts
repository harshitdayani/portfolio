export const PERSONAL = {
  name: 'Harshit Dayani',
  role: 'Senior Software Engineer',
  tagline: 'Full Stack Developer · AI & MCP Specialist',
  email: 'harshitdayani1996@gmail.com',
  phone: '+91 7568492481',
  linkedin: 'https://linkedin.com/in/harshitdayani',
  github: 'https://github.com/harshitdayani',
  location: 'India',
  resumeUrl: '/Harshit_Dayani_Resume.pdf',
  available: true,
}

export const STATS = [
  { num: '6+', label: 'Years Experience' },
  { num: '5', label: 'Industries' },
  { num: '5', label: 'Certifications' },
  { num: '∞', label: 'Ownership' },
]

export const SKILLS = [
  {
    name: 'Angular',
    icon: '⬡',
    level: 95,
    color: '#dd0031',
    tags: ['v9 → v16', 'Migration', 'Micro-FE'],
  },
  {
    name: 'React',
    icon: '⚛',
    level: 88,
    color: '#61dafb',
    tags: ['Hooks', 'Context', 'Vite'],
  },
  {
    name: 'Node.js',
    icon: '⬡',
    level: 90,
    color: '#68a063',
    tags: ['Express', 'REST APIs', 'GraphQL'],
  },
  {
    name: 'TypeScript',
    icon: '⟨/⟩',
    level: 92,
    color: '#3178c6',
    tags: ['Generics', 'Decorators', 'Strict'],
  },
  {
    name: 'Python',
    icon: '🐍',
    level: 78,
    color: '#3572A5',
    tags: ['Microservices', 'Pipelines', 'ML Ops'],
  },
  {
    name: 'AI / LLMs',
    icon: '🤖',
    level: 85,
    color: '#c084fc',
    gradient: true,
    tags: ['Claude API', 'MCP', 'RAG'],
  },
  {
    name: 'PostgreSQL',
    icon: '🗄',
    level: 82,
    color: '#2dd4bf',
    tags: ['MongoDB', 'MySQL', 'Time-series'],
  },
  {
    name: 'Cloud & DevOps',
    icon: '☁',
    level: 80,
    color: '#fbbf24',
    tags: ['AWS Lambda', 'ArgoCD', 'CI/CD'],
  },
]

export const PROJECTS = [
  {
    domain: 'AI Engineering · Current',
    domainColor: '#c084fc',
    title: 'RAG + MCP Agentic AI System',
    description:
      'Production-grade agentic AI system using Anthropic Claude API and Model Context Protocol. Features self-correcting retrieval loops, typed tool interfaces, and chunk-size optimized RAG pipeline.',
    impact:
      'Designed to reduce hallucination via metadata-filtered retrieval and independent latency profiling across embedding, retrieval, and LLM call layers.',
    stack: ['Anthropic Claude', 'MCP', 'RAG', 'Node.js', 'TypeScript', 'React'],
    accentColor: '#6366f1',
    github: '#',
    demo: '#',
  },
  {
    domain: 'Industrial Automation · Client Confidential',
    domainColor: '#2dd4bf',
    title: 'Refinery Analytics & Automation Platform',
    description:
      'Mission-critical industrial analytics platform processing high-volume time-series sensor data for global energy operations. Delivered the Ad-hoc Plot Sets (Measurement Panel) feature end-to-end.',
    impact:
      'Led Angular 16 upgrade, resolved Checkmarx SAST vulnerabilities, and fixed curve API timeouts — eliminating all dashboard hanging states for global refinery engineers.',
    stack: ['Angular 16', 'TypeScript', 'D3.js', 'Node.js', 'Python', 'PostgreSQL', 'Iguazio'],
    accentColor: '#2dd4bf',
  },
  {
    domain: 'Insurance · Liberty Mutual',
    domainColor: '#f472b6',
    title: 'Vehicle Insurance Digital Platform',
    description:
      'Enterprise-grade digital insurance platform serving millions of US policyholders. Built authentication UI, serverless API layer, and dynamic JSON-driven policy form rendering.',
    impact:
      'Implemented Auth0 identity + AWS Lambda functions significantly improving responsiveness and security compliance across policy dashboards.',
    stack: ['Angular', 'Auth0', 'AWS Lambda', 'SendGrid', 'Formly', 'TypeScript'],
    accentColor: '#f472b6',
  },
  {
    domain: 'Travel & Mobility · Hippo Cabs',
    domainColor: '#fbbf24',
    title: 'Smart Intercity Cab Platform',
    description:
      'Full-stack startup product — customer booking UI, real-time route tracking, digital payments, and internal dispatch operations tooling, all built from scratch.',
    impact:
      'Integrated Google Maps real-time tracking and Razorpay for secure payment processing across UPI, cards, and net banking.',
    stack: ['React.js', 'Node.js', 'Google Maps API', 'Razorpay', 'Chart.js', 'JavaScript'],
    accentColor: '#fbbf24',
  },
  {
    domain: 'Ed-Tech · LearningPod',
    domainColor: '#34d399',
    title: 'Online Education Platform',
    description:
      'Built core features for learningpod.in — engineered secure video streaming module, Admin Module for teacher/institute management, and full course enrollment business logic.',
    impact:
      'Engineered the video player module to securely manage and deliver on-demand class recordings across all student devices.',
    stack: ['Angular 9', 'TypeScript', 'REST APIs', 'Video Streaming', 'SCSS'],
    accentColor: '#34d399',
  },
  {
    domain: 'Full Stack · Personal Project',
    domainColor: '#818cf8',
    title: 'Job Portal — Solo Build',
    description:
      'Full-stack job portal with JWT auth, role-based access, job listings, candidate/employer dashboards, and complete CRUD API backend — built independently end-to-end.',
    impact:
      'Complete auth system, employer + candidate dashboards, search + filters — all built solo in under 3 months, demonstrating full-stack ownership.',
    stack: ['Angular', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'Material UI'],
    accentColor: '#818cf8',
    github: '#',
  },
]

export type Experience = {
  company: string
  role: string
  period: string
  type: string
  achievements: string[]
  chips: string[]
}

export const EXPERIENCE: Experience[] = [
  {
    company: 'Zemoso Technologies',
    role: 'Senior Software Engineer III',
    period: 'Jul 2025 – Present',
    type: 'Remote',
    achievements: [
      'Developed high-performance RESTful APIs with PostgreSQL for complex data storage and retrieval, and refactored core APIs to deliver new functionality while reducing technical debt.',
      'Leveraged the Iguazio MLOps Platform to automate deployment and triggering of critical data pipelines, ensuring reliability for dependent services.',
      'Expanded into Python by developing and maintaining multiple Python-based microservices.',
      'Led zero-downtime GitHub repository migration as a critical cross-functional initiative.',
    ],
    chips: ['Node.js', 'Python', 'PostgreSQL', 'Iguazio MLOps', 'REST APIs', 'ArgoCD'],
  },
  {
    company: 'Zemoso Technologies',
    role: 'Senior Software Engineer II',
    period: 'Jan 2024 – Sep 2025',
    type: 'Remote',
    achievements: [
      'Led end-to-end implementation of the Ad-hoc Plot Sets (Measurement Panel) feature — API analysis, data validation, risk mitigation, and knowledge transfer across teams.',
      'Initiated and drove Angular 16 upgrade for charting libraries, resolving complex dependency and integration issues in collaboration with architects.',
      'Enhanced application security by resolving Checkmarx (SAST) issues and eliminating High/Medium Sonar violations across core analytical services.',
    ],
    chips: ['Angular 16', 'TypeScript', 'D3.js', 'Checkmarx', 'SonarQube', 'Micro Frontend'],
  },
  {
    company: 'Zemoso Technologies',
    role: 'Senior Software Engineer I',
    period: 'Jul 2022 – Jan 2024',
    type: 'Remote',
    achievements: [
      'Owned end-to-end feature development for a client-facing Angular + Node.js web application, managing the full lifecycle from requirement gathering to deployment.',
      'Upgraded legacy Angular applications to the latest versions, improving performance, maintainability, and developer experience.',
      'Collaborated with clients and cross-functional teams in an Agile environment using Git, JIRA, and CI/CD pipelines.',
    ],
    chips: ['Angular', 'Node.js', 'TypeScript', 'PostgreSQL', 'CI/CD', 'JIRA'],
  },
  {
    company: 'NeoSOFT Technologies',
    role: 'Software Engineer',
    period: 'Jan 2021 – Jul 2022',
    type: 'Remote · CMMi Level 5',
    achievements: [
      'Integrated Auth0 identity solution, developing the authentication UI and configuring transactional email delivery via SendGrid templates.',
      'Designed and implemented AWS Lambda functions to handle API calls, significantly improving application responsiveness and scalability.',
      'Built and maintained core front-end component libraries, standardizing UI reusability across the platform.',
    ],
    chips: ['Angular', 'Auth0', 'AWS Lambda', 'SendGrid', 'Formly', 'TypeScript'],
  },
  {
    company: 'CoffeeBeans Technologies',
    role: 'Software Developer',
    period: 'Jun 2020 – Jan 2021',
    type: 'Remote',
    achievements: [
      'Developed core features for the Angular 9 web application (learningpod.in), integrating complex business logic with REST APIs for real-time data exchange.',
      'Engineered the video player module to securely manage and deliver on-demand class recordings for students.',
      'Designed and implemented the Admin Module for managing teacher and institute accounts across the platform.',
    ],
    chips: ['Angular 9', 'TypeScript', 'REST APIs', 'Video Streaming', 'SCSS'],
  },
  {
    company: 'Hippo Cabs',
    role: 'Full Stack Developer',
    period: 'Jan 2019 – Jun 2020',
    type: 'On-site',
    achievements: [
      'Implemented Google Maps API for real-time pick-up/drop-off tracking and route distance calculation.',
      'Built high-fidelity, responsive UIs from design specs using React.js, and developed RESTful APIs for system and user alerts.',
      'Integrated Razorpay payment module, enabling secure digital payment processing for all cab bookings.',
    ],
    chips: ['React.js', 'Node.js', 'Google Maps API', 'Razorpay', 'Chart.js', 'JavaScript'],
  },
]

// Group experience by company for the grouped view
export type CompanyGroup = {
  company: string
  totalPeriod: string
  roles: Experience[]
  color: string
}

export const EXPERIENCE_GROUPED: CompanyGroup[] = [
  {
    company: 'Zemoso Technologies',
    totalPeriod: 'Jul 2022 – Present · 3+ years',
    color: '#6366f1',
    roles: EXPERIENCE.filter((e) => e.company === 'Zemoso Technologies'),
  },
  {
    company: 'NeoSOFT Technologies',
    totalPeriod: 'Jan 2021 – Jul 2022 · 1.5 years',
    color: '#2dd4bf',
    roles: EXPERIENCE.filter((e) => e.company === 'NeoSOFT Technologies'),
  },
  {
    company: 'CoffeeBeans Technologies',
    totalPeriod: 'Jun 2020 – Jan 2021 · 7 months',
    color: '#f472b6',
    roles: EXPERIENCE.filter((e) => e.company === 'CoffeeBeans Technologies'),
  },
  {
    company: 'Hippo Cabs',
    totalPeriod: 'Jan 2019 – Jun 2020 · 1.5 years',
    color: '#fbbf24',
    roles: EXPERIENCE.filter((e) => e.company === 'Hippo Cabs'),
  },
]

export const CERTIFICATIONS = [
  {
    name: 'Claude with Anthropic API',
    issuer: 'Anthropic',
    date: 'Mar 2026',
    id: 'cnq2k5ahone6',
    icon: '🏅',
  },
  {
    name: 'Model Context Protocol: Advanced Topics',
    issuer: 'Anthropic',
    date: 'Apr 2026',
    id: 'fvse7rs9nw2t',
    icon: '🏅',
  },
  {
    name: 'Claude Code in Action',
    issuer: 'Anthropic',
    date: '2026',
    id: '',
    icon: '⚡',
  },
  {
    name: 'Intro to Model Context Protocol (MCP)',
    issuer: 'Anthropic',
    date: '2026',
    id: '',
    icon: '⚡',
  },
  {
    name: 'AI Fluency: Frameworks & Foundations',
    issuer: 'Anthropic',
    date: '2026',
    id: '',
    icon: '🎓',
  },
]
