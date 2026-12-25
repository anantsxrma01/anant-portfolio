export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  year: string;
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
  accentBg: string;
  accentText: string;
  rotation: number;
  offsetY: number;
  artwork: 'drift' | 'ops' | 'city';
  liveUrl: string;
  repoUrl: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  description: string;
  badges: Array<{
    label: string;
    color: string;
    glyph: 'code' | 'cpu' | 'layers' | 'globe' | 'zap' | 'book' | 'terminal';
  }>;
}

export interface PortfolioConfig {
  heroName: string;
  fullName: string;
  initials: string;
  roleBadge: string;
  godfatherQuote: string;
  aboutEyebrow: string;
  aboutHeadline: string;
  aboutBio: string;
  aboutTagline: string;
  aboutCta: string;
  workEyebrow: string;
  workTitle: string;
  workCaption: string;
  experienceEyebrow: string;
  experienceTitle: string;
  revealEyebrow: string;
  revealTitle: string;
  revealSubtitle: string;
  contactEyebrow: string;
  contactHeadingLine1: string;
  contactHeadingLine2: string;
  email: string;
  location: string;
  socials: Array<{ label: string; href: string }>;
  year: string;
  projects: ProjectItem[];
  experiences: ExperienceItem[];
}

export const PORTFOLIO: PortfolioConfig = {
  heroName: 'ANANT',
  fullName: 'Anant Sharma',
  initials: 'AS',
  roleBadge: '0.1 / AI-POWERED BUILDER',
  godfatherQuote: '“Kuch bhi bana sakta hoon — just point at the problem.”',
  aboutEyebrow: 'CAPO OF CODE',
  aboutHeadline: 'Built in shadow. Shipped with AI.',
  aboutBio:
    "I'm Anant Sharma — a developer who builds anything with AI. Full-stack web apps, smart automations, custom tools, or wild interactive ideas: give me the vision and I turn it into working software that hits hard and feels effortless.",
  aboutTagline: 'Kuch bhi bana sakta hoon — by using AI.',
  aboutCta: 'Inspect the work',
  workEyebrow: 'THE PORTFOLIO',
  workTitle: 'Selected work.',
  workCaption: 'Proof that sharp execution and AI-accelerated craft can ship anything.',
  experienceEyebrow: 'THE RECORD',
  experienceTitle: 'Experience.',
  revealEyebrow: 'ANANT SHARMA',
  revealTitle: 'Make an idea they can’t refuse.',
  revealSubtitle: 'AI-POWERED DEVELOPER · FULL-STACK · AUTOMATION',
  contactEyebrow: 'GET IN TOUCH',
  contactHeadingLine1: "Let's build",
  contactHeadingLine2: 'something.',
  email: 'annu82166@gmail.com',
  location: 'India',
  socials: [
    { label: 'GitHub', href: 'https://github.com/anantsxrma01' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/anant-sharma-9363932b4' },
  ],
  year: '2026',
  projects: [
    {
      id: 'drift-68',
      category: 'INTERACTIVE / WEB',
      title: 'Velocity Lab',
      year: '2026',
      role: 'AI-Assisted Build',
      summary:
        'A high-craft interactive web experience combining motion choreography, custom physics, and cinema-grade visual storytelling right in the browser.',
      highlights: [
        'Smooth 60fps scroll-linked animations and dynamic visual layers',
        'Rapid prototype-to-production build using AI engineering workflows',
        'Responsive design tuned across desktop and mobile viewports',
      ],
      stack: ['TypeScript', 'React', 'Framer Motion', 'AI Workflow'],
      accentBg: '#c9a25e',
      accentText: '#09090b',
      rotation: -2.8,
      offsetY: 22,
      artwork: 'drift',
      liveUrl: 'https://github.com/anantsxrma01',
      repoUrl: 'https://github.com/anantsxrma01',
    },
    {
      id: 'smart-ops',
      category: 'FULL-STACK / AI',
      title: 'SmartOps AI',
      year: '2025',
      role: 'Solo Builder',
      summary:
        'An operations and automation dashboard designed to eliminate repetitive busywork with intelligent AI agents, real-time insights, and instant actions.',
      highlights: [
        'Automated recurring workflows and instant reporting pipelines',
        'Clean dark-mode command interface built for speed',
        'Extensible API architecture ready for custom AI integrations',
      ],
      stack: ['React', 'Node.js', 'AI Agents', 'REST APIs'],
      accentBg: '#8b1e24',
      accentText: '#f8fafc',
      rotation: 1.2,
      offsetY: -10,
      artwork: 'ops',
      liveUrl: 'https://github.com/anantsxrma01',
      repoUrl: 'https://github.com/anantsxrma01',
    },
    {
      id: 'urban-grid',
      category: 'CONCEPT / 3D UI',
      title: 'Noir Systems',
      year: '2025',
      role: 'Creator & Dev',
      summary:
        'Bold experimental UI concepts, editorial layouts, and developer tooling built rapidly by combining strong design instinct with modern AI tooling.',
      highlights: [
        'High-contrast editorial typography paired with interactive states',
        'Modular component architecture for ultra-fast iteration',
        'Open-source experiments available on GitHub',
      ],
      stack: ['Vite', 'TypeScript', 'Tailwind', 'GenAI'],
      accentBg: '#e2c48a',
      accentText: '#0a0a0c',
      rotation: 2.8,
      offsetY: 26,
      artwork: 'city',
      liveUrl: 'https://github.com/anantsxrma01',
      repoUrl: 'https://github.com/anantsxrma01',
    },
  ],
  experiences: [
    {
      id: 'exp-1',
      period: 'PRESENT',
      role: 'AI-Powered Full-Stack Builder',
      organization: 'Independent · anantsxrma01',
      description: 'Kuch bhi bana sakta hoon — shipping websites, apps, automations, and custom tools using AI.',
      badges: [
        { label: 'AI Engineering', color: '#c9a25e', glyph: 'cpu' },
        { label: 'Automation', color: '#e2c48a', glyph: 'zap' },
        { label: 'APIs', color: '#a8a29e', glyph: 'terminal' },
      ],
    },
    {
      id: 'exp-2',
      period: 'CRAFT & STACK',
      role: 'Frontend & Product Development',
      organization: 'End-to-End Execution',
      description: 'Turning raw concepts into fast, responsive, cinematic interfaces with React, TypeScript, and modern tooling.',
      badges: [
        { label: 'TypeScript', color: '#c9a25e', glyph: 'code' },
        { label: 'React', color: '#e2c48a', glyph: 'layers' },
        { label: 'Web', color: '#a8a29e', glyph: 'globe' },
      ],
    },
    {
      id: 'exp-3',
      period: 'ALWAYS LEARNING',
      role: 'Problem Solver & Rapid Prototyper',
      organization: 'Ideas → Working Software',
      description: 'Continuously mastering new AI models, agent workflows, and engineering patterns to build faster and smarter.',
      badges: [{ label: 'Builder Mindset', color: '#c9a25e', glyph: 'book' }],
    },
  ],
};
