import type { ShowcaseItem } from '../components/ShowcaseCard';
import type { ProjectVisualKey } from '../components/ProjectVisual';

export interface SkillItem {
  number: string;
  title: string;
  description: string;
}

export interface ProjectItem {
  number: string;
  category: string;
  name: string;
  githubUrl: string;
  liveUrl: string;
  visuals: {
    topLeft: ProjectVisualKey;
    bottomLeft: ProjectVisualKey;
    right: ProjectVisualKey;
  };
}

export interface AssetItem {
  src: string;
  alt: string;
  label: string;
}

export const PROFILE = {
  fullName: 'MATHIVANAN R',
  heroHeading: "HI, I'M MATHIVANAN",
  heroSubtitleLines: [
    'AN AI & ML STUDENT',
    'LEARNING TO BUILD SOFTWARE,',
    'ONE PROJECT AT A TIME',
  ],
  location: 'Madurai, Tamil Nadu, India',
  college: 'SRM University, Ramapuram, Chennai',
  degree: 'B.Tech Computer Science and Engineering',
  specialization: 'Artificial Intelligence and Machine Learning',
  aboutParagraph:
    "I'm Mathivanan R from Madurai, Tamil Nadu. I'm studying B.Tech Computer Science and Engineering (AI and Machine Learning) at SRM University, Ramapuram, Chennai. I'm a beginner, learning programming and software development step by step.",
  personalEmail: 'mathi246546@gmail.com',
  studentEmail: 'mr1921@srmist.edu.in',
  linkedinUrl: 'https://www.linkedin.com/in/mathivanan-rathikannan-40902b428/',
  githubUrl: 'https://github.com/maxx1626',
} as const;

export const NAV_LINKS = [
  { label: 'ABOUT', href: '#about' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'CONTACT', href: '#contact' },
] as const;

export const HERO_AVATAR: AssetItem = {
  src: '/assets/hero-avatar.png',
  alt: 'Stylized 3D floating head avatar of Mathivanan R',
  label: '3D Avatar',
};

export const ABOUT_DECORATIONS = {
  moon: {
    src: '/assets/deco-moon.png',
    alt: 'Glossy 3D moon decoration',
    label: 'Moon',
  },
  block: {
    src: '/assets/deco-block.png',
    alt: 'Glossy 3D toy block decoration',
    label: 'Block',
  },
  smiley: {
    src: '/assets/deco-smiley.png',
    alt: 'Glossy neon 3D smiley decoration',
    label: 'Smiley',
  },
  cursor: {
    src: '/assets/deco-cursor.png',
    alt: 'Glossy 3D cursor arrow decoration',
    label: 'Cursor',
  },
} as const;

/**
 * Scrolling website-preview showcase rows built strictly from Mathivanan's real GitHub repos.
 */
export const SHOWCASE_ROW_1: ShowcaseItem[] = [
  {
    id: 'cybershield',
    variant: 'cybershield',
    repoUrl: 'https://github.com/maxx1626/CYBERSHIELD-AI',
    eyebrow: 'maxx1626/CYBERSHIELD-AI',
    title: 'CYBERSHIELD AI',
    subtitle: 'Browser-based 3D cyber-defence & SEIR threat simulation prototype.',
    tag: 'Three.js',
  },
  {
    id: 'websitex',
    variant: 'websitex',
    repoUrl: 'https://github.com/maxx1626/website.x',
    eyebrow: 'maxx1626/website.x',
    title: 'WEBSITE.X',
    subtitle: 'Cinematic single-file personal web portfolio deployed on Vercel.',
    tag: 'HTML',
  },
  {
    id: 'cwebsite',
    variant: 'cwebsite',
    repoUrl: 'https://github.com/maxx1626/C-Website',
    eyebrow: 'maxx1626/C-Website',
    title: 'C-WEBSITE',
    subtitle: 'Portfolio web build deployed live to Vercel.',
    tag: 'Vercel',
  },
  {
    id: 'mark15',
    variant: 'mark15',
    repoUrl: 'https://github.com/maxx1626/MARK-15-',
    eyebrow: 'maxx1626/MARK-15-',
    title: 'MARK-15',
    subtitle: 'Early AI exploration repository.',
    tag: 'AI',
  },
];

export const SHOWCASE_ROW_2: ShowcaseItem[] = [
  {
    id: 'madmaxx',
    variant: 'madmaxx',
    repoUrl: 'https://github.com/maxx1626/MADMAXX-s-wesite',
    eyebrow: 'maxx1626/MADMAXX-s-wesite',
    title: 'MADMAXX WEB',
    subtitle: 'TypeScript student portfolio website for AI & ML engineering.',
    tag: 'TypeScript',
  },
  {
    id: 'simlab',
    variant: 'simlab',
    repoUrl: 'https://github.com/maxx1626/cybershield-AI-',
    eyebrow: 'maxx1626/cybershield-AI-',
    title: 'SIMULATION LAB',
    subtitle: 'Five reproducible cyber-spread scenarios with seeded timelines.',
    tag: 'TypeScript',
  },
  {
    id: 'aiml',
    variant: 'aiml',
    repoUrl: 'https://github.com/maxx1626',
    eyebrow: 'SRM Ramapuram',
    title: 'AI & ML STUDENT',
    subtitle: 'Learning programming & software development step by step.',
    tag: 'B.Tech CSE',
  },
  {
    id: 'maxx',
    variant: 'maxx',
    repoUrl: 'https://github.com/maxx1626/maxx',
    eyebrow: 'maxx1626/maxx',
    title: 'MAXX',
    subtitle: 'TypeScript web project deployed on Vercel.',
    tag: 'TypeScript',
  },
];

export const SKILLS: SkillItem[] = [
  {
    number: '01',
    title: 'PROGRAMMING',
    description: 'Learning the fundamentals of writing clear, working code.',
  },
  {
    number: '02',
    title: 'SOFTWARE DEVELOPMENT',
    description: 'Learning how to plan, build and improve simple applications.',
  },
  {
    number: '03',
    title: 'ARTIFICIAL INTELLIGENCE',
    description: 'Exploring core AI concepts as part of my specialization.',
  },
  {
    number: '04',
    title: 'MACHINE LEARNING',
    description: 'Studying how models learn from data, starting with the basics.',
  },
];

/**
 * Top 3 real deployed GitHub projects from https://github.com/maxx1626
 */
export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    category: 'AI & SECURITY',
    name: 'CYBERSHIELD AI',
    githubUrl: 'https://github.com/maxx1626/CYBERSHIELD-AI',
    liveUrl: 'https://cybershield-ai-max-8c03.vercel.app',
    visuals: {
      topLeft: 'cyber-seir',
      bottomLeft: 'cyber-defence',
      right: 'cyber-network',
    },
  },
  {
    number: '02',
    category: 'WEB PORTFOLIO',
    name: 'website.x',
    githubUrl: 'https://github.com/maxx1626/website.x',
    liveUrl: 'https://websitex-nu.vercel.app',
    visuals: {
      topLeft: 'webx-palette',
      bottomLeft: 'webx-type',
      right: 'webx-horizon',
    },
  },
  {
    number: '03',
    category: 'TYPESCRIPT WEB',
    name: 'MADMAXX-s-wesite',
    githubUrl: 'https://github.com/maxx1626/MADMAXX-s-wesite',
    liveUrl: 'https://madmaxx-s-wesite.vercel.app',
    visuals: {
      topLeft: 'madmaxx-stack',
      bottomLeft: 'madmaxx-profile',
      right: 'madmaxx-horizon',
    },
  },
];
