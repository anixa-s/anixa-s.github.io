export const profile = {
  name: 'Anika Singh',
  shortBio:
    'Grade 12 IB Student @ Glenforest Secondary School | AI/ML Researcher @ MIT CSAIL & Synthica | building BlazeAI | former Full-Stack Dev Intern @ Daylily AI',
  about:
    "I'm Anika, an aspiring computer scientist interested in the intersection of using AI for social impact. Outside of tech, I am an avid sports watcher and enjoy playing badminton at the regional level.",
  location: 'Mississauga, Canada',
  timezone: 'America/Toronto',
  email: 'anikasingh715@gmail.com',
  resume: '/Anika-Singh-Resume.pdf',
  links: {
    github: 'https://github.com/anixa-s',
    linkedin: 'https://www.linkedin.com/in/anikaasingh/',
    substack: 'https://substack.com/@anixaas',
  },
} as const

export const nav = [
  { label: 'index', href: '#top' },
  { label: 'work', href: '#work' },
  { label: 'projects', href: '#projects' },
  { label: 'research', href: '#research' },
  { label: 'about', href: '#about' },
] as const

export const experience = [
  {
    organization: 'MIT CSAIL',
    role: 'AI/ML Researcher',
    period: 'current',
    detail: 'Exploring reliable machine learning systems and the questions that make research useful beyond a single benchmark.',
  },
  {
    organization: 'Synthica',
    role: 'AI/ML Researcher',
    period: 'current',
    detail: 'Working on applied AI research with an emphasis on clear experiments, reproducible code, and practical impact.',
  },
  {
    organization: 'Daylily AI',
    role: 'Full-Stack Developer Intern',
    period: 'former',
    detail: 'Built product features across the stack and learned how thoughtful interfaces turn technical work into something people can use.',
  },
  {
    organization: 'Ascendance Foundry',
    role: 'Forward-Deployed Engineering Fellow',
    period: 'current',
    href: 'https://ascendancefoundry.com',
    detail: 'Learning by shipping: an apprenticeship model that pairs AI-native engineering practice with real client problems and close mentorship.',
  },
  {
    organization: 'HerHacks',
    role: 'Co-founder & Organizer',
    period: '2026',
    href: 'https://herhacks.ca',
    logo: '/herhacks-logo.png',
    detail: 'Helped bring a beginner-friendly women and non-binary student hackathon to life in Waterloo, coordinating the people and details behind a 12-hour build day.',
  },
  {
    organization: 'Algoverse',
    role: 'AI/ML Researcher',
    period: 'June 2025',
    href: 'https://aclanthology.org/2025.ijcnlp-srw.25/',
    detail: 'Developed Selective Forgetting-Aware Optimization (SFAO), a continual-learning method that uses selective gradient projection and per-layer gating to preserve useful knowledge while learning new tasks.',
    review: 'Paper note: the AACL 2025 work is a clear, systems-minded contribution. Its strongest idea is the balance between stability and plasticity - reducing catastrophic forgetting without freezing the model in place. The experiments make the trade-off legible and keep the method practical for resource-constrained settings.',
  },
  { organization: 'Crackd', role: 'Intern', period: 'June 2025', detail: 'Contributed to an early-stage product environment where fast iteration, ownership, and communication mattered as much as the first implementation.' },
  { organization: 'Dyne Research', role: 'STEM Researcher', period: 'May 2025', detail: 'Started the wildfire-risk research thread that grew into BlazeAI, connecting satellite data, model experimentation, and community resilience.' },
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
