'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import Tag from './Tag'
import type { Project } from '@/src/content/projects'

export default function ProjectCard({ project }: { project: Project }) {
  const reduced = useReducedMotion()

  return (
    <motion.article
      whileHover={reduced ? {} : { y: -8 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className="group h-full"
    >
      <Link
        href={`/work/${project.slug}`}
        className={[
          'flex flex-col h-full rounded-card overflow-hidden bg-white',
          'shadow-card hover:shadow-card-hover transition-shadow duration-300',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2',
        ].join(' ')}
      >
        {/* Cover area */}
        <div
          className="h-52 flex-shrink-0 overflow-hidden"
          style={{ backgroundColor: project.coverColor }}
        >
          <div className="h-full w-full bg-gradient-to-br from-white/5 to-black/25 transition-transform duration-500 ease-out group-hover:scale-105" />
        </div>

        {/* Card body */}
        <div className="flex flex-1 flex-col p-6">
          <div className="mb-3 flex flex-wrap gap-1.5">
            {project.tags.map(tag => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
          <h3 className="mb-2 text-lg font-semibold leading-snug text-ink-1">
            {project.title}
          </h3>
          <p className="flex-1 text-sm leading-relaxed text-ink-2 line-clamp-2">
            {project.summary}
          </p>
          <p className="mt-4 text-xs font-medium tracking-wide text-ink-3">
            {project.year} · {project.role}
          </p>
        </div>
      </Link>
    </motion.article>
  )
}
