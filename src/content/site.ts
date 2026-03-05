// ─── All user-facing copy lives here ───────────────────────────────────────
// To update text: edit the `siteCopy` object below.
// To switch default language: change `defaultLang`.

export type Lang = 'en' | 'cn'

export interface NavLink {
  label: string
  href: string
}

export interface SocialLink {
  label: string
  href: string
}

export interface HeroCopy {
  eyebrow: string
  name: string
  tagline: string
  edu: string
  primaryCta: { label: string; href: string }
  secondaryCta: { label: string; href: string }
}

export interface MindGardenCopy {
  title: string
  subtitle: string
  body: string[]
  keywords: string[]
}

export interface SectionCopy {
  title: string
  subtitle: string
}

export interface FooterCopy {
  socialLinks: SocialLink[]
  copyright: string
}

export interface SeoCopy {
  title: string
  description: string
}

export interface SiteCopy {
  navLinks: NavLink[]
  hero: HeroCopy
  mindGarden: MindGardenCopy
  selectedWork: SectionCopy
  playground: SectionCopy
  footer: FooterCopy
  seo: SeoCopy
}

export const siteCopy: Record<Lang, SiteCopy> = {
  en: {
    navLinks: [
      { label: 'Work', href: '#work' },
      { label: 'About', href: '#about' },
      { label: 'Playground', href: '#playground' },
      { label: 'Contact', href: '#contact' },
    ],

    hero: {
      eyebrow: 'Product & Service Designer',
      name: 'YUAN SU',
      tagline: 'Where ideas feel like landscapes.',
      edu: 'MSc Candidate, PSSD — Politecnico di Milano · BEng Industrial Design — Tsinghua University',
      primaryCta: { label: 'View selected work', href: '#work' },
      secondaryCta: { label: 'Download PDF', href: '/portfolio.pdf' },
    },

    mindGarden: {
      title: 'Mind Garden',
      subtitle: 'A space where curiosity grows into craft.',
      body: [
        'I work at the intersection of systems and sensation — where rigorous structure meets the quiet intuition of what feels just right.',
        'Trained in Industrial Design at Tsinghua University, now pursuing PSSD at Politecnico di Milano, I move between service strategy and interaction craft — drawn to the moment when structure becomes lived experience.',
        'Currently open to collaborations, research, and opportunities in product and service design.',
      ],
      keywords: [
        'Systems Design',
        'Service Strategy',
        'Craft & Motion',
        'Sustainability',
        'Creative Coding',
      ],
    },

    selectedWork: {
      title: 'Selected Work',
      subtitle: 'A curated selection of product and service design work.',
    },

    playground: {
      title: 'Playground',
      subtitle: 'Experiments, prototypes, and things made just to see what happens.',
    },

    footer: {
      socialLinks: [
        { label: 'Email', href: 'mailto:yuan@example.com' },
        { label: 'LinkedIn', href: '#' },
        { label: 'GitHub', href: '#' },
      ],
      copyright: '© 2026 Yuan Su',
    },

    seo: {
      title: 'Yuan Su — Product & Service Designer',
      description:
        'Portfolio of Yuan Su — MSc Candidate in PSSD at Politecnico di Milano, BEng Industrial Design from Tsinghua University.',
    },
  },

  cn: {
    navLinks: [
      { label: '作品', href: '#work' },
      { label: '关于', href: '#about' },
      { label: '实验场', href: '#playground' },
      { label: '联系', href: '#contact' },
    ],

    hero: {
      eyebrow: '产品与服务设计师',
      name: '苏禹安',
      tagline: '让想法拥有风景的质地。',
      edu: '米兰理工大学 设计学院 PSSD 硕士在读｜清华大学 工业设计 本科',
      primaryCta: { label: '查看精选作品', href: '#work' },
      secondaryCta: { label: '下载简历', href: '/portfolio.pdf' },
    },

    mindGarden: {
      title: '思维花园',
      subtitle: '好奇心生长、概念成形的地方。',
      body: [
        '我在系统与感知之间做设计——理性的结构，与对「恰到好处」的感知直觉，相互支撑。',
        '本科就读清华大学工业设计系，现于米兰理工大学攻读 PSSD 硕士，在服务策略与交互设计之间穿行，着迷于结构转化为体验的那个瞬间。',
        '目前开放合作、研究与产品 / 服务设计方向的机会。',
      ],
      keywords: ['系统设计', '服务策略', '工艺与动效', '可持续', '创意编程'],
    },

    selectedWork: {
      title: '精选作品',
      subtitle: '产品与服务设计领域的精选项目。',
    },

    playground: {
      title: '实验场',
      subtitle: '实验、原型，以及一些只是想看看会发生什么的东西。',
    },

    footer: {
      socialLinks: [
        { label: '邮件', href: 'mailto:yuan@example.com' },
        { label: 'LinkedIn', href: '#' },
        { label: 'GitHub', href: '#' },
      ],
      copyright: '© 2026 苏禹安',
    },

    seo: {
      title: '苏禹安 — 产品与服务设计师',
      description:
        '苏禹安的设计作品集 — 米兰理工大学 PSSD 硕士在读，清华大学工业设计本科。',
    },
  },
}

export const defaultLang: Lang = 'en'
