import { cn } from '@/src/lib/utils'
import type { ReactNode } from 'react'

interface TagProps {
  children: ReactNode
  className?: string
}

export default function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-pill px-2.5 py-0.5',
        'text-xs font-medium',
        'bg-brand/10 text-brand border border-brand/20',
        className,
      )}
    >
      {children}
    </span>
  )
}
