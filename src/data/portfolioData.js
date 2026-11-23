import portraitImg from '../assets/jerry-felix.jpeg';
import ebuyImg from '../assets/project-workspace.jpg';
import enterpriseImg from '../assets/project-code.jpg';
import aiDevImg from '../assets/project-ai-developer.jpg';
import aiJarvisImg from '../assets/project-ai-jarvis.jpg';

import {
  FaCode,
  FaServer,
  FaBrain,
  FaDatabase,
  FaCloud,
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGithub,
  FaLocationDot,
  FaDocker,
  FaPython,
  FaReact,
  FaLinux,
  FaAngular,
  FaGolang,
  FaNetworkWired,
  FaDiagramProject,
  FaCubes,
  FaGitAlt,
  FaLink,
  FaUsersGear,
  FaVectorSquare,
} from 'react-icons/fa6';

import {
  SiDotnet,
  SiNextdotjs,
  SiPostgresql,
  SiMongodb,
  SiClickhouse,
  SiElasticsearch,
  SiApachekafka,
  SiVercel,
  SiLeetcode,
  SiCodeforces,
  SiGit,
} from 'react-icons/si';

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const heroData = {
  name: 'Jerry Felix',
  role: 'Full Stack Developer',
  eyebrow: 'Full Stack Developer | Backend Development | AI Solutions',
  headline: 'Building scalable full-stack applications, robust backend systems, and AI-driven solutions.',
  bio: 'Full Stack Developer with 2+ years of experience spanning backend engineering, technical training, and full stack development. Experienced in C#, ASP.NET Core, Angular, React, Golang, PostgreSQL, and distributed systems. Skilled in building REST APIs, secure enterprise applications, and data-driven solutions; currently contributing to ePUB application automation while expanding MEAN-stack and Generative AI expertise.',
  focus: 'Full Stack, ePUB Automation & AI Solutions',
  portraitImage: portraitImg,
  portraitCaption: 'Full Stack Developer with 2+ years of experience in enterprise backend systems, modern web apps, and AI solutions.',
  resumeUrl: './resume.pdf',
  socials: [
    { label: 'GitHub', href: 'https://github.com/jerry-fab', icon: FaGithub },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/jerry-c-622775391', icon: FaLinkedin },
    { label: 'LeetCode', href: 'https://leetcode.com/u/AycV90mOOK/', icon: SiLeetcode },
    { label: 'Codeforces', href: 'https://codeforces.com/profile/Jerry_fab', icon: SiCodeforces },
  ],
};

export const statsData = [
  { value: '2+', label: 'Years of industry experience' },
  { value: '2', label: 'Enterprise security applications' },
  { value: '5', label: 'Core project tracks across product and AI work' },
];

export const experienceData = [
  {
    role: 'Trainee Full Stack Developer',
    company: 'Lumina Datamatics',
    location: 'Chennai, India',
    period: 'Aug 2026 - Present',
    points: [
      "Learning the ePUB web application's end-to-end workflow and existing modules while contributing to automation functionalities.",
      'Using the MEAN stack, PostgreSQL, and Python to contribute to ePUB automation functionality; assisting with feature analysis, fixes, and enhancements under guidance.',
      'Building practical understanding of frontend-backend integration, automation, and product development practices.',
    ],
  },
  {
    role: 'Backend Developer',
    company: 'Sardonyx Technologies Pvt. Ltd.',
    location: 'Thanjavur, India',
    period: 'Jun 2024 - May 2026',
    points: [
      'Contributed to two enterprise-grade security applications: Site Management System and Vehicle Management System.',
      'Developed secure backend services and REST APIs using ASP.NET Core and microservice-based architecture; implemented role-based access control (RBAC) for site and vehicle workflows.',
      'Used PostgreSQL for transactional data, ClickHouse for analytics, Elasticsearch for search, and Kafka for event-driven processing.',
      'Supported testing, deployments, and production issue resolution in collaboration with cross-functional teams.',
    ],
  },
  {
    role: 'Trainee Backend Developer',
    company: 'Sardonyx Technologies Pvt. Ltd.',
    location: 'Thanjavur, India',
    period: 'Oct 2023 - Apr 2024',
    points: [
      'Completed a six-month technical training program focused on real-time backend development.',
      'Built foundational experience with .NET, REST APIs, SQL optimization, version control, internal modules, and code reviews.',
    ],
  },
];

export const stackData = [
  {
    title: 'Programming',
    icon: FaCode,
    items: [
      { label: 'C# / .NET', icon: SiDotnet },
      { label: 'Python', icon: FaPython },
      { label: 'Golang', icon: FaGolang },
      { label: 'Angular', icon: FaAngular },
      { label: 'React', icon: FaReact },
      { label: 'Next.js', icon: SiNextdotjs },
    ],
  },
  {
    title: 'Backend & Architecture',
    icon: FaServer,
    items: [
      { label: 'ASP.NET Core', icon: SiDotnet },
      { label: 'REST APIs', icon: FaNetworkWired },
      { label: 'Microservices', icon: FaDiagramProject },
      { label: 'System Design', icon: FaCubes },
      { label: 'Docker', icon: FaDocker },
      { label: 'CI/CD', icon: FaGitAlt },
    ],
  },
  {
    title: 'AI & Automation',
    icon: FaBrain,
    items: [
      { label: 'LLMs & RAG', icon: FaBrain },
      { label: 'LangChain', icon: FaLink },
      { label: 'LangGraph', icon: FaDiagramProject },
      { label: 'CrewAI', icon: FaUsersGear },
      { label: 'Vector Search', icon: FaVectorSquare },
    ],
  },
  {
    title: 'Databases & Search',
    icon: FaDatabase,
    items: [
      { label: 'PostgreSQL', icon: SiPostgresql },
      { label: 'MongoDB', icon: SiMongodb },
      { label: 'ClickHouse', icon: SiClickhouse },
      { label: 'Elasticsearch', icon: SiElasticsearch },
      { label: 'Qdrant', icon: FaVectorSquare },
    ],
  },
  {
    title: 'Messaging & Cloud',
    icon: FaCloud,
    items: [
      { label: 'Git', icon: SiGit },
      { label: 'GitHub', icon: FaGithub },
      { label: 'Kafka', icon: SiApachekafka },
      { label: 'Linux', icon: FaLinux },
      { label: 'Vercel', icon: SiVercel },
    ],
  },
];

export const projectsData = [
  {
    title: 'DocGen Engine',
    label: 'Automation / Tooling',
    image: enterpriseImg,
    description:
      'Automates documentation generation for Git repositories, streamlining developer workflows, code analysis, and repo onboarding.',
    tags: ['Git', 'Automation', 'Documentation', 'Python', 'DevTools'],
    link: null,
  },
  {
    title: 'Enterprise Security Systems',
    label: 'Industry Work',
    image: aiDevImg,
    description:
      'Site & Vehicle Management Systems built with ASP.NET Core microservices, Kafka, PostgreSQL, ClickHouse, and RBAC.',
    tags: ['.NET Core', 'REST APIs', 'PostgreSQL', 'ClickHouse', 'Kafka', 'Elasticsearch'],
    link: null,
  },
  {
    title: 'EBuy – Ecommerce Application',
    label: 'Featured Project',
    image: ebuyImg,
    description:
      'Full stack ecommerce web application built with React, featuring product browsing, authentication, and cart flows.',
    tags: ['React', 'Vercel', 'REST APIs', 'State Management'],
    link: 'https://p-sarva.vercel.app/login',
  },
  {
    title: 'AI Developer Agent',
    label: 'In Progress',
    image: aiDevImg,
    description:
      'Automation-first agent flow with vector-backed execution built using LLMs, LangGraph, Qdrant, and CrewAI.',
    tags: ['LLMs', 'RAG', 'Qdrant', 'LangGraph', 'CrewAI'],
    link: null,
  },
  {
    title: 'AI Personal Assistant Agent',
    label: 'In Progress',
    image: aiJarvisImg,
    description:
      'Memory-driven intelligent assistant using vector databases, search pipelines, and automated agentic workflow chains.',
    tags: ['LLMs', 'RAG', 'Vector DB', 'AI Agents'],
    link: null,
  },
];

export const contactData = {
  heading: "Let's connect",
  subheading: 'Open to Full Stack, Backend and AI-systems opportunities.',
  email: 'jerrysha1317@gmail.com',
  items: [
    {
      label: 'Email',
      value: 'jerrysha1317@gmail.com',
      href: 'mailto:jerrysha1317@gmail.com',
      icon: FaEnvelope,
    },
    {
      label: 'Phone',
      value: '+91 93453 64086',
      href: 'tel:+919345364086',
      icon: FaPhone,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/jerry-c-622775391',
      href: 'https://linkedin.com/in/jerry-c-622775391',
      icon: FaLinkedin,
    },
    {
      label: 'GitHub',
      value: 'github.com/jerry-fab',
      href: 'https://github.com/jerry-fab',
      icon: FaGithub,
    },
    {
      label: 'Location',
      value: 'Thanjavur, Tamil Nadu, India',
      href: '#contact',
      icon: FaLocationDot,
    },
  ],
};
