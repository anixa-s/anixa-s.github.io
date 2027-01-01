export const profile = {
  name: 'Anika Singh',
  shortBio:
    'Grade 12 IB Student @ Glenforest Secondary School | AI/ML Researcher @ MIT CSAIL & Synthica | building BlazeAI | former Full-Stack Dev Intern @ Daylily AI',
  about:
    "I'm Anika, an aspiring computer scientist interested in the intersection of using AI for social impact. Outside of tech, I am an avid sports watcher and enjoy playing badminton at the regional level.",
  location: 'Mississauga, Ontario, Canada',
  timezone: 'America/Toronto',
  email: 'anikasingh715@gmail.com',
  resume: '/Anika-Singh-Resume.pdf',
  links: {
    github: 'https://github.com/anixa-s',
    linkedin: 'https://www.linkedin.com/in/anikaasingh/',
    substack: 'https://substack.com/@anixaas',
    contact: '#contact',
  },
} as const

export const nav = [
  { label: 'index', href: '#top' },
  { label: 'work', href: '#work' },
  { label: 'projects', href: '#projects' },
  { label: 'writing', href: '#writing' },
  { label: 'about', href: '#about' },
  { label: 'contact', href: '#contact' },
] as const

export const experience = [
  { organization: 'MIT CSAIL', role: 'AI/ML Researcher', period: 'current' },
  { organization: 'Synthica', role: 'AI/ML Researcher', period: 'current' },
  { organization: 'Daylily AI', role: 'Full-Stack Developer Intern', period: 'former' },
  { organization: 'Algoverse', role: 'AI/ML Researcher', period: 'June 2025' },
  { organization: 'Crackd', role: 'Intern', period: 'June 2025' },
  { organization: 'Dyne Research', role: 'STEM Researcher', period: 'May 2025' },
]

export const skills = ['Python', 'Machine Learning', 'Data Analysis', 'SQL', 'R', 'HTML/CSS/JS']

export const blazeAI = {
  title: 'BlazeAI',
  description:
    'BlazeAI combines satellite imagery and AI models to forecast wildfire risk early, so communities can act before fires spread.',
  href: 'https://blazeai.framer.website',
}

export const framerProjectSlots = [
  {
    title: 'Selective Forgetting-Aware Optimization',
    label: 'GitHub · sfao',
    year: '2025',
    description:
      'A continual learning method that regulates gradient directions through selective projection and per-layer gating to mitigate catastrophic forgetting while preserving adaptability.',
    href: 'https://github.com/anixa-s/sfao',
  },
  {
    title: 'BlazeAI wildfire risk simulation',
    label: 'GitHub · blazeai_mvp',
    year: '2025',
    description:
      'An AI-powered wildfire risk and damage simulation for Canadian communities, built as the second phase of the Dyne project.',
    href: 'https://github.com/anixa-s/blazeai_mvp',
  },
  {
    title: 'RAG Model for Efficient PDF Information Retrieval',
    label: 'GitHub · rag_model',
    year: '2024',
    description:
      'A retrieval-augmented generation tool that helps IB students and educators ask natural-language questions over long PDFs and retrieve relevant answers quickly.',
    href: 'https://github.com/anixa-s/rag_model',
  },
] as const

export const publication = {
  title: 'Mitigating Forgetting in Continual Learning with Selective Gradient Projection',
  venue: 'ACL Anthology',
  year: '2025',
  href: 'https://aclanthology.org/2025.ijcnlp-srw.25/',
}
