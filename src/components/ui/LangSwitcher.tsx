'use client'

import { useRouter, usePathname } from 'next/navigation'
import { cn } from '@/src/lib/utils'
import type { Lang } from '@/src/content/site'

interface LangSwitcherProps {
  lang: Lang
  className?: string
}

export default function LangSwitcher({ lang, className }: LangSwitcherProps) {
  const router = useRouter()
  const pathname = usePathname()

  function toggle() {
    const next: Lang = lang === 'en' ? 'cn' : 'en'
    router.replace(`${pathname}?lang=${next}`)
  }

  return (
    <button
      onClick={toggle}
      aria-label={lang === 'en' ? 'Switch to Chinese' : '切换为英文'}
      className={cn(
        'rounded-pill border border-white/20 px-3 py-1',
        'text-xs font-semibold tracking-wide text-white/55',
        'transition-colors hover:border-white/40 hover:text-white',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
        className,
      )}
    >
      {lang === 'en' ? 'CN' : 'EN'}
    </button>
  )
}
