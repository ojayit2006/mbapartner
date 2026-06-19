import React from 'react'

type BadgeVariant = 'accent' | 'secondary' | 'muted' | 'dark' | 'success' | 'danger'

interface BadgeProps {
  variant?: BadgeVariant
  rotate?: boolean
  children: React.ReactNode
  className?: string
}

const variantClasses: Record<BadgeVariant, string> = {
  accent:    'bg-neo-accent border-black text-black',
  secondary: 'bg-neo-secondary border-black text-black',
  muted:     'bg-neo-muted border-black text-black',
  dark:      'bg-black border-black text-white',
  success:   'bg-green-400 border-black text-black',
  danger:    'bg-red-400 border-black text-black',
}

export function Badge({ variant = 'accent', rotate = false, children, className = '' }: BadgeProps) {
  return (
    <span
      className={[
        'inline-block border-2 px-3 py-1',
        'font-black text-xs uppercase tracking-widest',
        'shadow-[2px_2px_0px_0px_#000]',
        variantClasses[variant],
        rotate ? 'rotate-2' : '',
        className,
      ].join(' ')}
    >
      {children}
    </span>
  )
}

export function StickerBadge({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={[
        'inline-block bg-neo-accent border-4 border-black',
        'px-3 py-1 font-black text-xs uppercase tracking-widest',
        'shadow-neo-sm rotate-6',
        className,
      ].join(' ')}
    >
      {children}
    </span>
  )
}
