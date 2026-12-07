import { Minus, Plus } from 'lucide-react'
import { cn } from '../../lib/cn'

type QuantityStepperProps = {
  value: number
  onChange: (value: number) => void
  label: string
  className?: string
  compact?: boolean
}

export function QuantityStepper({ value, onChange, label, className, compact = false }: QuantityStepperProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border border-ink/15 bg-paper',
        compact ? 'gap-1 p-1' : 'gap-1.5 p-1.5',
        className,
      )}
    >
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        aria-label={`Quitar uno de ${label}`}
        className={cn(
          'grid place-items-center rounded-full text-ink/70 transition hover:bg-ink/5 hover:text-ink',
          compact ? 'h-6 w-6' : 'h-7 w-7',
        )}
      >
        <Minus className={compact ? 'h-3 w-3' : 'h-3.5 w-3.5'} aria-hidden="true" />
      </button>
      <span className={cn('text-center font-mono tabular-nums text-ink', compact ? 'w-4 text-xs' : 'w-5 text-sm')}>
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        aria-label={`Añadir uno de ${label}`}
        disabled={value >= 20}
        className={cn(
          'grid place-items-center rounded-full text-ink/70 transition hover:bg-ink/5 hover:text-ink disabled:opacity-30',
          compact ? 'h-6 w-6' : 'h-7 w-7',
        )}
      >
        <Plus className={compact ? 'h-3 w-3' : 'h-3.5 w-3.5'} aria-hidden="true" />
      </button>
    </div>
  )
}
