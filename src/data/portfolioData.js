import portrait from '../image/pro.png';
import resumePdf from '../components/Resume.pdf';

export const PROFILE = {
  name: 'Sunny Kumar',
  initials: 'SK',
  title: 'Software Engineer | Full Stack Developer | Laravel & Vue.js Specialist',
  heroHeadline: 'Building Digital Experiences That Make an Impact.',
  heroIntro:
    'Software Engineer at Mizoram State e-Governance Society (MSeGS) since June 2022. I design, build, and maintain production-grade government portals and enterprise web platforms with Laravel, PHP, Vue.js, Inertia.js, Livewire, and MySQL.',
  availabilityText: 'Software Engineer @ MSeGS · Since June 2022',
  location: 'Aizawl, Mizoram, India',
  email: 'sunnykumark070@gmail.com',
  githubUsername: 'sunny070',
  githubUrl: 'https://github.com/sunny070',
  linkedinUrl: 'https://www.linkedin.com/in/sunny-kumar-35877a16a/',
  portfolioUrl: 'https://sunny070.alwaysdata.net/',
  portrait,
  resumePdf,
};

export const ABOUT = {
  eyebrow: 'About Me',
  title: 'Engineering reliable public-sector and enterprise software from concept to production.',
  paragraphs: [
    'After completing my Bachelor of Technology in Computer Science and Engineering at the National Institute of Technology (NIT) Mizoram, I stepped directly into full-time software engineering at the Mizoram State e-Governance Society (MSeGS) on 01 June 2022.',
    'Over the past several years, I have worked across the full lifecycle of production government applications and enterprise platforms—architecting relational MySQL schemas, implementing backend workflows in PHP and Laravel (with Blade and Livewire), building responsive interfaces with Vue.js, Inertia.js, and JavaScript, and integrating external REST APIs including DigiLocker and the National Career Service (NCS).',
    'My focus is building maintainable, scalable application architectures that hold up under real citizen traffic, departmental audits, and evolving policy requirements. Alongside my full-time engineering work, I am pursuing an MBA from Sikkim Manipal University (SMU) and actively learning Generative AI, LLMs, RAG pipelines, and Agentic AI to expand my capabilities toward modern intelligent systems.',
  ],
  pillars: [
    {
      id: 'backend',
      label: 'Backend & Data Engineering',
      summary: 'Laravel, PHP, Livewire, Blade, and structured MySQL database design built for long-lived production systems.',
    },
    {
      id: 'frontend',
      label: 'Modern Frontend Delivery',
      summary: 'Vue.js, Inertia.js, JavaScript, HTML5, and CSS3 crafted for responsive, accessible workflows.',
    },
    {
      id: 'integrations',
      label: 'REST & Third-Party APIs',
      summary: 'Production integration experience including DigiLocker document workflows and National Career Service (NCS) API upgrades.',
    },
    {
      id: 'growth',
      label: 'Continuous AI Exploration',
      summary: 'Currently learning Generative AI, LLMs, RAG, and Agentic AI alongside pursuing an MBA from SMU.',
    },
  ],
};

export const SKILL_GROUPS = [
  {
    id: 'backend',
    name: 'Backend',
    badge: 'Production Core',
    tone: 'primary',
    description: 'Server-side architecture, templating, and reactive full-stack PHP workflows.',
    skills: [
      { name: 'PHP', context: 'Server-side application logic & APIs', icon: 'php' },
      { name: 'Laravel', context: 'Enterprise MVC architecture & routing', icon: 'laravel' },
      { name: 'Laravel Blade', context: 'Server-rendered modular views', icon: 'blade' },
      { name: 'Livewire', context: 'Dynamic server-driven UI components', icon: 'livewire' },
    ],
  },
  {
    id: 'frontend',
    name: 'Frontend',
    badge: 'Production Core',
    tone: 'primary',
    description: 'Reactive SPAs, hybrid monoliths, and accessible cross-device interfaces.',
    skills: [
      { name: 'Vue.js', context: 'Component-driven reactive UIs', icon: 'vue' },
      { name: 'Inertia.js', context: 'Modern Laravel + Vue monolith bridge', icon: 'inertia' },
      { name: 'JavaScript', context: 'ES6+ client interactivity & DOM state', icon: 'js' },
      { name: 'HTML5', context: 'Semantic, accessible markup', icon: 'html' },
      { name: 'CSS3', context: 'Responsive Grid, Flexbox & design tokens', icon: 'css' },
    ],
  },
  {
    id: 'database',
    name: 'Database',
    badge: 'Data Layer',
    tone: 'emerald',
    description: 'Normalized schema design, indexing, and transactional integrity.',
    skills: [
      { name: 'MySQL', context: 'Relational schema design & query optimization', icon: 'mysql' },
    ],
  },
  {
    id: 'integration',
    name: 'Development & Integration',
    badge: 'Workflows & APIs',
    tone: 'emerald',
    description: 'Connecting external government/third-party systems and managing source control.',
    skills: [
      { name: 'REST APIs', context: 'Resource design, auth & JSON contracts', icon: 'api' },
      {
        name: 'Third-party API integrations',
        context: 'DigiLocker, National Career Service (NCS) & external services',
        icon: 'webhook',
      },
      { name: 'Git', context: 'Branching, code review & release history', icon: 'git' },
      { name: 'GitHub', context: 'Repository collaboration & version control', icon: 'github' },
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
    status: 'Production · Live',
    liveUrl: 'https://empex.mizoram.gov.in/',
    githubUrl: null,
    domain: 'empex.mizoram.gov.in',
    stack: ['Laravel', 'Blade', 'Livewire'],
    shortDescription:
      'Official state employment exchange portal under Mizoram’s LESDE Department connecting job seekers, employers, and employment registration workflows.',
    contribution:
      'Developed and maintained core employment exchange features in Laravel, Blade, and Livewire, including DigiLocker integration, National Career Service (NCS) API upgrades, sponsorship management, and structured data exports.',
    features: [
      'DigiLocker integration for verified citizen credential & document workflows',
      'National Career Service (NCS) API upgrades for central portal interoperability',
      'Sponsorship management workflows across departments and registered candidates',
      'Data export functionality for administrative reporting and verification',
      'End-to-end employment-related citizen and officer application features',
    ],
    previewTheme: 'sky',
    previewMeta: {
      department: 'LESDE Dept · Govt. of Mizoram',
      modules: ['DigiLocker Sync', 'NCS API v2', 'Sponsorship', 'Data Export'],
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
      'Official state skill development and youth empowerment portal under the LESDE Department, serving as an MIS for vocational training and entrepreneurship programs across Mizoram.',
    contribution:
      'Contributed to production application engineering and maintenance for state-level skill development digital workflows under MSeGS.',
    features: [
      'Centralized tracking of state skill training initiatives and vocational programs',
      'MIS portal workflows supporting youth empowerment and entrepreneurship outreach',
      'Public-facing portal for program visibility across Mizoram',
    ],
    previewTheme: 'emerald',
    previewMeta: {
      department: 'LESDE Dept · Skill & Entrepreneurship',
      modules: ['Training MIS', 'Youth Programs', 'Statewide Tracking'],
      kind: 'portal',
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
      'Engineered and supported production digital workflows facilitating structured medical referral submission and review across committee tiers.',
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
    id: 'ruangphur',
    title: 'Ruangphur',
    category: 'government',
    categoryLabel: 'Social Welfare Portal',
    status: 'Production · Live',
    liveUrl: 'https://ruangphur.swta.msegs.in/',
    githubUrl: null,
    domain: 'ruangphur.swta.msegs.in',
    stack: ['Production Web Platform'],
    shortDescription:
      'Online bereavement financial assistance and transportation reimbursement portal operated for the Directorate of Social Welfare & Tribal Affairs (SWTA), Government of Mizoram.',
    contribution:
      'Worked on production web application delivery and maintenance under MSeGS to digitize citizen bereavement support claims.',
    features: [
      'Online application submission for family financial assistance and motor-hire reimbursement',
      'Transparent departmental review and eligibility verification workflow',
      'Accessible citizen-centric portal hosted within the MSeGS ecosystem',
    ],
    previewTheme: 'slate',
    previewMeta: {
      department: 'SWTA · Govt. of Mizoram',
      modules: ['Online Claim', 'Verification', 'Reimbursement'],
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
      'Transparent recruitment pipeline built for high-concurrency public intake',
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
    status: 'ML Project',
    liveUrl: null,
    githubUrl: null,
    domain: 'Streamlit · Python ML',
    stack: ['Python', 'Streamlit', 'Machine Learning'],
    shortDescription:
      'Interactive Streamlit machine learning web application developed to explore historical stock market behavior and predict stock prices across companies.',
    contribution:
      'Designed and implemented the Python machine learning pipeline and interactive Streamlit user interface as an independent project.',
    features: [
      'Interactive Streamlit web interface for company stock price exploration',
      'Data preprocessing and predictive modeling workflow in Python',
      'Visual trend comparison for predicted versus historical price movement',
    ],
    previewTheme: 'amber',
    previewMeta: {
      department: 'Personal ML Engineering',
      modules: ['Streamlit UI', 'Python Pipeline', 'Price Forecast'],
      kind: 'chart',
    },
  },
];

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
      'Developing, integrating, and maintaining production-level government applications and enterprise web platforms across multiple Mizoram state departments.',
    highlights: [
      'Built and maintained full-stack production web applications using PHP, Laravel, Blade, Livewire, Vue.js, Inertia.js, JavaScript, and MySQL.',
      'Delivered key features on EMPEX (Mizoram Employment Exchange) using Laravel, Blade, and Livewire—including DigiLocker integration, National Career Service (NCS) API upgrades, sponsorship management, and data export functionality.',
      'Designed relational MySQL database schemas, REST APIs, and third-party API integrations tailored for citizen-scale governance workflows.',
      'Supported continuous production operations, feature enhancements, and deployments across state portals including Skill Mizoram, Medical Referral Mizoram, Ruangphur, Recruitment Portal, and Thenzawl Golf Resort.',
    ],
    stack: ['Laravel', 'PHP', 'Vue.js', 'Inertia.js', 'Livewire', 'Blade', 'MySQL', 'REST APIs'],
  },
  {
    id: 'dict-intern',
    role: 'Full Stack Web Developer – Intern',
    organization: 'Department of Information and Communication Technology (DICT)',
    duration: 'January 2021 – March 2021',
    location: 'Aizawl, Mizoram',
    type: 'Internship',
    current: false,
    summary:
      'Developed a New Water Connection System web application for the Government of Mizoram during undergraduate studies.',
    highlights: [
      'Built end-to-end citizen application, multi-stage officer review/approval, status tracking, and billing workflows.',
      'Implemented using HTML, CSS, JavaScript, and PHP with the Laravel framework.',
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
    duration: '2018 – 2022',
    status: 'Completed',
    current: false,
    description:
      'Graduated in Computer Science and Engineering, building strong foundations in algorithms, databases, software engineering, and full-stack web development.',
  },
];
