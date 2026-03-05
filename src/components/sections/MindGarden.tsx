'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Container from '@/src/components/ui/Container'
import SectionTitle from '@/src/components/ui/SectionTitle'
import Tag from '@/src/components/ui/Tag'
import { fadeUp, fadeUpReduced, staggerContainer } from '@/src/lib/motion'
import { siteCopy } from '@/src/content/site'
import type { Lang } from '@/src/content/site'

export default function MindGarden({ lang }: { lang: Lang }) {
  const reduced = useReducedMotion()
  const itemVariants = reduced ? fadeUpReduced : fadeUp
  const copy = siteCopy[lang].mindGarden

  return (
    <section id="about" className="bg-white py-24">
      <Container>
        <motion.div
          className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Abstract illustration placeholder */}
          <motion.div variants={itemVariants}>
            <div className="relative mx-auto aspect-[4/3] max-w-md overflow-hidden rounded-3xl bg-gradient-to-br from-brand/10 via-brand-light/5 to-surface-0">
              <div className="pointer-events-none absolute -left-8 -top-8 h-48 w-48 rounded-full bg-brand/10" />
              <div className="pointer-events-none absolute bottom-8 right-8 h-32 w-32 rounded-full bg-brand/15" />
              <div className="pointer-events-none absolute right-16 top-16 h-24 w-24 rounded-full border-2 border-brand/20" />

              <svg
                className="absolute inset-0 h-full w-full opacity-50"
                viewBox="0 0 400 300"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <circle cx="200" cy="150" r="120" fill="url(#mg-g1)" />
                <circle cx="310" cy="90" r="70" fill="url(#mg-g2)" opacity="0.7" />
                <circle cx="90" cy="220" r="80" fill="url(#mg-g3)" opacity="0.6" />
                <path
                  d="M 80 160 Q 200 60 320 160 Q 200 260 80 160"
                  fill="url(#mg-g1)"
                  opacity="0.25"
                />
                <defs>
                  <radialGradient id="mg-g1" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#7c6ff7" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#7c6ff7" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="mg-g2" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#a89ef9" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#a89ef9" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="mg-g3" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#5548e0" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#5548e0" stopOpacity="0" />
                  </radialGradient>
                </defs>
              </svg>

              <div className="absolute inset-x-0 bottom-0 flex items-end p-5">
                <p className="text-xs italic text-ink-3">Illustration — coming soon</p>
              </div>
            </div>
          </motion.div>

          {/* Text content */}
          <motion.div variants={itemVariants} className="space-y-8">
            <SectionTitle subtitle={copy.subtitle}>{copy.title}</SectionTitle>

            <div className="flex flex-wrap gap-2">
              {copy.keywords.map(kw => (
                <Tag key={kw} className="px-3 py-1 text-sm">
                  {kw}
                </Tag>
              ))}
            </div>

            <div className="space-y-4 leading-relaxed text-ink-2">
              {copy.body.map((para, i) => (
                <p
                  key={i}
                  className={
                    i === copy.body.length - 1 ? 'text-sm italic text-ink-3' : undefined
                  }
                >
                  {para}
                </p>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
