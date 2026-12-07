import { useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Clock3, Instagram, Mail, MapPin, MessageCircle, Navigation, Send } from 'lucide-react'
import { Accordion } from '../components/ui/Accordion'
import { ButtonAnchor } from '../components/ui/Button'
import { site } from '../data/site'
import { cn } from '../lib/cn'
import { waLink } from '../lib/whatsapp'
import { usePageMeta } from '../lib/usePageMeta'
import type { Faq } from '../data/faqs'
import { LeafDoodle, SparkleDoodle, TomatoDoodle } from '../components/brand/Doodles'

const contactFaqs: Faq[] = [
  {
    question: '¿Cuáles son los horarios de atención?',
    answer:
      'Cocina y domicilios de lunes a viernes de 11:00 a. m. a 8:00 p. m., sábado de 11:00 a. m. a 6:00 p. m. Respondemos WhatsApp desde las 9:00 a. m. Los pedidos del día se cierran a las 7:30 p. m.',
  },
  {
    question: '¿Llegan a mi zona?',
    answer:
      'Cubrimos Chapinero, Usaquén, Zona G, Chicó y Cedritos. Si estás fuera, escríbenos con tu dirección: cotizamos el domicilio según la distancia antes de confirmar.',
  },
  {
    question: '¿Hacen eventos y catering?',
    answer:
      'Sí. Armamos barras de ensaladas, bowls individuales y estaciones de jugos para empresas, matrimonios y eventos privados. Mínimo 15 personas y 48 horas de anticipación.',
  },
  {
    question: '¿Trabajan con nuevas fincas?',
    answer:
      'Siempre estamos buscando productores locales de hortalizas, frutas y hierbas. Escríbenos con qué cultivas, tu ubicación y volumen disponible. Visitamos antes de comprar.',
  },
]

const reasons = ['Pedido o domicilio', 'Plan semanal', 'Evento o catering', 'Alianza con fincas', 'Otro']

type FormState = {
  name: string
  email: string
  phone: string
  reason: string
  message: string
}

const initialForm: FormState = {
  name: '',
  email: '',
  phone: '',
  reason: reasons[0],
  message: '',
}

export function Contacto() {
  usePageMeta(
    'Contacto — Salad Lovers',
    'Escríbenos para pedidos, planes semanales, catering o alianzas. Chapinero Alto, Bogotá. Respuesta en menos de 2 horas hábiles.',
  )

  const [form, setForm] = useState<FormState>(initialForm)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [sentLink, setSentLink] = useState<string | null>(null)

  const mapsUrl = useMemo(
    () =>
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.address}, ${site.city}`)}`,
    [],
  )

  const update = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setSentLink(null)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: Partial<Record<keyof FormState, string>> = {}

    if (form.name.trim().length < 2) nextErrors.name = 'Escribe tu nombre.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) nextErrors.email = 'Revisa tu correo.'
    if (form.phone && form.phone.replace(/\D/g, '').length < 7) nextErrors.phone = 'Revisa tu teléfono.'
    if (form.message.trim().length < 10) nextErrors.message = 'Cuéntanos un poco más (mín. 10 caracteres).'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const text = [
      `¡Hola Salad Lovers! Soy ${form.name.trim()}.`,
      '',
      `Motivo: ${form.reason}.`,
      form.message.trim(),
      '',
      `Correo: ${form.email.trim()}`,
      form.phone.trim() ? `Teléfono: ${form.phone.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    const link = waLink(text)
    setSentLink(link)
    window.open(link, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink/10">
        <div className="pointer-events-none absolute -left-20 top-16 h-64 w-64 rounded-full bg-lime/20 blur-3xl" aria-hidden="true" />
        <div className="container-x py-12 sm:py-16 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <p className="eyebrow flex items-center gap-3 text-moss">
                <span className="inline-block h-px w-7 bg-moss/50" />
                Contacto / SL-Hola
              </p>
              <h1 className="mt-5 text-balance font-display text-[3rem] leading-[0.92] tracking-[-0.035em] sm:text-[4rem] lg:text-[4.6rem]">
                Hablemos{' '}
                <br />
                <span className="relative inline-block italic text-moss">
                  de verde
                  <SparkleDoodle className="absolute -right-8 -top-4 h-7 w-7 text-orange" />
                </span>
                .
              </h1>
              <p className="mt-6 max-w-lg text-pretty text-sm leading-relaxed text-ink/65 sm:text-base">
                Pedidos, planes, eventos o alianzas con fincas. Escríbenos y una persona real te
                responde —normalmente en menos de dos horas hábiles.
              </p>
            </div>

            <div className="hidden justify-end lg:flex">
              <div className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-paper px-5 py-4">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-lime/40 text-forest">
                  <Clock3 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/65">Respuesta promedio</p>
                  <p className="mt-0.5 font-display text-xl leading-none">&lt; 2 horas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-12 sm:py-16">
        <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div className="rounded-[1.75rem] border border-ink/10 bg-paper p-5 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-5">
              <div>
                <p className="eyebrow text-moss">Formulario / 01</p>
                <h2 className="mt-2 font-display text-2xl leading-tight sm:text-3xl">Cuéntanos qué necesitas.</h2>
              </div>
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.12em] text-ink/65 sm:block">
                * obligatorio
              </span>
            </div>

            {sentLink && (
              <div role="status" className="mt-5 rounded-2xl border border-forest/20 bg-lime/25 p-4">
                <p className="flex items-start gap-2.5 text-[13px] font-medium text-forest">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={3} aria-hidden="true" />
                  Abrimos WhatsApp con tu mensaje listo para enviar.
                </p>
                <p className="mt-1.5 pl-6 text-[11px] leading-relaxed text-ink/65">
                  Si la ventana no se abrió,{' '}
                  <a href={sentLink} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                    haz clic aquí
                  </a>
                  . También puedes escribirnos a {site.email}.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field label="Nombre" htmlFor="name" error={errors.name} required>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) => update('name', event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  className={inputClass(Boolean(errors.name))}
                  placeholder="Tu nombre"
                />
              </Field>

              <Field label="Correo" htmlFor="email" error={errors.email} required>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) => update('email', event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={inputClass(Boolean(errors.email))}
                  placeholder="tu@correo.com"
                />
              </Field>

              <Field label="Teléfono" htmlFor="phone" error={errors.phone}>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(event) => update('phone', event.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                  className={inputClass(Boolean(errors.phone))}
                  placeholder="+57 300 000 0000"
                />
              </Field>

              <Field label="Motivo" htmlFor="reason">
                <div className="relative">
                  <select
                    id="reason"
                    name="reason"
                    value={form.reason}
                    onChange={(event) => update('reason', event.target.value)}
                    className={cn(inputClass(false), 'appearance-none pr-9')}
                  >
                    {reasons.map((reason) => (
                      <option key={reason}>{reason}</option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/65" aria-hidden="true" />
                </div>
              </Field>

              <div className="sm:col-span-2">
                <Field label="Mensaje" htmlFor="message" error={errors.message} required>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={(event) => update('message', event.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : 'message-hint'}
                    className={cn(inputClass(Boolean(errors.message)), 'resize-y')}
                    placeholder="Cuéntanos sobre tu pedido, evento o idea…"
                  />
                  <p id="message-hint" className="mt-1.5 text-[10px] text-ink/65">
                    Al enviar, se abre WhatsApp con el mensaje listo. No guardamos datos en este sitio.
                  </p>
                </Field>
              </div>

              <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-[34ch] text-[10px] leading-relaxed text-ink/65">
                  Usamos tus datos solo para responder. Nada de listas de correo ni spam.
                </p>
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-medium text-cream shadow-soft transition hover:-translate-y-0.5 hover:bg-ink"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Enviar por WhatsApp
                </button>
              </div>
            </form>
          </div>

          <aside className="space-y-3">
            <div className="rounded-2xl border border-ink/10 bg-paper p-5">
              <p className="eyebrow text-moss">Visítanos / 02</p>
              <div className="mt-4 flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                <div>
                  <p className="text-[13px] font-medium">{site.address}</p>
                  <p className="mt-0.5 text-[11px] text-ink/65">{site.city}, Colombia</p>
                </div>
              </div>
              <div className="mt-4 border-t border-ink/10 pt-4">
                <p className="flex items-center gap-2 text-[11px] text-ink/65">
                  <Clock3 className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                  L–V 11:00–20:00 · Sáb 11:00–18:00
                </p>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <ButtonAnchor
                  href={waLink('¡Hola Salad Lovers! Quiero hacer un pedido.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                  className="px-3"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  WhatsApp
                </ButtonAnchor>
                <ButtonAnchor href={mapsUrl} target="_blank" rel="noopener noreferrer" variant="outline" size="sm" className="px-3">
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  Cómo llegar
                </ButtonAnchor>
              </div>
            </div>

            <MiniMap url={mapsUrl} />

            <div className="rounded-2xl border border-ink/10 bg-paper p-5">
              <p className="eyebrow text-moss">Directo / 03</p>
              <ul className="mt-4 space-y-3 text-[12px]">
                <li>
                  <a href={`mailto:${site.email}`} className="group flex items-center justify-between gap-3 text-ink/65 transition hover:text-ink">
                    <span className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4 text-forest" aria-hidden="true" />
                      {site.email}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-ink/25 transition group-hover:text-forest" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-3 text-ink/65 transition hover:text-ink">
                    <span className="flex items-center gap-2.5">
                      <Instagram className="h-4 w-4 text-forest" aria-hidden="true" />
                      {site.instagram}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-ink/25 transition group-hover:text-forest" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={waLink('¡Hola Salad Lovers! Tengo una pregunta.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 text-ink/65 transition hover:text-ink"
                  >
                    <span className="flex items-center gap-2.5">
                      <MessageCircle className="h-4 w-4 text-forest" aria-hidden="true" />
                      {site.whatsappDisplay}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-ink/25 transition group-hover:text-forest" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-forest-deep p-5 text-cream">
              <div className="flex items-center justify-between">
                <p className="eyebrow text-lime/70">Eventos / 04</p>
                <LeafDoodle className="h-7 w-7" />
              </div>
              <p className="mt-3 font-display text-xl leading-tight">¿Catering para tu equipo o evento?</p>
              <p className="mt-2 text-[11px] leading-relaxed text-cream/70">
                Barras de ensaladas, bowls individuales y estaciones de jugos. Desde 15 personas.
              </p>
              <a
                href={waLink('¡Hola Salad Lovers! Quiero cotizar catering para un evento.')}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 inline-flex items-center gap-2 border-b border-lime/40 pb-1 text-[12px] text-lime"
              >
                Cotizar evento
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-sand/50">
        <div className="container-x grid gap-10 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow mb-4 text-moss">Preguntas / Frecuentes</p>
            <h2 className="font-display text-[2rem] leading-[1.04] tracking-[-0.02em] sm:text-4xl">
              Respuestas
              <br />
              <span className="italic text-moss">rápidas.</span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/65">
              Y si no está aquí, el WhatsApp de arriba llega directo a la cocina.
            </p>
            <TomatoDoodle className="mt-10 hidden h-24 w-24 sm:block" />
          </div>
          <Accordion items={contactFaqs} />
        </div>
      </section>

      <section className="container-x py-14 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-ink/10 bg-lime/30 px-6 py-8 sm:flex-row sm:items-center sm:px-10">
          <div>
            <p className="eyebrow text-moss">Domicilios / {site.city}</p>
            <h2 className="mt-2 font-display text-2xl leading-tight sm:text-3xl">
              Hoy hay cosecha. ¿Pedimos?
            </h2>
            <p className="mt-1.5 text-sm text-ink/65">
              Zonas: {site.delivery.zones.join(' · ')} · {site.delivery.eta}
            </p>
          </div>
          <ButtonAnchor
            href={waLink('¡Hola Salad Lovers! Quiero hacer un pedido para hoy.')}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="lg"
            className="shrink-0"
          >
            Pedir por WhatsApp
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </ButtonAnchor>
        </div>
      </section>
    </>
  )
}

const inputClass = (hasError: boolean) =>
  cn(
    'w-full rounded-xl border bg-cream/50 px-3.5 py-2.5 text-[13px] text-ink placeholder:text-ink/65 transition focus:bg-paper focus:outline-none focus:ring-2',
    hasError
      ? 'border-tomato focus:border-tomato focus:ring-tomato/15'
      : 'border-ink/15 focus:border-forest focus:ring-forest/15',
  )

function Field({
  label,
  htmlFor,
  error,
  required,
  children,
}: {
  label: string
  htmlFor: string
  error?: string
  required?: boolean
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-ink/65">
        {label}
        {required && <span className="ml-0.5 text-rust">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} role="alert" className="mt-1 text-[10px] text-tomato">
          {error}
        </p>
      )}
    </div>
  )
}

function MiniMap({ url }: { url: string }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-ink/10 bg-[#E7EEDA]">
      <div className="absolute inset-0 grid-lines opacity-50" aria-hidden="true" />
      <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="Mapa ilustrado de la ubicación en Chapinero Alto">
        <path d="M-20 210C60 190 120 120 210 130s130 20 220-40" stroke="#FAF6EA" strokeWidth="22" fill="none" />
        <path d="M-20 210C60 190 120 120 210 130s130 20 220-40" stroke="#D5CBB3" strokeWidth="1.5" fill="none" strokeDasharray="6 6" />
        <path d="M120 -20c5 70 35 90 35 150s-25 100-15 170" stroke="#FAF6EA" strokeWidth="16" fill="none" />
        <path d="M120 -20c5 70 35 90 35 150s-25 100-15 170" stroke="#D5CBB3" strokeWidth="1" fill="none" strokeDasharray="5 6" />
        <path d="M260 -10c-5 60 25 80 20 140s-35 90-30 160" stroke="#FAF6EA" strokeWidth="12" fill="none" />
        <rect x="286" y="34" width="86" height="62" rx="10" fill="#C9F27A" opacity=".65" />
        <rect x="40" y="60" width="58" height="46" rx="8" fill="#DDE7CE" />
        <rect x="175" y="180" width="52" height="54" rx="8" fill="#DDE7CE" />
        <rect x="300" y="170" width="58" height="42" rx="8" fill="#DDE7CE" />
        <text x="298" y="58" fill="#2F7A3D" fontFamily="JetBrains Mono, monospace" fontSize="7" letterSpacing="1">
          PARQUE
        </text>
      </svg>

      <div className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2">
        <div className="relative flex flex-col items-center">
          <span className="absolute -top-2 h-14 w-14 animate-ping rounded-full bg-orange/20 motion-reduce:animate-none" aria-hidden="true" />
          <span className="relative grid h-9 w-9 place-items-center rounded-full border-2 border-cream bg-orange text-cream shadow-lg">
            <MapPin className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>

      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl border border-ink/10 bg-cream/95 px-3 py-2.5 backdrop-blur">
        <div>
          <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-moss">SL · Chapinero Alto</p>
          <p className="mt-0.5 text-[11px] font-medium leading-tight">{site.address}</p>
        </div>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Abrir ubicación en Google Maps"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-forest text-cream transition hover:bg-ink"
        >
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
