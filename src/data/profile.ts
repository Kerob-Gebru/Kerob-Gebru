export type StackCategory = 'all' | 'languages' | 'frontend' | 'backend' | 'tooling';

export interface TechItem {
  name: string;
  category: Exclude<StackCategory, 'all'>;
  categoryLabel: string;
  role: string;
}

export interface FeaturedRepo {
  name: string;
  displayName: string;
  url: string;
  liveUrl?: string;
  stack: string;
  summary: string;
}

export interface LearningTopic {
  title: string;
  domain: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
}

export const PROFILE = {
  name: 'Kerob Gebru',
  username: 'Kerob-Gebru',
  role: 'Full-Stack Software Engineer',
  location: 'Addis Ababa, Ethiopia',
  availability: 'Open to Work',
  education: 'Computer Science & Engineering graduate from Adama Science and Technology University (ASTU)',
  headline: "Hello, I'm Kerob Gebru",
  summary:
    'Full-Stack Software Engineer in Addis Ababa building multi-tenant ERPs, B2B marketplaces, and scroll-driven web experiences with Next.js, NestJS, TypeScript, and PostgreSQL.',
  collaborationNote:
    'Open to collaborating on open-source projects, developer tools, AI-powered apps, and full-stack platforms.',
  githubUrl: 'https://github.com/Kerob-Gebru',
  portfolioUrl: 'https://kerob-portfolio-3d.onrender.com/',
  email: 'kerobgebru32@gmail.com',
  aboutPoints: [
    {
      index: '01',
      title: 'Full-Stack Systems',
      description:
        'Architecting multi-tenant ERPs, B2B marketplaces, and role-based dashboards with Next.js, NestJS, TypeScript, and PostgreSQL.',
    },
    {
      index: '02',
      title: 'Data & Backend',
      description:
        'Designing relational schemas with Drizzle ORM and Prisma, secure API proxies, rate-limiting handlers, and multi-language workflows.',
    },
    {
      index: '03',
      title: 'Frontend Craft',
      description:
        'Building fast, accessible interfaces using React, Vite, Tailwind CSS, Zustand, and custom SVG scroll animations.',
    },
    {
      index: '04',
      title: 'Academic Foundation',
      description:
        'Computer Science & Engineering graduate from Adama Science and Technology University (ASTU), based in Addis Ababa, Ethiopia.',
    },
    {
      index: '05',
      title: 'Current Exploration',
      description:
        'Exploring AI integrations, machine learning, prompt engineering, computer vision, and modern mobile app development.',
    },
    {
      index: '06',
      title: 'Ask Me About & Interests',
      description:
        'Next.js architecture, NestJS APIs, Drizzle/Prisma modeling, authentication systems, and full-stack delivery. Outside code: debugging backend edge cases, testing AI developer tools, and football.',
    },
  ],
  techStack: [
    { name: 'TypeScript', category: 'languages', categoryLabel: 'Language', role: 'Type-safe end-to-end architecture' },
    { name: 'JavaScript', category: 'languages', categoryLabel: 'Language', role: 'Core web & runtime engineering' },
    { name: 'Solidity', category: 'languages', categoryLabel: 'Language', role: 'Smart contract development' },
    { name: 'Next.js', category: 'frontend', categoryLabel: 'Frontend', role: 'App Router & full-stack React' },
    { name: 'React', category: 'frontend', categoryLabel: 'Frontend', role: 'Component-driven interfaces' },
    { name: 'Vite', category: 'frontend', categoryLabel: 'Frontend', role: 'Fast frontend build & dev proxy' },
    { name: 'Tailwind CSS', category: 'frontend', categoryLabel: 'Frontend', role: 'Responsive utility styling' },
    { name: 'Zustand', category: 'frontend', categoryLabel: 'Frontend', role: 'Lightweight client state stores' },
    { name: 'Node.js', category: 'backend', categoryLabel: 'Backend & Data', role: 'Server runtime & API services' },
    { name: 'NestJS', category: 'backend', categoryLabel: 'Backend & Data', role: 'Modular enterprise TypeScript APIs' },
    { name: 'PostgreSQL', category: 'backend', categoryLabel: 'Backend & Data', role: 'Relational database design' },
    { name: 'Drizzle ORM', category: 'backend', categoryLabel: 'Backend & Data', role: 'Type-safe SQL query builder' },
    { name: 'Prisma', category: 'backend', categoryLabel: 'Backend & Data', role: 'ORM & schema migrations' },
    { name: 'Docker', category: 'tooling', categoryLabel: 'Tooling', role: 'Containerized workflows' },
    { name: 'Git', category: 'tooling', categoryLabel: 'Tooling', role: 'Version control & release flow' },
  ] as TechItem[],
  featuredProjects: [
    {
      name: 'coffee-business-manager',
      displayName: 'Coffee Business Manager',
      url: 'https://github.com/Kerob-Gebru/coffee-business-manager',
      liveUrl: 'https://coffee-business-manager.onrender.com/',
      stack: 'Next.js · NestJS · TypeScript · Drizzle ORM',
      summary:
        'Multi-tenant coffee trade & cash flow ERP with inventory, processing, invoices, fleet, HR, financial reports, exchange rates, and EN/AM/OM localization.',
    },
    {
      name: 'kerob-portfolio-3D',
      displayName: 'Kerob Portfolio 3D',
      url: 'https://github.com/Kerob-Gebru/kerob-portfolio-3D',
      liveUrl: 'https://kerob-portfolio-3d.onrender.com/',
      stack: 'Next.js · TypeScript · Tailwind CSS',
      summary:
        'Scroll-driven personal portfolio featuring custom SVG landscapes, cinematic scroll animations, interactive career timeline, and a live Addis Ababa clock.',
    },
    {
      name: 'fitness-explorer',
      displayName: 'Fitness Explorer',
      url: 'https://github.com/Kerob-Gebru/fitness-explorer',
      stack: 'React · JavaScript · Zustand · Node.js',
      summary:
        'Exercise search, custom routine builder, and live workout tracker backed by a server proxy and persistent storage.',
    },
    {
      name: 'Movie-Platform',
      displayName: 'Movie Platform',
      url: 'https://github.com/Kerob-Gebru/Movie-Platform',
      stack: 'React · Vite 6 · JavaScript',
      summary:
        'Movie and series discovery interface featuring a built-in development proxy, client-side caching, rate-limit handling, and multi-provider routing.',
    },
    {
      name: 'KBCoffee',
      displayName: 'KBCoffee',
      url: 'https://github.com/Kerob-Gebru/KBCoffee',
      stack: 'Next.js · NestJS · TypeScript',
      summary: 'B2B marketplace connecting Ethiopian coffee merchants and exporters.',
    },
    {
      name: 'Blockchain-Solidity-Lap-Project',
      displayName: 'Blockchain Solidity Lab Project',
      url: 'https://github.com/Kerob-Gebru/Blockchain-Solidity-Lap-Project',
      stack: 'Solidity',
      summary: 'Smart contract engineering and decentralized lab report implementation.',
    },
  ] as FeaturedRepo[],
  statsCards: [
    {
      id: 'stats',
      title: 'GitHub Stats',
      src: 'https://github-stats-extended.vercel.app/api?username=Kerob-Gebru&show_icons=true&theme=tokyonight&hide_border=true&include_all_commits=true&count_private=true',
      alt: 'GitHub Stats for Kerob-Gebru',
    },
    {
      id: 'streak',
      title: 'GitHub Streak',
      src: 'https://github-readme-streak-stats.herokuapp.com/?user=Kerob-Gebru&theme=tokyonight&hide_border=true',
      alt: 'GitHub Streak for Kerob-Gebru',
    },
    {
      id: 'langs',
      title: 'Top Languages',
      src: 'https://github-stats-extended.vercel.app/api/top-langs/?username=Kerob-Gebru&layout=compact&langs_count=8&theme=tokyonight&hide_border=true',
      alt: 'Top Languages for Kerob-Gebru',
    },
  ],
  currentlyLearning: [
    { title: 'Machine Learning', domain: 'Applied Models' },
    { title: 'AI Systems', domain: 'Intelligent Products' },
    { title: 'Prompt Engineering', domain: 'LLM Workflows' },
    { title: 'Computer Vision', domain: 'Visual Intelligence' },
    { title: 'Mobile Apps', domain: 'Cross-Platform UI' },
  ] as LearningTopic[],
  connectLinks: [
    {
      label: 'Live Portfolio',
      handle: 'kerob-portfolio-3d.onrender.com',
      url: 'https://kerob-portfolio-3d.onrender.com/',
    },
    {
      label: 'LinkedIn',
      handle: 'kerob-gebru-108740348',
      url: 'https://www.linkedin.com/in/kerob-gebru-108740348',
    },
    {
      label: 'Email',
      handle: 'kerobgebru32@gmail.com',
      url: 'mailto:kerobgebru32@gmail.com',
    },
    {
      label: 'Instagram',
      handle: '@kerobgebru',
      url: 'https://instagram.com/kerobgebru',
    },
  ] as SocialLink[],
};
