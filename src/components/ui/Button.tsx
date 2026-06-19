import React from 'react'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'dark'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  fullWidth?: boolean
  children: React.ReactNode
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-neo-accent border-4 border-black text-black font-black shadow-neo-sm ' +
    'hover:bg-neo-accent-dark ' +
    'active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
  secondary:
    'bg-neo-secondary border-4 border-black text-black font-black shadow-neo-sm ' +
    'hover:brightness-95 ' +
    'active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
  outline:
    'bg-transparent border-4 border-black text-black font-black ' +
    'hover:bg-black hover:text-white',
  ghost:
    'bg-transparent border-4 border-white text-white font-black ' +
    'hover:bg-white hover:text-black',
  dark:
    'bg-black border-4 border-black text-white font-black shadow-[6px_6px_0px_0px_#fff] ' +
    'hover:bg-zinc-900 ' +
    'active:translate-x-[3px] active:translate-y-[3px] active:shadow-none',
}

const sizeClasses: Record<Size, string> = {
  sm: 'text-xs px-4 py-2',
  md: 'text-sm px-6 py-3',
  lg: 'text-base px-8 py-4',
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={[
        'inline-flex items-center justify-center gap-2 uppercase tracking-wide',
        'transition-all duration-100 cursor-pointer',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2',
        'disabled:opacity-40 disabled:pointer-events-none',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? 'w-full' : '',
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </button>
  )
}
