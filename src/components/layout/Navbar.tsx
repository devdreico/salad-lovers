import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, ShoppingBag, X } from 'lucide-react'
import { Logo } from '../brand/Logo'
import { site } from '../../data/site'
import { cn } from '../../lib/cn'
import { generalMessage, waLink } from '../../lib/whatsapp'
import { useOrder } from '../../context/OrderContext'
import { ButtonAnchor } from '../ui/Button'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/menu', label: 'Menú' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/planes', label: 'Planes' },
  { to: '/contacto', label: 'Contacto' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()
  const { count, open } = useOrder()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMobileOpen(false), [pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

  return (
    <>
      <aside aria-label="Aviso de cosecha y reseñas" className="bg-forest-deep text-cream/85">
        <div className="container-x flex h-9 items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.16em] sm:text-[10px]">
          <p className="flex min-w-0 items-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 animate-pulse-dot rounded-full bg-lime" aria-hidden="true" />
            <span className="truncate sm:hidden">Cosecha 06:40 · Cierra {site.delivery.cutoff}</span>
            <span className="hidden truncate sm:inline">Cosecha de hoy 06:40 · Pedidos hasta las {site.delivery.cutoff}</span>
          </p>
          <p className="hidden shrink-0 text-cream/70 sm:block">
            {site.city} · {site.stats.rating} / 5 · {site.stats.reviews} reseñas
          </p>
        </div>
      </aside>

      <header
        className={cn(
          'sticky top-0 z-50 border-b bg-cream/95 backdrop-blur-md transition-all duration-300',
          scrolled ? 'border-ink/10 shadow-[0_10px_30px_-24px_rgba(11,36,22,0.5)]' : 'border-transparent',
        )}
      >
        <div className="container-x flex h-[70px] items-center justify-between gap-4 sm:h-[78px]">
          <Logo className="h-[54px] sm:h-[64px]" />

          <nav aria-label="Navegación principal" className="hidden items-center gap-7 lg:flex">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative py-2 text-[13px] font-medium transition-colors',
                    isActive ? 'text-ink' : 'text-ink/65 hover:text-ink',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={cn(
                        'absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-orange transition-opacity',
                        isActive ? 'opacity-100' : 'opacity-0',
                      )}
                      aria-hidden="true"
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={open}
              className="relative hidden items-center gap-2 rounded-full px-3 py-2 text-[13px] font-medium text-ink transition hover:bg-ink/5 sm:flex"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              Mi pedido
              {count > 0 && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-forest px-1 font-mono text-[10px] text-cream">
                  {count}
                </span>
              )}
            </button>

            <ButtonAnchor
              href={waLink(generalMessage())}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Pedir ahora
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </ButtonAnchor>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-ink lg:hidden"
              aria-label="Abrir menú"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        className={cn(
          'fixed inset-0 z-[90] flex flex-col bg-cream transition-opacity duration-300 lg:hidden',
          mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      >
        <div className="container-x flex h-[78px] shrink-0 items-center justify-between">
          <Logo className="h-[56px]" />
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Cerrar menú"
            className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Navegación móvil" className="container-x flex flex-1 flex-col justify-center gap-1">
          {links.map((link, index) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                cn(
                  'group flex items-baseline justify-between border-b border-ink/10 py-4',
                  isActive ? 'text-forest' : 'text-ink',
                )
              }
            >
              <span className="font-display text-[2.1rem] leading-none tracking-[-0.02em]">{link.label}</span>
              <span className="font-mono text-[10px] text-ink/65">0{index + 1}</span>
            </NavLink>
          ))}
        </nav>

        <div className="container-x space-y-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-ink/65">
            <span>{site.city}</span>
            <span>{site.whatsappDisplay}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                open()
              }}
              className="flex items-center justify-center gap-2 rounded-full border border-ink/20 py-3.5 text-sm font-medium text-ink"
            >
              Mi pedido {count > 0 && <span className="font-mono text-[11px]">({count})</span>}
            </button>
            <ButtonAnchor
              href={waLink(generalMessage())}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="md"
              className="py-3.5"
            >
              WhatsApp
            </ButtonAnchor>
          </div>
          <p className="text-center text-[11px] text-ink/65">
            <Link to="/contacto" className="underline underline-offset-4">
              {site.address}
            </Link>
          </p>
        </div>
      </div>
    </>
  )
}
