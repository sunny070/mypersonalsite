import portrait from '../image/pro.webp';
import resumePdf from '../components/Resume.pdf';

export const PROFILE = {
  name: 'Sunny Kumar',
  initials: 'SK',
  title: 'Full Stack Software Engineer | AI & Forward Deployed Engineering Enthusiast',
  tagline: 'Building software that solves real-world business problems.',
  heroHeadline: 'Building Digital Experiences That Make an Impact.',
  heroIntro:
    'Building software that solves real-world business problems. Software Engineer at Mizoram State e-Governance Society (MSeGS) since June 2022, delivering production government and enterprise platforms with Laravel, PHP, Vue.js, Inertia.js, Livewire, and MySQL.',
  availabilityText: 'Software Engineer @ MSeGS · Since June 2022',
  location: 'Aizawl, Mizoram, India',
  email: 'sunnykumark070@gmail.com',
  phone: '+91 986-373-6583',
  githubUsername: 'sunny070',
  githubUrl: 'https://github.com/sunny070',
  linkedinUrl: 'https://www.linkedin.com/in/sunny-kumar-35877a16a/',
  portfolioUrl: 'https://mypersonalsitee.vercel.app/',
  portrait,
  resumePdf,
};

export const ABOUT = {
  eyebrow: 'About Me',
  title: 'Engineering reliable public-sector and enterprise software from concept to production.',
  paragraphs: [
    'After graduating with a B.Tech in Computer Science and Engineering from the National Institute of Technology (NIT) Mizoram, I joined the Mizoram State e-Governance Society (MSeGS) as a Software Engineer on 01 June 2022.',
    'Across government e-governance portals—including EMPEX (serving 23,388 users), Skill Mizoram, Mizoram Startup Mission (MSUM), and Ruangphur—I work across both frontend and backend engineering: designing relational MySQL schemas, performing data migration and SQL query optimization, crafting responsive interfaces with Vue.js, Inertia.js, Blade, Livewire, and Tailwind CSS, and integrating OAuth2 (DigiLocker), Google Maps API, and REST APIs across state departments.',
    'My focus is building scalable, dependable software architectures that serve real citizens reliably in production. Alongside my engineering role, I am pursuing an MBA from Sikkim Manipal University (SMU) and actively learning Generative AI, LLMs, RAG, and Agentic AI to grow toward modern intelligent systems.',
  ],
  pillars: [
    {
      id: 'backend',
      label: 'Backend & Data Engineering',
      summary:
        'PHP, Laravel, Livewire, Blade, OAuth2, MySQL schema design, data migration/validation, and SQL query optimization.',
    },
    {
      id: 'frontend',
      label: 'Modern Frontend Delivery',
      summary:
        'Vue.js, Inertia.js, React, JavaScript, and responsive mobile-first interfaces built with Tailwind CSS, HTML5, and CSS3.',
    },
    {
      id: 'integrations',
      label: 'REST, OAuth2 & Map APIs',
      summary:
        'Production API integrations including DigiLocker OAuth2, National Career Service (NCS) upgrades, and Google Maps API.',
    },
    {
      id: 'growth',
      label: 'Continuous AI Exploration',
      summary:
        'Building on Python ML experience while actively learning Generative AI, LLMs, RAG, and Agentic AI alongside an MBA at SMU.',
    },
  ],
};

export const SKILL_GROUPS = [
  {
    id: 'backend',
    name: 'Backend',
    badge: 'Production Core',
    tone: 'primary',
    description: 'Server-side architecture, authentication, templating, and reactive PHP workflows.',
    skills: [
      { name: 'PHP', context: 'Server-side application logic & services', icon: 'php' },
      { name: 'Laravel', context: 'Enterprise MVC architecture & production APIs', icon: 'laravel' },
      { name: 'Laravel Blade', context: 'Server-rendered modular templates', icon: 'blade' },
      { name: 'Livewire', context: 'Dynamic full-stack PHP UI components', icon: 'livewire' },
      { name: 'OAuth2', context: 'DigiLocker secure citizen authentication', icon: 'api' },
    ],
  },
  {
    id: 'frontend',
    name: 'Frontend',
    badge: 'Production Core',
    tone: 'primary',
    description: 'Reactive SPAs, hybrid Laravel monoliths, and responsive mobile-first UIs.',
    skills: [
      { name: 'Vue.js', context: 'Interactive web modules & map tracking UIs', icon: 'vue' },
      { name: 'Inertia.js', context: 'Modern Laravel + Vue monolith bridge', icon: 'inertia' },
      { name: 'JavaScript', context: 'ES6+ client state & asynchronous APIs', icon: 'js' },
      { name: 'React', context: 'Component-driven SPA interfaces', icon: 'react' },
      { name: 'Tailwind CSS', context: 'Responsive mobile-first UI systems', icon: 'css' },
      { name: 'HTML5', context: 'Semantic, accessible document structure', icon: 'html' },
      { name: 'CSS3', context: 'Modern Grid, Flexbox & custom design tokens', icon: 'css' },
    ],
  },
  {
    id: 'database',
    name: 'Database',
    badge: 'Data Engineering',
    tone: 'emerald',
    description: 'Normalized relational modeling, data integrity, and query performance.',
    skills: [
      {
        name: 'MySQL',
        context: 'Schema design, data migration, validation & SQL query optimization',
        icon: 'mysql',
      },
    ],
  },
  {
    id: 'integration',
    name: 'Development & Integration',
    badge: 'APIs & Tooling',
    tone: 'emerald',
    description: 'Cross-department API synchronization, map services, and developer workflows.',
    skills: [
      { name: 'REST APIs', context: 'Inter-departmental data sync & JSON contracts', icon: 'api' },
      {
        name: 'Third-party API integrations',
        context: 'DigiLocker API, Google Maps API & NCS API upgrades',
        icon: 'webhook',
      },
      { name: 'Git', context: 'Version control, branching & release history', icon: 'git' },
      { name: 'GitHub', context: 'Repository hosting & collaboration', icon: 'github' },
      { name: 'Postman', context: 'API testing, debugging & contract validation', icon: 'api' },
    ],
  },
  {
    id: 'exploring',
    name: 'Currently Exploring',
    badge: 'Learning & Upskilling',
    tone: 'amber',
    description: 'Emerging AI engineering concepts I am actively studying outside core production roles.',
    skills: [
      { name: 'Generative AI', context: 'Exploring foundation model capabilities', icon: 'spark' },
      { name: 'LLMs', context: 'Prompting, structured outputs & evaluation', icon: 'cpu' },
      { name: 'RAG', context: 'Retrieval-augmented grounding patterns', icon: 'layers' },
      { name: 'Agentic AI', context: 'Tool-using workflows & multi-step reasoning', icon: 'bot' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'empex',
    title: 'EMPEX – Mizoram Employment Exchange',
    category: 'government',
    categoryLabel: 'Government Production Portal',
    status: 'Production · 23,388 Users',
    liveUrl: 'https://empex.mizoram.gov.in/',
    githubUrl: null,
    domain: 'empex.mizoram.gov.in',
    stack: ['Laravel', 'Blade', 'Livewire'],
    shortDescription:
      'Official state employment exchange portal serving 23,388 users for the Department of Labour, Employment, Skill Development & Entrepreneurship (LESDE), Government of Mizoram.',
    contribution:
      'Developed EMPEX using Laravel, Blade, and Livewire—implementing job-seeker registration, backend data-management functionality, DigiLocker OAuth2 integration, National Career Service (NCS) API upgrades, sponsorship management, and data exports.',
    features: [
      'Job-seeker registration and backend data-management serving 23,388 users',
      'DigiLocker OAuth2 integration for verified citizen document access',
      'National Career Service (NCS) API upgrades for central portal synchronization',
      'Sponsorship management and structured data export functionality',
      'End-to-end employment-related citizen and officer workflows',
    ],
    previewTheme: 'sky',
    previewMeta: {
      department: 'LESDE Dept · 23,388 Users',
      modules: ['DigiLocker OAuth2', 'NCS API Upgrades', 'Sponsorship Mgmt', 'Data Export'],
      kind: 'portal',
    },
  },
  {
    id: 'skill-mizoram',
    title: 'Skill Mizoram',
    category: 'government',
    categoryLabel: 'Government Production Portal',
    status: 'Production · Live',
    liveUrl: 'https://skillmizoram.in/',
    githubUrl: null,
    domain: 'skillmizoram.in',
    stack: ['Production Web Platform'],
    shortDescription:
      'Digital skill-development platform providing access to courses and training programmes across Mizoram for the Labour, Employment, Skill Development & Entrepreneurship Department.',
    contribution:
      'Contributed to application development and ongoing maintenance for Skill Mizoram’s course discovery, training tracking, and departmental workflows under MSeGS.',
    features: [
      'Digital access to state skill-development courses and vocational training programmes',
      'Centralized MIS tracking supporting youth empowerment initiatives',
      'Production web platform supporting statewide skill outreach',
    ],
    previewTheme: 'emerald',
    previewMeta: {
      department: 'LESDE Dept · Skill & Training',
      modules: ['Courses Catalog', 'Training MIS', 'Program Tracking'],
      kind: 'portal',
    },
  },
  {
    id: 'ruangphur',
    title: 'Ruangphur',
    category: 'government',
    categoryLabel: 'Social Welfare Portal',
    status: 'Production · Live',
    liveUrl: 'https://ruangphur.swta.msegs.in/',
    githubUrl: null,
    domain: 'ruangphur.swta.msegs.in',
    stack: ['Vue.js', 'Google Maps API'],
    shortDescription:
      'Digital portal for the Directorate of Social Welfare & Tribal Affairs (SWTA), Government of Mizoram, combining graveyard plot billing and interactive map tracking with bereavement support services.',
    contribution:
      'Designed and implemented the graveyard plot billing and interactive map-tracking workflows using Vue.js and the Google Maps API for the Social Welfare & Tribal Affairs Department.',
    features: [
      'Interactive graveyard plot mapping and location tracking via Google Maps API',
      'Vue.js frontend for plot allocation, billing workflows, and claim management',
      'Structured citizen and departmental verification under the MSeGS platform',
    ],
    previewTheme: 'slate',
    previewMeta: {
      department: 'SWTA · Vue.js & Maps',
      modules: ['Plot Billing', 'Google Maps API', 'Location Tracking'],
      kind: 'map',
    },
  },
  {
    id: 'msum',
    title: 'Mizoram Startup Mission (MSUM)',
    category: 'government',
    categoryLabel: 'Government Production Portal',
    status: 'Production · MSeGS',
    liveUrl: null,
    githubUrl: null,
    domain: 'MSUM · Planning & Implementation Dept',
    stack: ['Backend Modules', 'REST APIs', 'MySQL'],
    shortDescription:
      'Official startup ecosystem portal for the Planning & Programme Implementation Department, Government of Mizoram, enabling startup registration and grant-application tracking.',
    contribution:
      'Built application modules and backend functionality supporting startup registration, grant-application tracking, and departmental data workflows.',
    features: [
      'Structured startup registration and applicant profile management',
      'End-to-end grant-application submission and status tracking workflows',
      'Database-driven backend validation and departmental reporting support',
    ],
    previewTheme: 'indigo',
    previewMeta: {
      department: 'Planning & Implementation Dept',
      modules: ['Startup Registration', 'Grant Tracking', 'Backend Validation'],
      kind: 'workflow',
    },
  },
  {
    id: 'medical-referral',
    title: 'Medical Referral Mizoram',
    category: 'government',
    categoryLabel: 'Healthcare e-Governance',
    status: 'Production · Live',
    liveUrl: 'https://medicalreferralmizoram.in/',
    githubUrl: null,
    domain: 'medicalreferralmizoram.in',
    stack: ['Production Web Platform'],
    shortDescription:
      'Digital medical referral application for Mizoram’s Directorate of Hospital & Medical Education (DHME) and Health & Family Welfare Department, streamlining provisional outside-state treatment referrals.',
    contribution:
      'Supported production digital workflows facilitating structured medical referral submission and review across committee tiers.',
    features: [
      'Online application intake for provisional medical referral permissions',
      'Structured digital coordination with District Screening Committees and the Medical Referral Board',
      'Transparent status workflows aimed at reducing administrative turnaround time for patients',
    ],
    previewTheme: 'teal',
    previewMeta: {
      department: 'DHME · Health & Family Welfare',
      modules: ['Referral Intake', 'District Screening', 'Medical Board'],
      kind: 'workflow',
    },
  },
  {
    id: 'recruitment-portal',
    title: 'Recruitment Portal',
    category: 'government',
    categoryLabel: 'e-Governance Recruitment',
    status: 'Production · Live',
    liveUrl: 'https://recruitment.msegs.in/',
    githubUrl: null,
    domain: 'recruitment.msegs.in',
    stack: ['Production Web Platform'],
    shortDescription:
      'Centralized state recruitment platform hosted under MSeGS for publishing government job vacancies, handling candidate applications, and tracking recruitment progress.',
    contribution:
      'Contributed to development and ongoing production support of recruitment application workflows and candidate-facing features.',
    features: [
      'Centralized vacancy publishing across state government departments',
      'Structured online application submission and candidate tracking',
      'Transparent recruitment pipeline built for public applicant intake',
    ],
    previewTheme: 'indigo',
    previewMeta: {
      department: 'MSeGS · State Recruitment',
      modules: ['Vacancy Board', 'Candidate Intake', 'Status Tracking'],
      kind: 'portal',
    },
  },
  {
    id: 'thenzawl-golf-resort',
    title: 'Thenzawl Golf Resort',
    category: 'government',
    categoryLabel: 'Tourism & Booking Portal',
    status: 'Production · Live',
    liveUrl: 'https://thenzawlgolfresort.com/',
    githubUrl: null,
    domain: 'thenzawlgolfresort.com',
    stack: ['Production Web Platform'],
    shortDescription:
      'Official visitor information and online reservation website for Thenzawl Golf Resort, operated under the Tourism Department and Mizoram Tourism Development Authority (MTDA).',
    contribution:
      'Supported web application engineering and operational maintenance for public booking and hospitality portal workflows.',
    features: [
      'Online booking experience for the 18-hole golf course, eco-log huts, and convention spaces',
      'Day pass and visitor reservation workflows',
      'Public showcase of resort facilities, rates, and tourism guidelines',
    ],
    previewTheme: 'emerald',
    previewMeta: {
      department: 'Tourism Dept · MTDA Mizoram',
      modules: ['Golf Tee Slots', 'Eco-Log Huts', 'Day Passes'],
      kind: 'resort',
    },
  },
  {
    id: 'mizoram-calendar',
    title: 'Mizoram Calendar',
    category: 'mobile-ml',
    categoryLabel: 'Android Application',
    status: 'Mobile Application',
    liveUrl: null,
    githubUrl: null,
    domain: 'Android · MSeGS Ecosystem',
    stack: ['Android'],
    shortDescription:
      'Official Android calendar companion application built under MSeGS, bringing Mizoram’s state holidays, cultural observances, and personal reminders into a single mobile experience.',
    contribution:
      'Contributed to the Mizoram Calendar Android application within the MSeGS engineering team.',
    features: [
      'Pre-loaded Mizoram state holidays, national holidays, restricted holidays, and cultural festivals',
      'Full moon date indicators alongside monthly calendar navigation',
      'Personal event creation, custom reminders, and alarm notifications',
    ],
    previewTheme: 'sky',
    previewMeta: {
      department: 'Android App · MSeGS',
      modules: ['State Holidays', 'Festivals', 'Reminders & Alarms'],
      kind: 'mobile',
    },
  },
  {
    id: 'stock-price-prediction',
    title: 'Stock Price Prediction',
    category: 'mobile-ml',
    categoryLabel: 'Machine Learning Web App',
    status: 'ML Project · Jan 2021 – May 2022',
    liveUrl: null,
    githubUrl: null,
    domain: 'Streamlit · Python ML',
    stack: ['Python', 'Streamlit', 'Machine Learning'],
    shortDescription:
      'Interactive Streamlit machine learning web application developed to analyze historical market trends and predict stock prices for various companies.',
    contribution:
      'Designed and implemented the Python machine learning workflow and interactive Streamlit web application.',
    features: [
      'Interactive Streamlit web interface for company stock price prediction',
      'Python data preprocessing and machine learning modeling pipeline',
      'Visual trend comparison between historical and predicted price trajectories',
    ],
    previewTheme: 'amber',
    previewMeta: {
      department: 'Python & Machine Learning',
      modules: ['Streamlit UI', 'Python ML Pipeline', 'Price Forecast'],
      kind: 'chart',
    },
  },
];

export const FDE_DATA = {
  eyebrow: 'Forward Deployed Engineering',
  title: 'Beyond Code. Into Real-World Solutions.',
  subtitle:
    'Developing expertise in Forward Deployed Engineering alongside my full-time Full Stack Software Engineering work—bridging real stakeholder workflows, production systems, APIs, and emerging AI applications.',
  capabilities: [
    {
      id: 'fullstack',
      title: 'Full Stack Development',
      badge: 'Production Core',
      tone: 'primary',
      icon: 'code',
      description:
        'End-to-end web application delivery across PHP, Laravel, Blade, Livewire, Vue.js, Inertia.js, and Tailwind CSS.',
    },
    {
      id: 'apis',
      title: 'API & Third-Party Integrations',
      badge: 'Production Core',
      tone: 'primary',
      icon: 'api',
      description:
        'Connecting external platforms reliably with OAuth2 (DigiLocker), REST APIs, NCS upgrades, and Google Maps API.',
    },
    {
      id: 'database',
      title: 'Database & Backend Engineering',
      badge: 'Production Core',
      tone: 'emerald',
      icon: 'mysql',
      description:
        'Normalized MySQL schema design, legacy data migration, validation rules, and SQL query optimization.',
    },
    {
      id: 'deployment',
      title: 'Deployment & Production Problem-Solving',
      badge: 'Production Core',
      tone: 'emerald',
      icon: 'terminal',
      description:
        'Coordinating production launches, cross-team rollouts, data exports, and post-release support.',
    },
    {
      id: 'automation',
      title: 'Business Workflow Automation',
      badge: 'Applied Engineering',
      tone: 'primary',
      icon: 'layers',
      description:
        'Digitizing multi-step manual departmental approvals, tracking, and citizen registrations into auditable flows.',
    },
    {
      id: 'ai',
      title: 'Python & AI/LLM Applications',
      badge: 'Developing Expertise',
      tone: 'amber',
      icon: 'spark',
      description:
        'Building on Python ML experience while actively learning LLM integration, RAG pipelines, and Agentic AI.',
    },
  ],
  workflowSteps: [
    {
      id: 'problem',
      step: '01',
      title: 'Business Problem',
      shortTitle: 'Business Problem',
      summary:
        'Start from the operational bottleneck—slow manual approvals, fragmented records, or disconnected citizen services—before writing code.',
      deliverables: ['Identify manual friction', 'Define operational constraints', 'Clarify real users'],
      grounding: 'Example: Paper-heavy employment registration or outside-state medical referrals.',
    },
    {
      id: 'requirements',
      step: '02',
      title: 'Understand Requirements',
      shortTitle: 'Understand Requirements',
      summary:
        'Collaborate directly with domain stakeholders to map edge cases, verification stages, data formats, and compliance needs.',
      deliverables: ['Stakeholder discovery', 'Approval-tier mapping', 'Data validation rules'],
      grounding: 'Example: Aligning District Screening Committees and Medical Referral Board tiers.',
    },
    {
      id: 'design',
      step: '03',
      title: 'Design Solution',
      shortTitle: 'Design Solution',
      summary:
        'Architect relational MySQL schemas, clean REST/OAuth2 integration boundaries, and intuitive responsive UIs tailored to end users.',
      deliverables: ['Relational DB design', 'API contract planning', 'Responsive UX flows'],
      grounding: 'Example: Structuring EMPEX data exports and Ruangphur map-tracking views.',
    },
    {
      id: 'build',
      step: '04',
      title: 'Build & Integrate',
      shortTitle: 'Build & Integrate',
      summary:
        'Implement maintainable backend services, frontend interfaces, and third-party API connectors with clean validation.',
      deliverables: ['Laravel / Vue implementation', 'OAuth2 & REST connectors', 'Data migration & cleaning'],
      grounding: 'Example: DigiLocker OAuth2 integration, NCS API upgrades, and Google Maps tracking.',
    },
    {
      id: 'deploy',
      step: '05',
      title: 'Deploy',
      shortTitle: 'Deploy',
      summary:
        'Ship tested releases to production environments cleanly, coordinate cross-functional rollouts, and monitor system stability.',
      deliverables: ['Production release checks', 'SQL performance tuning', 'Post-release support'],
      grounding: 'Example: Production maintenance and rollouts across live MSeGS portals.',
    },
    {
      id: 'measure',
      step: '06',
      title: 'Measure Impact',
      shortTitle: 'Measure Impact',
      summary:
        'Evaluate real adoption, turnaround speed, data accuracy, and operational feedback to guide continuous iteration.',
      deliverables: ['User adoption tracking', 'Reporting & data exports', 'Iterative improvements'],
      grounding: 'Example: Supporting 23,388 registered users on EMPEX and transparent portal tracking.',
    },
  ],
  useCases: [
    {
      id: 'uc-recruitment',
      title: 'Digital Recruitment & Employment Platforms',
      status: 'Production · Completed',
      category: 'production',
      tone: 'emerald',
      summary:
        'End-to-end citizen registration, vacancy publishing, sponsorship management, and structured departmental exports across EMPEX (23,388 users) and Recruitment Portal.',
      stack: ['Laravel', 'Livewire', 'MySQL', 'DigiLocker OAuth2'],
    },
    {
      id: 'uc-medical',
      title: 'Medical Referral Workflow Digitization',
      status: 'Production · Completed',
      category: 'production',
      tone: 'emerald',
      summary:
        'Transforming provisional outside-state medical referral approvals into structured digital workflows across District Screening Committees and the Medical Referral Board.',
      stack: ['Production Web Workflow', 'Multi-Tier Review'],
    },
    {
      id: 'uc-analytics',
      title: 'Employee Analytics Dashboards',
      status: 'Concept · In Exploration',
      category: 'concept',
      tone: 'amber',
      summary:
        'Conceptual analytical interface exploring how SQL-backed operational records, workforce metrics, and export pipelines can surface real-time team and service insights.',
      stack: ['Concept', 'SQL Analytics', 'Data Visualization'],
    },
    {
      id: 'uc-resume-ai',
      title: 'AI-Powered Resume Analysis',
      status: 'Concept · Under Development',
      category: 'concept',
      tone: 'amber',
      summary:
        'Prototype concept applying Python and LLM/RAG extraction patterns to parse candidate profiles, highlight verified technical evidence, and summarize role alignment.',
      stack: ['Python', 'LLMs', 'RAG (Developing)'],
    },
    {
      id: 'uc-automation',
      title: 'Business Process Automation Using APIs & AI',
      status: 'Production APIs · AI Exploring',
      category: 'hybrid',
      tone: 'primary',
      summary:
        'Bridging proven cross-department REST & OAuth2 API integrations with emerging LLM-assisted workflow routing and automated document checks.',
      stack: ['REST APIs', 'OAuth2', 'Agentic AI (Exploring)'],
    },
  ],
};

export const EXPERIENCE = [
  {
    id: 'msegs',
    role: 'Software Engineer',
    organization: 'Mizoram State e-Governance Society (MSeGS)',
    duration: '01 June 2022 – Present',
    location: 'Aizawl, Mizoram',
    type: 'Full-Time · Current Role',
    current: true,
    summary:
      'Delivering full-stack frontend and backend engineering across government e-governance applications—building production systems, APIs, database architectures, and responsive interfaces.',
    highlights: [
      'Developed EMPEX (Employment Exchange Mizoram) using Laravel, Blade, and Livewire for LESDE, serving 23,388 users with job-seeker registration, backend data management, sponsorship workflows, NCS API upgrades, and data exports.',
      'Contributed to Skill Mizoram, a digital skill-development platform providing access to courses and training programmes for the Labour & Employment Department.',
      'Built application modules and backend functionality for Mizoram Startup Mission (MSUM), supporting startup registration and grant-application tracking for the Planning & Programme Implementation Department.',
      'Designed and implemented Ruangphur, a graveyard plot billing and map-tracking system using Vue.js and Google Maps API for the Social Welfare & Tribal Affairs Department.',
      'Integrated DigiLocker OAuth2 authentication and developed cross-department REST APIs to synchronize user and service data across government systems.',
      'Built mobile-first interfaces using Tailwind CSS, engineered MySQL schemas with data migration/cleaning/validation and SQL query optimization, and coordinated deployments and post-release support.',
    ],
    stack: [
      'Laravel',
      'PHP',
      'Livewire',
      'Blade',
      'Vue.js',
      'Inertia.js',
      'Tailwind CSS',
      'MySQL',
      'OAuth2',
      'REST APIs',
      'Google Maps API',
    ],
  },
  {
    id: 'dict-intern',
    role: 'Full Stack Web Developer Intern',
    organization: 'Information & Communication Technology (ICT), Government of Mizoram',
    duration: 'January 2021 – March 2021',
    location: 'Aizawl, Mizoram',
    type: 'Internship',
    current: false,
    summary:
      'Developed application functionality and web components for a New Water Connection System for the Government of Mizoram.',
    highlights: [
      'Built end-to-end citizen application and multi-stage officer review/approval functionality for the New Water Connection System.',
      'Implemented web application components using HTML, CSS, JavaScript, and Laravel.',
    ],
    stack: ['Laravel', 'PHP', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'trtc-trainee',
    role: 'Engineering Intern / Trainee',
    organization: 'Tool Room and Training Centre',
    duration: 'December 2020 – January 2021',
    location: 'Guwahati (Online)',
    type: 'Training',
    current: false,
    summary:
      'Completed foundational software engineering training focused on Core Java and object-oriented programming principles.',
    highlights: [
      'Strengthened object-oriented design fundamentals, exception handling, and core Java standard library skills.',
    ],
    stack: ['Core Java', 'OOP'],
  },
];

export const EDUCATION = [
  {
    id: 'smu-mba',
    degree: 'Master of Business Administration (MBA)',
    field: 'Business Administration & Management',
    institution: 'Sikkim Manipal University (SMU)',
    duration: 'Currently Pursuing',
    status: 'In Progress',
    current: true,
    description:
      'Expanding technical engineering experience with formal management, organizational leadership, and strategic decision-making capabilities.',
  },
  {
    id: 'nitmz-btech',
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science and Engineering',
    institution: 'National Institute of Technology, Mizoram (NIT Mizoram)',
    institutionUrl: 'https://www.nitmz.ac.in/',
    duration: 'June 2018 – May 2022',
    status: 'Completed',
    current: false,
    description:
      'Graduated in Computer Science and Engineering (CGPA: 6.36), building strong foundations in algorithms, databases, software engineering, and full-stack web development.',
  },
];
