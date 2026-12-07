import { useEffect, useRef } from 'react'
import { ArrowRight, Check, ShoppingBag, Trash2, X } from 'lucide-react'
import { useOrder } from '../../context/OrderContext'
import { formatCOP, getProduct } from '../../data/menu'
import { site } from '../../data/site'
import { cn } from '../../lib/cn'
import { orderMessage, waLink } from '../../lib/whatsapp'
import { ButtonAnchor } from '../ui/Button'
import { QuantityStepper } from '../ui/QuantityStepper'
import { BowlDoodle } from '../brand/Doodles'
import { ButtonLink } from '../ui/Button'

export function OrderDrawer() {
  const {
    isOpen,
    close,
    lines,
    count,
    subtotal,
    deliveryFee,
    total,
    setQty,
    remove,
    clear,
    mode,
    setMode,
    customerName,
    setCustomerName,
    note,
    setNote,
  } = useOrder()

  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const restoreRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!isOpen) return

    restoreRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const timer = window.setTimeout(() => closeRef.current?.focus(), 60)

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close()
        return
      }
      if (event.key !== 'Tab' || !panelRef.current) return

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])',
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKey)

    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = previousOverflow
      restoreRef.current?.focus()
    }
  }, [isOpen, close])

  const messageLines = lines.flatMap((line) => {
    const product = getProduct(line.id)
    return product ? [{ name: product.name, qty: line.qty, price: product.price }] : []
  })

  const remaining = Math.max(0, site.delivery.freeFrom - subtotal)
  const progress = Math.min(100, (subtotal / site.delivery.freeFrom) * 100)

  return (
    <>
      <button
        type="button"
        aria-label="Cerrar pedido"
        onClick={close}
        tabIndex={isOpen ? 0 : -1}
        className={cn(
          'fixed inset-0 z-[60] bg-ink/50 backdrop-blur-[2px] transition-opacity duration-400',
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      />

      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-title"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={cn(
          'fixed inset-y-0 right-0 z-[70] flex w-full max-w-[440px] flex-col bg-cream shadow-2xl transition-transform duration-500 ease-out',
          isOpen ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <header className="flex items-center justify-between border-b border-ink/10 px-5 py-4 sm:px-6">
          <div>
            <p className="eyebrow text-moss">Tu pedido</p>
            <h2 id="order-title" className="mt-1 font-display text-2xl tracking-[-0.01em]">
              {count === 0 ? 'Aún está vacío' : `${count} ${count === 1 ? 'producto' : 'productos'}`}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Cerrar"
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-ink transition hover:bg-ink hover:text-cream"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <BowlDoodle className="h-28 w-36 animate-float text-forest" />
              <p className="mt-6 font-display text-xl">Tu bowl te está esperando</p>
              <p className="mt-2 max-w-[24ch] text-sm leading-relaxed text-ink/65">
                Elige algo fresco del menú y armamos el pedido por WhatsApp.
              </p>
              <ButtonLink to="/menu" variant="primary" className="mt-6" onClick={close}>
                Ver el menú
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </ButtonLink>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-ink/10">
                {lines.map((line) => {
                  const product = getProduct(line.id)
                  if (!product) return null
                  return (
                    <li key={line.id} className="flex gap-3 py-4 first:pt-0">
                      <img
                        src={product.image}
                        alt=""
                        className="h-[68px] w-[60px] shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[13px] font-medium leading-snug text-ink">{product.name}</p>
                          <button
                            type="button"
                            onClick={() => remove(line.id)}
                            aria-label={`Quitar ${product.name}`}
                            className="mt-0.5 text-ink/65 transition hover:text-tomato"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                        <p className="mt-0.5 font-mono text-[10px] text-ink/65">
                          {formatCOP(product.price)} c/u
                        </p>
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <QuantityStepper
                            compact
                            value={line.qty}
                            onChange={(qty) => setQty(line.id, qty)}
                            label={product.name}
                          />
                          <span className="font-mono text-xs text-ink">
                            {formatCOP(product.price * line.qty)}
                          </span>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>

              <button
                type="button"
                onClick={clear}
                className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/65 underline-offset-4 transition hover:text-tomato hover:underline"
              >
                Vaciar pedido
              </button>

              <div className="mt-6 space-y-4">
                <div>
                  <p className="eyebrow mb-2 text-ink/65">Entrega</p>
                  <div className="grid grid-cols-2 gap-1 rounded-full border border-ink/15 bg-paper p-1">
                    {(['domicilio', 'recoger'] as const).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setMode(option)}
                        aria-pressed={mode === option}
                        className={cn(
                          'rounded-full px-3 py-2 text-xs font-medium transition',
                          mode === option ? 'bg-forest text-cream' : 'text-ink/65 hover:text-ink',
                        )}
                      >
                        {option === 'recoger' ? 'Recoger en local' : 'Domicilio'}
                      </button>
                    ))}
                  </div>
                </div>

                {mode === 'domicilio' && (
                  <div className="rounded-2xl border border-lime/70 bg-lime/20 p-3">
                    <p className="text-[11px] leading-snug text-ink/75">
                      {remaining === 0 ? (
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          <Check className="h-3.5 w-3.5 text-forest" aria-hidden="true" /> Domicilio gratis
                          desbloqueado
                        </span>
                      ) : (
                        <>Te faltan <strong className="font-semibold">{formatCOP(remaining)}</strong> para el domicilio gratis.</>
                      )}
                    </p>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/10">
                      <div
                        className="h-full rounded-full bg-forest transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="grid gap-3">
                  <label className="block">
                    <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-ink/65">
                      Tu nombre
                    </span>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(event) => setCustomerName(event.target.value)}
                      placeholder="¿A nombre de quién?"
                      autoComplete="name"
                      className="w-full rounded-xl border border-ink/15 bg-paper px-3 py-2.5 text-sm text-ink placeholder:text-ink/65 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-ink/65">
                      Nota para la cocina
                    </span>
                    <textarea
                      value={note}
                      onChange={(event) => setNote(event.target.value)}
                      rows={2}
                      placeholder="Sin cebolla, aderezo aparte, dirección…"
                      className="w-full resize-none rounded-xl border border-ink/15 bg-paper px-3 py-2.5 text-sm text-ink placeholder:text-ink/65 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
                    />
                  </label>
                </div>
              </div>
            </>
          )}
        </div>

        {lines.length > 0 && (
          <footer className="border-t border-ink/10 bg-paper px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 sm:px-6">
            <div className="space-y-1.5 font-mono text-[11px] text-ink/65">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatCOP(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>{mode === 'recoger' ? 'Recoger en local' : 'Domicilio'}</span>
                <span>{deliveryFee === 0 ? 'Gratis' : formatCOP(deliveryFee)}</span>
              </div>
              <div className="flex justify-between border-t border-ink/10 pt-2 text-sm font-semibold text-ink">
                <span className="font-sans">Total</span>
                <span>{formatCOP(total)}</span>
              </div>
            </div>

            <ButtonAnchor
              href={waLink(
                orderMessage({
                  lines: messageLines,
                  mode,
                  name: customerName,
                  note,
                  subtotal,
                  delivery: deliveryFee,
                  total,
                }),
              )}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="md"
              className="mt-4 w-full"
            >
              Enviar pedido por WhatsApp
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </ButtonAnchor>
            <p className="mt-2.5 text-center font-mono text-[9px] uppercase tracking-[0.1em] text-ink/65">
              Confirmamos disponibilidad antes de preparar
            </p>
          </footer>
        )}
      </aside>
    </>
  )
}

export function OrderFab() {
  const { count, total, isOpen, open } = useOrder()

  if (count === 0 || isOpen) return null

  return (
    <button
      type="button"
      onClick={open}
      className="fixed bottom-5 right-4 z-50 flex items-center gap-3 rounded-full bg-forest py-3 pl-4 pr-4 text-cream shadow-2xl transition hover:-translate-y-0.5 hover:bg-ink sm:bottom-6 sm:right-6"
    >
      <span className="relative grid h-8 w-8 place-items-center rounded-full bg-cream/10">
        <ShoppingBag className="h-4 w-4" aria-hidden="true" />
        <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-lime px-1 font-mono text-[10px] font-semibold text-ink">
          {count}
        </span>
      </span>
      <span className="text-sm font-medium">Ver pedido</span>
      <span className="hidden font-mono text-[11px] text-lime sm:inline">{formatCOP(total)}</span>
    </button>
  )
}

export function OrderToast() {
  const { toast, open, dismissToast, isOpen } = useOrder()

  if (!toast || isOpen) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 right-4 z-[80] flex max-w-[calc(100vw-2rem)] items-center gap-3 rounded-2xl border border-cream/10 bg-ink px-4 py-3 text-cream shadow-2xl sm:bottom-24 sm:right-6"
    >
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-lime text-ink">
        <Check className="h-4 w-4" aria-hidden="true" />
      </span>
      <p className="text-xs leading-snug">{toast.message}</p>
      <button
        type="button"
        onClick={() => {
          dismissToast()
          open()
        }}
        className="shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] text-lime underline-offset-4 hover:underline"
      >
        Ver
      </button>
    </div>
  )
}
