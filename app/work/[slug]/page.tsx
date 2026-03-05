import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { projects } from '@/src/content/projects'
import Container from '@/src/components/ui/Container'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find(p => p.slug === slug)
  return {
    title: project ? `${project.title} — Case Study` : 'Not Found',
    description: project?.summary,
  }
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const project = projects.find(p => p.slug === slug)

  if (!project) notFound()

  return (
    <div className="min-h-screen bg-white">
      {/* Cover hero */}
      <div
        className="relative flex min-h-[55vh] flex-col justify-end"
        style={{ backgroundColor: project.coverColor }}
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        <Container className="relative z-10 pb-16 pt-8">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded"
          >
            <span aria-hidden="true">←</span> Back to home
          </Link>

          <div className="mb-5 flex flex-wrap gap-2">
            {project.tags.map(tag => (
              <span
                key={tag}
                className="inline-flex items-center rounded-pill border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/80"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/60">
            {project.summary}
          </p>

          <dl className="mt-10 flex gap-10">
            <div>
              <dt className="mb-1 text-xs font-semibold uppercase tracking-widest text-white/40">
                Year
              </dt>
              <dd className="font-medium text-white">{project.year}</dd>
            </div>
            <div>
              <dt className="mb-1 text-xs font-semibold uppercase tracking-widest text-white/40">
                Role
              </dt>
              <dd className="font-medium text-white">{project.role}</dd>
            </div>
          </dl>
        </Container>
      </div>

      {/* Case study body */}
      <Container className="py-20">
        <div className="mx-auto max-w-3xl space-y-16">
          <section aria-labelledby="overview-heading">
            <h2
              id="overview-heading"
              className="mb-6 text-2xl font-bold tracking-tight text-ink-1"
            >
              Overview
            </h2>
            <div className="rounded-2xl border border-ink-4 bg-surface-0 p-10 text-center">
              <p className="mb-2 text-xs uppercase tracking-widest text-ink-3">Case Study</p>
              <p className="font-medium text-ink-2">Content coming soon</p>
              <p className="mt-2 text-sm text-ink-3">
                Replace this section with your actual case study content.
              </p>
            </div>
          </section>

          <section aria-labelledby="process-heading">
            <h2
              id="process-heading"
              className="mb-6 text-2xl font-bold tracking-tight text-ink-1"
            >
              Process
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {['Research & Discovery', 'Design & Iteration', 'Delivery & Impact'].map(step => (
                <div
                  key={step}
                  className="rounded-xl border border-ink-4 bg-surface-0 p-6 text-center"
                >
                  <p className="text-sm font-medium text-ink-2">{step}</p>
                  <p className="mt-2 text-xs text-ink-3">Placeholder</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </Container>
    </div>
  )
}
