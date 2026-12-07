import { Link } from 'react-router-dom'
import { ArrowUpRight, Instagram, Mail, MapPin, MessageCircle, Clock } from 'lucide-react'
import { Logo } from '../brand/Logo'
import { site } from '../../data/site'
import { generalMessage, waLink } from '../../lib/whatsapp'
import { LeafDoodle } from '../brand/Doodles'

const explore = [
  { to: '/menu', label: 'Menú completo' },
  { to: '/planes', label: 'Planes semanales' },
  { to: '/nosotros', label: 'Nuestra historia' },
  { to: '/contacto', label: 'Contacto y eventos' },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest-deep text-cream">
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden="true" />

      <div className="container-x relative py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <div className="inline-flex rounded-2xl bg-cream p-2.5">
              <Logo linked={false} className="h-[74px]" />
            </div>
            <p className="mt-5 max-w-[30ch] text-sm leading-relaxed text-cream/65">
              Ensaladas y bowls frescos, hechos al momento con ingredientes de fincas bogotanas.
            </p>
            <a
              href={waLink(generalMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2 border-b border-lime/40 pb-1 text-sm text-lime transition hover:border-lime"
            >
              Pide por WhatsApp
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>

          <nav aria-label="Explorar">
            <p className="eyebrow mb-4 text-cream/70">Explora</p>
            <ul className="space-y-2.5 text-sm">
              {explore.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-cream/70 transition hover:text-lime">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow mb-4 text-cream/70">Visítanos</p>
            <ul className="space-y-3 text-sm text-cream/70">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime/70" aria-hidden="true" />
                <span>
                  {site.address}
                  <br />
                  {site.city}, Colombia
                </span>
              </li>
              <li className="flex gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-lime/70" aria-hidden="true" />
                <span>
                  L–V 11:00–20:00
                  <br />
                  Sáb 11:00–18:00
                </span>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4 text-cream/70">Escríbenos</p>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 text-cream/70 transition hover:text-lime">
                  <Mail className="h-4 w-4 text-lime/70" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-cream/70 transition hover:text-lime"
                >
                  <Instagram className="h-4 w-4 text-lime/70" aria-hidden="true" />
                  {site.instagram}
                </a>
              </li>
              <li>
                <a
                  href={waLink(generalMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-cream/70 transition hover:text-lime"
                >
                  <MessageCircle className="h-4 w-4 text-lime/70" aria-hidden="true" />
                  {site.whatsappDisplay}
                </a>
              </li>
            </ul>
            <div className="mt-6 rounded-2xl border border-cream/10 bg-cream/[0.04] p-3.5">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-lime/70">Domicilios</p>
              <p className="mt-1 text-xs leading-relaxed text-cream/70">
                {site.delivery.zones.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-cream/10 pt-6 text-[11px] text-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName} · Hecho en {site.city}.
          </p>
          <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em]">
            Frescura verificable · Lote SL-1207
            <LeafDoodle className="h-5 w-5 opacity-70" />
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden border-t border-cream/[0.06]"
      >
        <p className="whitespace-nowrap text-center font-display text-[16vw] leading-[0.8] tracking-[-0.04em] text-cream/[0.04]">
          eat fresh
        </p>
      </div>
    </footer>
  )
}
