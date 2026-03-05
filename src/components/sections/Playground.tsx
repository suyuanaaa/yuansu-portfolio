'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Container from '@/src/components/ui/Container'
import SectionTitle from '@/src/components/ui/SectionTitle'
import { fadeUp, fadeUpReduced, staggerContainer } from '@/src/lib/motion'
import { siteCopy } from '@/src/content/site'
import type { Lang } from '@/src/content/site'

export default function Playground({ lang }: { lang: Lang }) {
  const reduced = useReducedMotion()
  const itemVariants = reduced ? fadeUpReduced : fadeUp
  const copy = siteCopy[lang].playground

  return (
    <section id="playground" className="bg-white py-24">
      <Container>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.div variants={itemVariants}>
            <SectionTitle subtitle={copy.subtitle}>{copy.title}</SectionTitle>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="rounded-2xl border border-dashed border-ink-4 bg-surface-0 px-8 py-16 text-center"
          >
            <p className="text-sm leading-relaxed text-ink-3">
              {lang === 'en'
                ? 'This space is reserved for experiments, interactive prototypes, and works-in-progress.'
                : '这里留给实验、交互原型与进行中的作品。'}
            </p>
            <p className="mt-2 text-xs text-ink-3/60">
              {lang === 'en' ? 'Coming soon.' : '即将上线。'}
            </p>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
