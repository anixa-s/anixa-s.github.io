export const profile = {
  name: 'Anika Singh',
  role: 'ML researcher · educator',
  location: 'Mississauga, Ontario, Canada',
  timezone: 'America/Toronto',
  email: 'anikasingh715@gmail.com',
  links: {
    github: 'https://github.com/anixa-s',
    linkedin: 'https://www.linkedin.com/in/anikasingha/',
  },
} as const

export const nav = [
  { label: 'index', href: '#top' },
  { label: 'work', href: '#work' },
  { label: 'writing', href: '#writing' },
  { label: 'ethos', href: '#ethos' },
  { label: 'contact', href: '#contact' },
] as const

export type Accent = 'cobalt' | 'coral' | 'violet' | 'lime' | 'amber' | 'ink'

export const accentVar: Record<Accent, string> = {
  cobalt: 'var(--cobalt)', coral: 'var(--coral)', violet: 'var(--violet)',
  lime: 'var(--lime)', amber: 'var(--amber)', ink: 'var(--foreground)',
}

export const tintVar: Record<Accent, string> = {
  cobalt: 'var(--cobalt-tint)', coral: 'var(--coral-tint)', violet: 'var(--violet-tint)',
  lime: 'var(--lime-tint)', amber: 'var(--amber-tint)', ink: 'var(--secondary)',
}

export type Token = { text: string; accent?: Accent }

export const headline: Token[] = [
  { text: 'Researching ' },
  { text: 'machine learning', accent: 'cobalt' },
  { text: ' for systems that can ' },
  { text: 'keep learning', accent: 'coral' },
  { text: '.' },
]

export const introPara =
  'I am Anika Singh, an Ontario-based machine-learning researcher and educator. My work explores ML optimization, continual learning, and AI for climate.'

export const highlights: { tokens: Token[]; accent: Accent }[] = [
  { accent: 'cobalt', tokens: [{ text: 'Researching ' }, { text: 'ML optimization', accent: 'cobalt' }, { text: ' and reliable learning systems.' }] },
  { accent: 'violet', tokens: [{ text: 'Published on ' }, { text: 'continual learning', accent: 'violet' }, { text: ' and mitigating catastrophic forgetting.' }] },
  { accent: 'lime', tokens: [{ text: 'Exploring ' }, { text: 'AI x climate', accent: 'lime' }, { text: ' alongside core ML research.' }] },
  { accent: 'coral', tokens: [{ text: 'Teaching ' }, { text: 'math and STEM', accent: 'coral' }, { text: ' while continuing to learn in public.' }] },
  { accent: 'amber', tokens: [{ text: 'Sharing ' }, { text: 'reproducible research code', accent: 'amber' }, { text: ' through GitHub.' }] },
]

export type TabKey = 'everything' | 'projects' | 'research' | 'communities'

export const tabs: { key: TabKey; label: string }[] = [
  { key: 'everything', label: 'Everything' },
  { key: 'research', label: 'Research' },
]

export type Card = {
  title: string; tag: string; category: Exclude<TabKey, 'everything'>; year: string
  summary: string; image: string; accent: Accent; href: string
}

export const cards: Card[] = [
  {
    title: 'Selective Forgetting-Aware Optimization', tag: 'research code', category: 'research', year: '2025',
    summary: 'Open-source implementation accompanying research on mitigating catastrophic forgetting in continual learning.',
    image: '/placeholder.svg', accent: 'violet', href: 'https://github.com/anixa-s/sfao',
  },
]

export const publications = [
  {
    title: 'Mitigating Forgetting in Continual Learning with Selective Gradient Projection',
    venue: 'ACL Anthology', year: '2025', accent: 'violet' as Accent,
  },
]

export const ethos = [
  { no: '01', title: 'Research with rigor', body: 'I care about clear questions, careful experiments, and results that other people can build on.', accent: 'cobalt' as Accent },
  { no: '02', title: 'Learning is shared', body: 'Teaching and research reinforce each other. Explaining an idea clearly is part of understanding it well.', accent: 'coral' as Accent },
  { no: '03', title: 'Build in the open', body: 'Open code makes research more useful, more reproducible, and easier for the next person to extend.', accent: 'amber' as Accent },
]

export const reading = [
  { title: 'The Bitter Lesson', by: 'Rich Sutton', kind: 'essay' },
  { title: 'The Timeless Way of Building', by: 'Christopher Alexander', kind: 'book' },
  { title: 'Deep Learning with PyTorch', by: 'Stevens & Antiga', kind: 'book' },
  { title: 'How to Do Great Work', by: 'Paul Graham', kind: 'essay' },
]
