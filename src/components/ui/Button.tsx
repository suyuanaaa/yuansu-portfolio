import Link from 'next/link'
import { cn } from '@/src/lib/utils'
import type { ReactNode } from 'react'

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost'
  href?: string
  className?: string
  children: ReactNode
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
}

const variantClasses: Record<string, string> = {
  primary:
    'bg-brand text-white hover:bg-brand-dark focus-visible:ring-brand focus-visible:ring-offset-2',
  secondary:
    'bg-white/10 text-white border border-white/20 hover:bg-white/20 backdrop-blur-sm focus-visible:ring-white/40 focus-visible:ring-offset-0',
  ghost:
    'text-ink-2 hover:text-ink-1 hover:bg-surface-0 focus-visible:ring-brand focus-visible:ring-offset-2',
}

export default function Button({
  variant = 'primary',
  href,
  className,
  children,
  onClick,
  type = 'button',
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center gap-2 rounded-pill px-6 py-3 text-sm font-medium',
    'transition-all duration-200 outline-none focus-visible:ring-2',
    variantClasses[variant],
    className,
  )

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  )
}
