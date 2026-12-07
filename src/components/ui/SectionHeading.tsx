import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type SectionHeadingProps = {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  tone?: 'light' | 'dark'
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  tone = 'light',
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-6',
        Boolean(action) && 'md:flex-row md:items-end md:justify-between',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      <div className={cn('max-w-2xl', align === 'center' && 'mx-auto')}>
        {eyebrow && (
          <p className={cn('eyebrow mb-4 flex items-center gap-3', tone === 'dark' ? 'text-lime/80' : 'text-moss')}>
            <span className={cn('inline-block h-px w-7', tone === 'dark' ? 'bg-lime/60' : 'bg-moss/50')} />
            {eyebrow}
          </p>
        )}
        <h2
          className={cn(
            'text-balance font-display text-[2rem] leading-[1.04] tracking-[-0.02em] sm:text-4xl md:text-[3.15rem]',
            tone === 'dark' ? 'text-cream' : 'text-ink',
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              'mt-5 max-w-xl text-pretty text-[15px] leading-relaxed',
              tone === 'dark' ? 'text-cream/70' : 'text-ink/65',
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
