'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Button from '@/src/components/ui/Button'
import LangSwitcher from '@/src/components/ui/LangSwitcher'
import { fadeUp, fadeUpReduced, staggerContainer } from '@/src/lib/motion'
import { siteCopy } from '@/src/content/site'
import type { Lang } from '@/src/content/site'

export default function Hero({ lang }: { lang: Lang }) {
  const reduced = useReducedMotion()
  const itemVariants = reduced ? fadeUpReduced : fadeUp
  const copy = siteCopy[lang]
  const hero = copy.hero

  return (
    <section
      id="hero"
      className="noise relative flex min-h-screen flex-col overflow-hidden bg-hero"
    >
      {/* Ambient orb 1 */}
      <motion.div
        className="pointer-events-none absolute -top-32 left-1/4 h-[600px] w-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(124,111,247,0.18) 0%, transparent 70%)',
          filter: 'blur(48px)',
        }}
        animate={reduced ? {} : { x: [0, 45, -25, 0], y: [0, -35, 20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
      />

      {/* Ambient orb 2 */}
      <motion.div
        className="pointer-events-none absolute bottom-1/4 right-1/4 h-[400px] w-[400px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(84,72,224,0.12) 0%, transparent 70%)',
          filter: 'blur(64px)',
        }}
        animate={reduced ? {} : { x: [0, -25, 35, 0], y: [0, 25, -15, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
      />

      {/* Navigation */}
      <motion.nav
        className="relative z-10 flex items-center justify-between px-6 py-6 lg:px-12"
        initial={reduced ? false : { opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {/* Logo — links back to top while preserving lang */}
        <a
          href={`/?lang=${lang}`}
          className="text-sm font-semibold tracking-widest text-white/80 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
        >
          {hero.name}
        </a>

        <div className="flex items-center gap-5 sm:gap-7">
          <ul className="hidden items-center gap-7 sm:flex">
            {copy.navLinks.map(link => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm text-white/50 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <LangSwitcher lang={lang} />
        </div>
      </motion.nav>

      {/* Hero content */}
      <motion.div
        className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 text-center"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={itemVariants}
          className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-brand-light"
        >
          {hero.eyebrow}
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="text-6xl font-bold leading-none tracking-tight text-white sm:text-8xl lg:text-[9rem]"
        >
          {hero.name}
        </motion.h1>

        {/* Subtitle: tagline + education — two distinct lines */}
        <motion.div variants={itemVariants} className="mt-8 space-y-3">
          <p className="text-lg italic text-white/55 sm:text-xl">
            {hero.tagline}
          </p>
          <p className="mx-auto max-w-lg text-xs leading-relaxed text-white/28 sm:text-sm sm:text-white/25">
            {hero.edu}
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button href={hero.primaryCta.href} variant="primary">
            {hero.primaryCta.label}
          </Button>
          <Button href={hero.secondaryCta.href} variant="secondary">
            {hero.secondaryCta.label}
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="relative z-10 flex justify-center pb-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
      >
        <motion.div
          className="h-14 w-px bg-gradient-to-b from-white/0 to-white/25"
          animate={reduced ? {} : { opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        />
      </motion.div>
    </section>
  )
}
