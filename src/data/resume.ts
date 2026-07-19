export const profile = {
  name: 'Hamza Ali',
  role: 'Full Stack Engineer',
  tagline: 'Crafting fast, accessible, and beautifully animated interfaces.',
  summary:
    'Full stack engineer with 2+ years of experience building responsive, production-grade web applications end-to-end. I spent 15 months at Cognitive IT Solutions as a front-end developer, then joined Codefied in April 2025 — starting as a front-end developer and growing into a full stack (MERN) role, now covering both front-end and back-end development across client service projects and in-house products alike.',
  email: 'hamzavarin@gmail.com',
  phone: '+92 315 2291029',
  github: 'https://github.com/hamza-codefied',
  location: 'Garden West, Karachi, Sindh, 74450, Pakistan',
} as const;

export type Experience = {
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  description: string;
};

export const experience: Experience[] = [
  {
    role: 'Full Stack Developer (MERN)',
    company: 'Codefied',
    location: 'Karachi, Sindh, Pakistan',
    start: 'Apr 2025',
    end: 'Present',
    description:
      'Joined as a front-end developer and grew into a full stack role, now owning both front-end and back-end development end-to-end with the MERN stack — building and maintaining features across client service projects as well as in-house products.',
  },
  {
    role: 'Front-End Developer',
    company: 'Cognitive IT Solutions',
    location: 'Karachi, Sindh, Pakistan',
    start: 'Jan 2024',
    end: 'Apr 2025',
    description:
      'Spent 15 months developing and maintaining high-quality, responsive front-end web applications using modern JavaScript frameworks like React.',
  },
  {
    role: 'Front-End Developer',
    company: 'Johar Software House',
    location: 'Karachi, Sindh, Pakistan',
    start: 'Oct 2023',
    end: 'Dec 2023',
    description:
      'Translated designs and wireframes into clean, efficient, reusable code, implementing responsive design principles to create exceptional user experiences across different screen sizes and devices.',
  },
];

export type Education = {
  school: string;
  field: string;
  start: string;
  end: string;
};

export const education: Education[] = [
  {
    school: 'Bahria University',
    field: 'Computer Science',
    start: 'Jan 2020',
    end: 'Jan 2024',
  },
  {
    school: "Saint Michael's Convent School",
    field: 'A Levels',
    start: '2018',
    end: '2020',
  },
  {
    school: "Saint Michael's Convent School",
    field: 'O Levels',
    start: '2016',
    end: '2018',
  },
];

export const skillGroups: { label: string; icon: string; skills: string[] }[] = [
  {
    label: 'Languages',
    icon: '{ }',
    skills: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'],
  },
  {
    label: 'Frontend & Frameworks',
    icon: '⚛',
    skills: ['React JS', 'Next JS', 'Redux Toolkit', 'Context API', 'React Router', 'React Query'],
  },
  {
    label: 'Styling & UI',
    icon: '◆',
    skills: ['Tailwind CSS', 'Bootstrap', 'Sass/SCSS', 'Framer Motion', 'Material UI', 'shadcn/ui'],
  },
  {
    label: 'Backend & APIs',
    icon: '⇄',
    skills: ['Node JS', 'Express JS', 'REST APIs', 'MongoDB', 'Firebase', 'JWT Auth'],
  },
  {
    label: 'Tooling & Workflow',
    icon: '⚙',
    skills: ['Git & GitHub', 'Vite', 'Webpack', 'npm/Yarn', 'ESLint & Prettier', 'Postman', 'Figma'],
  },
  {
    label: 'Testing & Deployment',
    icon: '☁',
    skills: ['Jest', 'React Testing Library', 'Vercel', 'Netlify', 'CI/CD'],
  },
];

export type Project = {
  name: string;
  description: string;
  url: string;
  tags: string[];
  /** Populated once project screenshots are available — powers the 3D image carousel. */
  images?: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: 'AI Pro Resume',
    description:
      'An online resume builder that helps job seekers create polished, ATS-friendly resumes in minutes.',
    url: 'https://aiproresume.com/',
    tags: ['React', 'AI', 'SaaS'],
    featured: true,
  },
  {
    name: 'Cognitive IT Solutions',
    description:
      'Corporate website for Cognitive IT Solutions, built for performance and a clean professional presence.',
    url: 'https://cognitiveitsolutions.ca/',
    tags: ['React', 'Corporate'],
    featured: true,
  },
  {
    name: 'Charged',
    description:
      'Transform your legal practice with AI-powered technology. Streamline your legal workflow, increase accuracy, and save time with a comprehensive legal technology platform.',
    url: 'https://charged.vercel.app/',
    tags: ['React', 'AI', 'LegalTech'],
    featured: true,
  },
  {
    name: 'Codefied',
    description:
      "From customer-facing products to the systems behind your business — helping teams build, operate, and scale with confidence.",
    url: 'https://beta.codefied.co/',
    tags: ['React', 'Agency', 'Corporate'],
    featured: true,
  },
  {
    name: 'Voca',
    description:
      "AI voice agents for every business conversation. The future of real estate isn't more hiring or more tools — human-guided AI agents run execution end to end.",
    url: 'https://voca.codefied.co/',
    tags: ['React', 'AI', 'SaaS'],
    featured: true,
  },
  {
    name: 'Sprinto',
    description:
      'A centralized hub for software agencies linking project management, development pipelines, QA automation, HR, sales operations, and real-time data analytics.',
    url: 'https://sprinto-landing-steel.vercel.app/',
    tags: ['Nest.js', 'PostgreSQL', 'Socket.IO'],
    featured: true,
  },
  {
    name: 'Dispatchly',
    description:
      'Freight & logistics CRM built on multi-tenant, low-latency Fastify services hosting standalone Owner and Tenant API implementations, with integrated deployment automation.',
    url: 'https://dispatchly-landing.vercel.app/',
    tags: ['Fastify', 'Sequelize', 'Multi-tenant'],
  },
  {
    name: 'Ocais Global',
    description:
      "Build an AI-driven business that scales itself — elevating a site's visibility effortlessly with AI, where smart technology meets user-friendly SEO tools.",
    url: 'https://ocais-global.vercel.app/',
    tags: ['React', 'AI', 'SEO'],
  },
  {
    name: 'Voctuber',
    description:
      "Built to make every conversation count — an AI that never misses a call, never drops a lead, and never stops improving.",
    url: 'https://voctuber.techvadersinc.com/',
    tags: ['React', 'AI', 'SaaS'],
  },
  {
    name: 'Sharp HMS',
    description:
      'A multi-tier hospitality platform featuring real-time room status updates, automated guest notifications, hierarchical data isolation, and comprehensive accommodation management, built on the MERN stack.',
    url: 'https://supasystem.co.uk/login',
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
  {
    name: 'IMS',
    description:
      'An inventory and asset tracking application with automated barcode and QR-code workflow scanning, warehouse mapping, and structural audit histories.',
    url: 'https://ims.rainkingsystems.com/login',
    tags: ['React', 'Node.js', 'Express'],
  },
  {
    name: 'AssetSphere',
    description:
      'Manage your fleet with confidence — track hardware, centralize identities, provision tools, and audit credentials from one secure enterprise resource management dashboard.',
    url: 'https://assets-management.codefied.online/',
    tags: ['React', 'Dashboard', 'Enterprise'],
  },
  {
    name: 'Leasescores',
    description:
      'Know before you sign the lease. Verified reviews for North Carolina landlords and tenants across Raleigh, Durham, Charlotte, Asheville, and beyond.',
    url: 'https://leasescores-web.vercel.app/',
    tags: ['React', 'Reviews', 'Real Estate'],
  },
  {
    name: 'TechVaders',
    description:
      'A full-stack software development company site for a team helping startups and enterprises build AI-powered mobile apps, enterprise platforms, IoT ecosystems, and scalable eCommerce experiences.',
    url: 'https://www.techvadersinc.com/',
    tags: ['React', 'Agency', 'Corporate'],
  },
  {
    name: 'Ginza Accounting',
    description:
      'A comprehensive business management solution streamlining accounting, inventory, and financial operations — invoicing, purchase and sales orders, returns, payments, ledgers, and financial reports in one platform.',
    url: 'https://www.ginza.com.pk/login',
    tags: ['Accounting', 'Dashboard', 'ERP'],
  },
  {
    name: 'Coneja',
    description:
      "Maps your menstrual cycle to the four inner seasons — each with its own hormonal reality, nutritional needs, and energetic wisdom. Stop fighting your biology, start living with it.",
    url: 'https://meek-luna-cycle-guide.base44.app/',
    tags: ['Base44', 'Health', 'Wellness'],
  },
  {
    name: 'Cric PR',
    description:
      "Cricket's new digital playground. Create your cricket profile, manage live scores, and rule your stats — all from one powerful admin panel.",
    url: 'https://admin.cricpr.com/login',
    tags: ['React', 'Live Scoring', 'Sports'],
  },
  {
    name: 'Luton Sylhet',
    description:
      'The story behind the Luton Sylhet Division Cup and its mission to promote football excellence across all participating districts through passion, dedication, and community spirit.',
    url: 'https://futsal-league.netlify.app/',
    tags: ['React', 'Sports', 'Community'],
  },
  {
    name: 'Go Cart',
    description:
      'Find the cheapest cart in seconds. Search, compare, and save money on everyday groceries across all major stores in one place.',
    url: 'http://98.82.167.42/search',
    tags: ['Search', 'E-commerce', 'Comparison'],
  },
];

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
] as const;
