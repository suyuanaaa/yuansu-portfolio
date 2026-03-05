import { cn } from '@/src/lib/utils'
import type { ReactNode } from 'react'

interface SectionTitleProps {
  children: ReactNode
  subtitle?: string
  className?: string
  align?: 'left' | 'center'
}

export default function SectionTitle({
  children,
  subtitle,
  className,
  align = 'left',
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        'mb-12',
        align === 'center' && 'text-center',
        className,
      )}
    >
      <h2 className="text-3xl font-bold tracking-tight text-ink-1 sm:text-4xl">
        {children}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-lg text-ink-2">{subtitle}</p>
      )}
    </div>
  )
}
