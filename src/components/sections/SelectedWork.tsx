'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Container from '@/src/components/ui/Container'
import SectionTitle from '@/src/components/ui/SectionTitle'
import ProjectCard from '@/src/components/ui/ProjectCard'
import { fadeUp, fadeUpReduced, staggerContainer } from '@/src/lib/motion'
import { projects } from '@/src/content/projects'
import { siteCopy } from '@/src/content/site'
import type { Lang } from '@/src/content/site'

export default function SelectedWork({ lang }: { lang: Lang }) {
  const reduced = useReducedMotion()
  const itemVariants = reduced ? fadeUpReduced : fadeUp
  const copy = siteCopy[lang].selectedWork

  return (
    <section id="work" className="bg-surface-0 py-24">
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
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            variants={staggerContainer}
          >
            {projects.map(project => (
              <motion.div key={project.slug} variants={itemVariants} className="flex">
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
