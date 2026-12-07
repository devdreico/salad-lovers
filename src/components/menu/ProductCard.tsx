import { Plus } from 'lucide-react'
import { formatCOP, type Product } from '../../data/menu'
import { useOrder } from '../../context/OrderContext'

export function ProductCard({ product }: { product: Product }) {
  const { add } = useOrder()

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-sand">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-40" />

        <div className="absolute left-3 top-3 flex max-w-[calc(100%-1.5rem)] flex-wrap gap-1.5">
          {product.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-ink/10 bg-cream/95 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/80 backdrop-blur"
            >
              {tag}
            </span>
          ))}
        </div>

        {product.popular && (
          <span className="absolute right-3 top-3 rotate-3 rounded-full bg-lime px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ink shadow-sm">
            Más pedido
          </span>
        )}

        <button
          type="button"
          onClick={() => add(product.id)}
          aria-label={`Añadir ${product.name} al pedido`}
          className="absolute bottom-3 right-3 flex h-11 items-center gap-0 overflow-hidden rounded-full bg-cream px-3 text-ink shadow-soft transition-all duration-300 hover:bg-lime focus-visible:gap-2 focus-visible:px-4 group-hover:gap-2 group-hover:px-4"
        >
          <Plus className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-medium opacity-0 transition-all duration-300 group-hover:max-w-20 group-hover:opacity-100 group-focus-within:max-w-20 group-focus-within:opacity-100">
            Añadir
          </span>
        </button>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-xl leading-tight tracking-[-0.01em] text-ink">{product.name}</h3>
          <span className="shrink-0 font-mono text-[13px] text-ink">{formatCOP(product.price)}</span>
        </div>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-ink/65">{product.description}</p>
        <div className="mt-3 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/65">
          <span>{product.kcal} kcal</span>
          <span className="h-1 w-1 rounded-full bg-ink/25" />
          <span>{product.protein} g proteína</span>
        </div>
      </div>
    </article>
  )
}
