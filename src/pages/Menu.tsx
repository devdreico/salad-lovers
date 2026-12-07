import { useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight, Leaf, Search, SlidersHorizontal, X } from 'lucide-react'
import { ProductCard } from '../components/menu/ProductCard'
import { ButtonAnchor, ButtonLink } from '../components/ui/Button'
import { Accordion } from '../components/ui/Accordion'
import { products, categories, type Category } from '../data/menu'
import { cn } from '../lib/cn'
import { generalMessage, waLink } from '../lib/whatsapp'
import { usePageMeta } from '../lib/usePageMeta'
import { BowlDoodle, SparkleDoodle } from '../components/brand/Doodles'
import type { Faq } from '../data/faqs'

const menuFaqs: Faq[] = [
  {
    question: '¿Los aderezos vienen aparte?',
    answer:
      'Siempre. Empacamos el aderezo por separado para que las hojas lleguen crujientes. Si quieres el aderezo de la casa, pídelo en la nota y te enviamos extra sin costo.',
  },
  {
    question: '¿Puedo cambiar ingredientes?',
    answer:
      'Sí, mientras la cocina tenga disponibilidad. Escríbelo en la nota del pedido: sin cebolla, sin queso, con doble proteína o aderezo bajo en sal.',
  },
  {
    question: '¿Tienen opciones veganas y sin gluten?',
    answer:
      'Sí. Cada plato muestra sus etiquetas. Nuestra cocina también manipula gluten, lácteos y frutos secos, así que no podemos garantizar ausencia total de trazas.',
  },
]

export function Menu() {
  usePageMeta(
    'Menú — Salad Lovers',
    'Ensaladas, bowls, jugos y snacks frescos. Platos de temporada con opciones veganas y sin gluten. Pide por WhatsApp.',
  )

  const [category, setCategory] = useState<Category | 'todo'>('todo')
  const [query, setQuery] = useState('')
  const [veganOnly, setVeganOnly] = useState(false)

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory = category === 'todo' || product.category === category
      const matchesVegan = !veganOnly || product.tags.includes('Vegana') || product.tags.includes('Vegano')
      const haystack = [product.name, product.description, ...product.ingredients, ...product.tags]
        .join(' ')
        .toLowerCase()
      return matchesCategory && matchesVegan && (!needle || haystack.includes(needle))
    })
  }, [category, query, veganOnly])

  const clearFilters = () => {
    setCategory('todo')
    setQuery('')
    setVeganOnly(false)
  }

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink/10">
        <div className="dot-grid pointer-events-none absolute right-0 top-0 h-64 w-64 opacity-40 [mask-image:radial-gradient(circle_at_top_right,black,transparent_70%)]" aria-hidden="true" />
        <div className="container-x relative py-12 sm:py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <p className="eyebrow flex items-center gap-3 text-moss">
                <span className="inline-block h-px w-7 bg-moss/50" />
                Menú / Cosecha de diciembre
              </p>
              <h1 className="mt-5 text-balance font-display text-[3rem] leading-[0.92] tracking-[-0.035em] sm:text-[4rem] lg:text-[4.6rem]">
                El menú{' '}
                <br />
                <span className="italic text-moss">de hoy.</span>
              </h1>
              <p className="mt-5 max-w-lg text-pretty text-sm leading-relaxed text-ink/65 sm:text-[15px]">
                Platos que cambian con la cosecha. Todo se arma al momento, con aderezo aparte y
                opciones para todos los gustos.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {[`${products.length} platos activos`, 'Opciones veganas', 'Sin gluten marcado', 'Aderezo aparte'].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-ink/15 bg-paper px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/65"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative hidden justify-end lg:flex" data-reveal>
              <div className="relative w-full max-w-[340px] overflow-hidden rounded-[1.75rem] border border-ink/10 bg-sand">
                <img
                  src="/img/prep-1.webp"
                  alt="Barra de ingredientes frescos con vegetales listos para armar"
                  width={900}
                  height={620}
                  className="aspect-[5/4] w-full object-cover"
                />
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl bg-cream/95 px-3 py-2.5 backdrop-blur">
                  <div>
                    <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-moss">Actualizado hoy</p>
                    <p className="mt-0.5 font-display text-base leading-none">06:40 a. m.</p>
                  </div>
                  <span className="flex items-center gap-1.5 rounded-full bg-lime px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.1em]">
                    <span className="h-1 w-1 animate-pulse-dot rounded-full bg-forest" aria-hidden="true" />
                    Fresco
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="sticky top-[70px] z-40 border-b border-ink/10 bg-cream/95 backdrop-blur-md sm:top-[78px]">
        <div className="container-x flex flex-col gap-3 py-3.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategory(item.id)}
                aria-pressed={category === item.id}
                className={cn(
                  'flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-[12px] font-medium transition-colors',
                  category === item.id
                    ? 'bg-forest text-cream'
                    : 'text-ink/65 hover:bg-ink/5 hover:text-ink',
                )}
              >
                {item.label}
                <span
                  className={cn(
                    'font-mono text-[9px]',
                    category === item.id ? 'text-lime' : 'text-ink/65',
                  )}
                >
                  {String(
                    item.id === 'todo'
                      ? products.length
                      : products.filter((product) => product.category === item.id).length,
                  ).padStart(2, '0')}
                </span>
              </button>
            ))}

            <span className="mx-1 hidden h-5 w-px shrink-0 bg-ink/15 sm:block" aria-hidden="true" />

            <button
              type="button"
              onClick={() => setVeganOnly((current) => !current)}
              aria-pressed={veganOnly}
              className={cn(
                'hidden shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium transition sm:flex',
                veganOnly
                  ? 'border-forest bg-lime text-ink'
                  : 'border-ink/15 text-ink/65 hover:border-ink/30 hover:text-ink',
              )}
            >
              <Leaf className="h-3 w-3" aria-hidden="true" />
              Vegano
            </button>
          </div>

          <div className="flex items-center gap-2">
            <label className="relative flex-1 lg:w-60 lg:flex-none">
              <span className="sr-only">Buscar en el menú</span>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/65"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar ingrediente…"
                className="w-full rounded-full border border-ink/15 bg-paper py-2.5 pl-9 pr-9 text-[13px] text-ink placeholder:text-ink/65 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15 [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-2.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-ink/65 hover:bg-ink/5 hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </label>
            <button
              type="button"
              onClick={() => setVeganOnly((current) => !current)}
              aria-pressed={veganOnly}
              className={cn(
                'flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-2.5 text-[11px] font-medium transition sm:hidden',
                veganOnly
                  ? 'border-forest bg-lime text-ink'
                  : 'border-ink/15 text-ink/65',
              )}
            >
              <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
              Vegano
            </button>
            <span className="hidden items-center gap-1.5 rounded-full border border-ink/10 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.1em] text-ink/65 sm:flex">
              <SlidersHorizontal className="h-3 w-3" aria-hidden="true" />
              {filtered.length} / {products.length}
            </span>
          </div>
        </div>
      </div>

      <section className="container-x py-10 sm:py-14">
        <h2 className="sr-only">Platos del menú</h2>
        <div className="mb-6 flex items-center justify-between gap-4">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/65" aria-live="polite">
            {filtered.length === products.length
              ? `${products.length} platos de temporada`
              : `${filtered.length} resultado${filtered.length === 1 ? '' : 's'}`}
            {' · '}Cosecha 06:40
          </p>
          {(category !== 'todo' || query || veganOnly) && (
            <button
              type="button"
              onClick={clearFilters}
              className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.12em] text-moss underline-offset-4 hover:underline"
            >
              Limpiar filtros
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-ink/20 px-6 py-20 text-center">
            <BowlDoodle className="h-24 w-32 opacity-70" />
            <p className="mt-6 font-display text-2xl">Nada por aquí… todavía.</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink/65">
              No encontramos platos con esos filtros. Prueba con otro ingrediente o vuelve al menú
              completo.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 rounded-full bg-forest px-5 py-2.5 text-xs font-medium text-cream transition hover:bg-ink"
            >
              Ver todo el menú
            </button>
          </div>
        )}
      </section>

      <section className="border-y border-ink/10 bg-sand/50">
        <div className="container-x grid gap-8 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16 sm:py-16">
          <div>
            <p className="eyebrow mb-4 flex items-center gap-3 text-moss">
              <span className="inline-block h-px w-7 bg-moss/50" />
              Personaliza / Sin costo
            </p>
            <h2 className="font-display text-[2rem] leading-[1.04] tracking-[-0.02em] sm:text-4xl">
              Tu bowl,
              <br />
              <span className="italic text-moss">a tu manera.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/65">
              Todo ajuste se escribe en la nota del pedido. La cocina confirma antes de preparar.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonAnchor
                href={waLink(generalMessage())}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
              >
                Hacer un pedido
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonAnchor>
              <ButtonLink to="/contacto" variant="outline" size="md">
                Eventos y catering
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            {[
              ['Proteína extra', '+ $8.900', 'Pollo, huevo o garbanzo'],
              ['Aguacate', '+ $3.900', 'Medio aguacate hass'],
              ['Aderezo extra', 'Sin costo', 'De la casa o limón'],
              ['Jugo prensado', '+ $10.900', 'Verde Vivo o Rojo Vitamina'],
            ].map(([title, price, detail]) => (
              <div key={title} className="rounded-2xl border border-ink/10 bg-paper p-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[13px] font-medium leading-tight">{title}</p>
                  <span className="shrink-0 font-mono text-[10px] text-moss">{price}</span>
                </div>
                <p className="mt-1.5 text-[11px] leading-snug text-ink/65">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow mb-4 text-moss">Dudas del menú</p>
            <h2 className="font-display text-3xl leading-[1.05] tracking-[-0.02em] sm:text-4xl">
              Antes de
              <br />
              <span className="italic text-moss">pedir.</span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/65">
              Si tu duda no está aquí, escríbenos por WhatsApp. Contestamos entre 9:00 a. m. y 8:00 p. m.
            </p>
            <SparkleDoodle className="mt-8 h-8 w-8" />
          </div>
          <Accordion items={menuFaqs} />
        </div>
      </section>
    </>
  )
}
