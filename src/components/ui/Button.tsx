import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'lime' | 'outline' | 'ghost' | 'light'
type Size = 'sm' | 'md' | 'lg'

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 ease-out disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'bg-forest text-cream hover:bg-ink hover:-translate-y-0.5 shadow-soft',
  lime: 'bg-lime text-ink hover:bg-[#b9e961] hover:-translate-y-0.5 shadow-soft',
  outline: 'border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-cream',
  ghost: 'text-ink hover:bg-ink/5',
  light: 'bg-cream text-ink hover:bg-white hover:-translate-y-0.5',
}

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-5 py-3 text-sm',
  lg: 'px-6 py-3.5 text-sm sm:px-7 sm:py-4 sm:text-[15px]',
}

type ButtonProps = ComponentProps<'button'> & {
  variant?: Variant
  size?: Size
}

export function Button({ variant = 'primary', size = 'md', className, ...props }: ButtonProps) {
  return <button className={cn(base, variants[variant], sizes[size], className)} {...props} />
}

type ButtonLinkProps = {
  to: string
  children: ReactNode
  variant?: Variant
  size?: Size
  className?: string
  onClick?: () => void
}

export function ButtonLink({ to, children, variant = 'primary', size = 'md', className, onClick }: ButtonLinkProps) {
  return (
    <Link to={to} onClick={onClick} className={cn(base, variants[variant], sizes[size], className)}>
      {children}
    </Link>
  )
}

type ButtonAnchorProps = ComponentProps<'a'> & {
  variant?: Variant
  size?: Size
}

export function ButtonAnchor({ variant = 'primary', size = 'md', className, ...props }: ButtonAnchorProps) {
  return <a className={cn(base, variants[variant], sizes[size], className)} {...props} />
}
