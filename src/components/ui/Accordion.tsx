import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { cn } from '../../lib/cn'
import type { Faq } from '../../data/faqs'

export function Accordion({ items, defaultOpen = 0 }: { items: Faq[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen)
  const baseId = useId()

  return (
    <div className="border-y border-ink/10">
      {items.map((item, index) => {
        const isOpen = open === index
        const panelId = `${baseId}-panel-${index}`
        const buttonId = `${baseId}-button-${index}`

        return (
          <div key={item.question} className="border-b border-ink/10 last:border-b-0">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left"
              >
                <span className="font-display text-lg leading-snug text-ink">{item.question}</span>
                <span
                  className={cn(
                    'grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/20 transition-all duration-300',
                    isOpen ? 'rotate-45 border-forest bg-forest text-cream' : 'text-ink',
                  )}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className="grid grid-rows-[0fr] transition-all duration-300 data-[open=true]:grid-rows-[1fr]"
              data-open={isOpen}
            >
              <div className="overflow-hidden">
                <p className="max-w-xl pb-6 pr-10 text-sm leading-relaxed text-ink/65">{item.answer}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
