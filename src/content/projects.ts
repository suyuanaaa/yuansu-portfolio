export interface Project {
  slug: string
  title: string
  year: number
  role: string
  tags: string[]
  summary: string
  coverColor: string
}

export const projects: Project[] = [
  {
    slug: 'signal-os',
    title: 'Signal OS',
    year: 2024,
    role: 'Product Designer',
    tags: ['0→1', 'Mobile', 'AI'],
    summary:
      'Redesigning emergency alert infrastructure for urban resilience and equitable access across diverse communities.',
    coverColor: '#1a1a2e',
  },
  {
    slug: 'verdant',
    title: 'Verdant',
    year: 2024,
    role: 'UX Lead',
    tags: ['Consumer', 'Sustainability', 'B2C'],
    summary:
      'A carbon-tracking companion that makes climate action tangible — turning abstract data into personal momentum.',
    coverColor: '#0d2818',
  },
  {
    slug: 'folio-ai',
    title: 'Folio AI',
    year: 2023,
    role: 'Design Engineer',
    tags: ['SaaS', 'AI/ML', 'B2B'],
    summary:
      'AI-powered portfolio analytics platform helping independent financial advisors grow and communicate their impact.',
    coverColor: '#1c1035',
  },
  {
    slug: 'atlas',
    title: 'Atlas',
    year: 2023,
    role: 'Product Designer',
    tags: ['Maps', 'Data Viz', 'Enterprise'],
    summary:
      'Interactive risk-mapping platform for logistics teams — turning complex supply chain data into actionable spatial insight.',
    coverColor: '#0f1f3d',
  },
  {
    slug: 'bloom',
    title: 'Bloom',
    year: 2022,
    role: 'UX Research Lead',
    tags: ['Health', 'Research', 'Mobile'],
    summary:
      'Mental wellness app designed from the ground up with trauma-informed UX principles and community-centered research.',
    coverColor: '#1f1028',
  },
]
