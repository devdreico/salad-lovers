import { Leaf } from 'lucide-react'
import { cn } from '../../lib/cn'

type MarqueeProps = {
  items: string[]
  className?: string
  tone?: 'dark' | 'light'
}

export function Marquee({ items, className, tone = 'dark' }: MarqueeProps) {
  const row = [...items, ...items]

  return (
    <div
      className={cn(
        'marquee group relative flex overflow-hidden border-y py-4',
        tone === 'dark' ? 'border-lime/20 bg-forest-deep text-cream' : 'border-ink/10 bg-lime text-ink',
        className,
      )}
    >
      <div className="marquee-track flex w-max items-center gap-8 pr-8">
        {row.map((item, index) => (
          <div key={`${item}-${index}`} className="flex shrink-0 items-center gap-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em]">{item}</span>
            <Leaf className={cn('h-3.5 w-3.5', tone === 'dark' ? 'text-lime' : 'text-forest')} aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  )
}
