import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Leaf,
  MapPin,
  MessageCircle,
  Recycle,
  Sprout,
  Star,
} from 'lucide-react'
import { ButtonAnchor, ButtonLink } from '../components/ui/Button'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Marquee } from '../components/ui/Marquee'
import { ProductCard } from '../components/menu/ProductCard'
import { formatCOP, products } from '../data/menu'
import { plans } from '../data/plans'
import { site } from '../data/site'
import { testimonials } from '../data/testimonials'
import { usePageMeta } from '../lib/usePageMeta'
import { generalMessage, waLink } from '../lib/whatsapp'
import {
  CarrotDoodle,
  FreshSticker,
  LeafDoodle,
  SparkleDoodle,
  SquiggleDoodle,
  TomatoDoodle,
} from '../components/brand/Doodles'

const featured = ['cesar-huerta', 'tropical-lover', 'bowl-proteico']
  .map((id) => products.find((product) => product.id === id))
  .filter((product): product is (typeof products)[number] => Boolean(product))

export function Home() {
  usePageMeta(
    'Salad Lovers — Ensaladas frescas en Bogotá',
    'Ensaladas, bowls y jugos frescos hechos al momento con ingredientes de fincas bogotanas. Pide por WhatsApp y recibe en 25–35 minutos.',
  )

  return (
    <>
      <Hero />
      <ValueStrip />
      <Marquee
        items={[
          'Ingredientes locales',
          'Cosecha diaria',
          'Cero conservantes',
          'Empaque compostable',
          'Hecho en Bogotá',
          'Aderezo aparte',
        ]}
      />
      <Featured />
      <Traceability />
      <StoryTeaser />
      <PlansTeaser />
      <Reviews />
      <FinalCta />
    </>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden pb-14 pt-8 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-16">
      <div className="dot-grid pointer-events-none absolute -right-10 top-10 h-80 w-80 opacity-50 [mask-image:radial-gradient(circle_at_center,black,transparent_72%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-lime/25 blur-3xl" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
        <div className="relative z-10">
          <p data-hero className="eyebrow inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-paper/70 px-3.5 py-2 text-moss">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-orange" aria-hidden="true" />
            Cocina fresca · {site.city}
          </p>

          <h1
            data-hero
            className="mt-6 text-balance font-display text-[3.15rem] leading-[0.92] tracking-[-0.035em] text-ink sm:text-[4.2rem] lg:text-[4.7rem]"
          >
            Ensaladas que{' '}
            <br />
            se sienten{' '}
            <span className="relative inline-block italic">
              vivas
              <SquiggleDoodle className="absolute -bottom-1 left-0 w-full" />
            </span>
            .
          </h1>

          <p data-hero className="mt-6 max-w-[46ch] text-pretty text-[15px] leading-relaxed text-ink/65 sm:text-base">
            Cosechamos de madrugada, preparamos al momento y entregamos en {site.delivery.eta}.
            Comida real, con ingredientes de {site.stats.farms} fincas bogotanas.
          </p>

          <div data-hero className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink to="/menu" variant="primary" size="lg">
              Ver el menú
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </ButtonLink>
            <ButtonAnchor
              href={waLink(generalMessage())}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="lg"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Pedir por WhatsApp
            </ButtonAnchor>
          </div>

          <div data-hero className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-[11px] text-ink/65">
            <span className="flex items-center gap-1.5">
              <span className="flex text-orange" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-3 w-3 fill-current" />
                ))}
              </span>
              <strong className="font-medium text-ink">{site.stats.rating}</strong>
              <span>· {site.stats.reviews} reseñas</span>
            </span>
            <span className="hidden h-3 w-px bg-ink/15 sm:block" aria-hidden="true" />
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-moss" aria-hidden="true" />
              Chapinero · Usaquén · Zona G
            </span>
            <span className="hidden h-3 w-px bg-ink/15 sm:block" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.12em]">Lote SL-1207</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[500px] lg:mr-0">
          <div className="absolute -inset-5 -rotate-3 rounded-[3rem] bg-lime/60 sm:-inset-7" aria-hidden="true" />
          <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-orange/15 blur-2xl" aria-hidden="true" />

          <figure data-parallax className="relative overflow-hidden rounded-[2.4rem] border border-ink/10 bg-sand shadow-card">
            <img
              src="/img/hero.webp"
              alt="Bowl de ensalada con aguacate, garbanzos, tomate y hojas frescas"
              width={1400}
              height={1750}
              fetchPriority="high"
              className="aspect-[4/5] w-full object-cover sm:aspect-[5/6]"
            />

            <div className="pointer-events-none absolute inset-3 rounded-[1.9rem] border border-cream/25" aria-hidden="true" />

            <div className="absolute left-4 top-4 rounded-xl border border-cream/15 bg-ink/85 px-3.5 py-2.5 text-cream backdrop-blur-sm">
              <p className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-lime">
                <span className="h-1 w-1 animate-pulse-dot rounded-full bg-lime" aria-hidden="true" />
                Frescura monitoreada
              </p>
              <div className="mt-1 flex items-end gap-2">
                <span className="font-display text-2xl leading-none">98%</span>
                <span className="pb-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-cream/70">SL-1207</span>
              </div>
              <div className="mt-2 h-1 w-36 overflow-hidden rounded-full bg-cream/15">
                <div className="h-full w-[98%] rounded-full bg-lime" />
              </div>
            </div>

            <figcaption className="absolute bottom-4 right-4 -rotate-2 rounded-xl border border-ink/10 bg-cream px-3.5 py-2.5 text-ink shadow-soft">
              <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-moss">Cosecha de hoy</p>
              <p className="font-display text-lg leading-tight">06:40 a. m.</p>
              <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-ink/65">La Calera · 12 km</p>
            </figcaption>
          </figure>

          <FreshSticker className="absolute -right-5 -top-7 z-10 scale-90 sm:-right-8 sm:scale-100" />
          <TomatoDoodle className="absolute -left-10 bottom-10 z-10 hidden h-24 w-24 animate-float sm:block" />
          <LeafDoodle className="absolute -bottom-9 left-1/3 z-10 h-20 w-20 animate-wobble sm:-bottom-10" />
          <SparkleDoodle className="absolute -left-4 top-20 h-6 w-6" />
        </div>
      </div>
    </section>
  )
}

function ValueStrip() {
  const values = [
    { icon: Leaf, title: 'Cosecha diaria', text: 'De 8 fincas en la sabana.' },
    { icon: Clock3, title: 'Entrega rápida', text: `${site.delivery.eta}, empacado frío.` },
    { icon: Sprout, title: 'Opciones veganas', text: 'Y sin gluten, siempre marcadas.' },
    { icon: Recycle, title: 'Cero plástico', text: 'Empaque compostable.' },
  ]

  return (
    <section className="border-y border-ink/10 bg-paper">
      <div className="container-x grid grid-cols-2 divide-ink/10 sm:grid-cols-4 sm:divide-x">
        {values.map(({ icon: Icon, title, text }, index) => (
          <div
            key={title}
            data-reveal
            className={`flex items-start gap-3 py-5 sm:px-5 ${index < 2 ? 'border-b border-ink/10 sm:border-b-0' : ''} ${index % 2 === 1 ? 'border-l border-ink/10 pl-4 sm:border-l-0 sm:pl-5' : ''}`}
          >
            <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-lime/45 text-forest">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[13px] font-semibold leading-tight text-ink">{title}</p>
              <p className="mt-0.5 text-[11px] leading-snug text-ink/65">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Featured() {
  return (
    <section className="container-x py-16 sm:py-24">
      <SectionHeading
        eyebrow="La selección / 03"
        title={
          <>
            Los que siempre <span className="italic text-moss">se repiten.</span>
          </>
        }
        description="Tres favoritos de la casa, probados por cientos de almuerzos. Todos se pueden ajustar: sin aderezo, sin queso, con extra proteína."
        action={
          <ButtonLink to="/menu" variant="outline" size="md">
            Ver los {products.length} platos
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </ButtonLink>
        }
      />

      <div className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((product) => (
          <div key={product.id} data-reveal>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  )
}

function Traceability() {
  const checks = [
    'Cosecha registrada antes de las 7:00 a. m.',
    'Cadena de frío entre 2 °C y 5 °C.',
    'Cada lote tiene origen, hora y responsable.',
  ]

  return (
    <section className="container-x pb-16 sm:pb-24">
      <div className="relative overflow-hidden rounded-[2rem] bg-forest-deep px-5 py-10 text-cream sm:rounded-[2.5rem] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-lime/15" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-lime/10" aria-hidden="true" />

        <div className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="eyebrow mb-4 flex items-center gap-3 text-lime/80">
              <span className="inline-block h-px w-7 bg-lime/60" />
              Trazabilidad / SL-Tech
            </p>
            <h2 className="text-balance font-display text-[2rem] leading-[1.04] tracking-[-0.02em] text-cream sm:text-4xl lg:text-[3rem]">
              Del huerto a tu bowl,
              <br />
              <span className="italic text-lime">sin perder el rastro.</span>
            </h2>
            <p className="mt-5 max-w-lg text-pretty text-sm leading-relaxed text-cream/65 sm:text-[15px]">
              No adivinamos qué tan fresco está lo que comes. Registramos cada lote —origen, hora de
              cosecha, temperatura y reparto— para que puedas pedir con datos, no con promesas.
            </p>

            <ul className="mt-7 space-y-3">
              {checks.map((check) => (
                <li key={check} className="flex items-start gap-3 text-[13px] text-cream/75">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime/15 text-lime">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {check}
                </li>
              ))}
            </ul>

            <ButtonLink to="/nosotros" variant="light" size="md" className="mt-8">
              Cómo trabajamos
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="relative mx-auto w-full max-w-[380px]" data-reveal>
            <div className="absolute -left-3 -top-3 h-full w-full rounded-2xl border border-lime/20" aria-hidden="true" />
            <div className="relative rounded-2xl bg-cream p-4 text-ink shadow-2xl sm:p-5">
              <div className="flex items-center justify-between border-b border-ink/10 pb-3">
                <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-ink/65">
                  <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-leaf" aria-hidden="true" />
                  Panel de frescura
                </p>
                <span className="rounded-full bg-lime px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-ink">
                  En vivo
                </span>
              </div>

              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/65">Lote</p>
                  <p className="font-mono text-sm font-medium">SL-1207-24</p>
                  <p className="mt-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/65">Producto</p>
                  <p className="font-display text-lg leading-tight">Tropical Lover</p>
                </div>
                <div className="grid h-14 w-14 shrink-0 grid-cols-4 gap-0.5 rounded-lg border border-ink/10 p-1.5" aria-hidden="true">
                  {[1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1].map((on, index) => (
                    <span key={index} className={on ? 'rounded-[1px] bg-ink' : 'rounded-[1px] bg-ink/10'} />
                  ))}
                </div>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-2">
                {[
                  ['Cosecha', '06:40'],
                  ['Origen', 'La Calera'],
                  ['Cadena de frío', '4 °C'],
                  ['Empaque', '07:15'],
                  ['Reparto', '11:20'],
                  ['Entrega', '11:48'],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg bg-sand/60 px-3 py-2">
                    <dt className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/65">{label}</dt>
                    <dd className="mt-0.5 font-mono text-xs font-medium">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4">
                <div className="flex items-end justify-between">
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/65">Índice de frescura</p>
                  <p className="font-display text-2xl leading-none">98%</p>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-ink/10">
                  <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-moss to-leaf" />
                </div>
              </div>

              <p className="mt-3 border-t border-ink/10 pt-2.5 font-mono text-[8px] uppercase tracking-[0.1em] text-ink/65">
                Actualizado hace 2 min · sensor #04
              </p>
            </div>
            <p className="mt-4 text-center font-mono text-[8px] uppercase tracking-[0.18em] text-lime/70">
              Simulación del sistema de lotes
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function StoryTeaser() {
  return (
    <section className="container-x pb-16 sm:pb-24">
      <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="relative order-2 mx-auto w-full max-w-[520px] lg:order-1" data-reveal>
          <div className="overflow-hidden rounded-[2rem] border border-ink/10 bg-sand">
            <img
              src="/img/prep-2.webp"
              alt="Tabla de madera con aguacate, huevos, tomate y hierbas frescas"
              loading="lazy"
              width={1400}
              height={1050}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-2 w-36 overflow-hidden rounded-2xl border-4 border-cream bg-sand shadow-card sm:-right-6 sm:w-44">
            <img
              src="/img/prep-1.webp"
              alt="Barra de ingredientes frescos de Salad Lovers"
              loading="lazy"
              width={600}
              height={600}
              className="aspect-square w-full object-cover"
            />
          </div>
          <div className="absolute -left-3 -top-5 -rotate-3 rounded-full bg-orange px-4 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink shadow-soft sm:-left-5">
            8 fincas aliadas
          </div>
          <LeafDoodle className="absolute -bottom-8 left-6 h-16 w-16" />
        </div>

        <div className="order-1 lg:order-2">
          <p className="eyebrow mb-4 flex items-center gap-3 text-moss">
            <span className="inline-block h-px w-7 bg-moss/50" />
            Nosotros / Desde {site.stats.since}
          </p>
          <h2 className="text-balance font-display text-[2rem] leading-[1.04] tracking-[-0.02em] sm:text-4xl lg:text-[3rem]">
            No es solo una ensalada.
            <br />
            <span className="italic text-moss">Es la cosecha del día.</span>
          </h2>
          <p className="mt-5 max-w-lg text-pretty text-sm leading-relaxed text-ink/65 sm:text-[15px]">
            Empezamos en una cocina pequeña de Chapinero con una idea simple: que comer saludable no
            fuera sinónimo de aburrido. Hoy preparamos miles de bowls al mes, pero seguimos comprando
            a las mismas fincas y cortando las hojas la misma mañana.
          </p>
          <p className="mt-3 max-w-lg text-pretty text-sm leading-relaxed text-ink/65 sm:text-[15px]">
            Sin conservantes, sin aderezos escondidos y sin promesas que no podamos registrar en un lote.
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-ink/10 pt-6">
            {[
              [site.stats.bowlsPerMonth, 'bowls al mes'],
              [String(site.stats.farms), 'fincas aliadas'],
              [site.stats.rating, 'calificación'],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-3xl tracking-[-0.02em] text-ink">{value}</dd>
                <dd className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/65">{label}</dd>
              </div>
            ))}
          </dl>

          <ButtonLink to="/nosotros" variant="outline" size="md" className="mt-8">
            Nuestra historia
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

function PlansTeaser() {
  return (
    <section className="border-y border-ink/10 bg-sand/50">
      <div className="container-x py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow mb-4 flex items-center gap-3 text-moss">
              <span className="inline-block h-px w-7 bg-moss/50" />
              Planes / Semanales
            </p>
            <h2 className="text-balance font-display text-[2rem] leading-[1.04] tracking-[-0.02em] sm:text-4xl lg:text-[3rem]">
              Come bien
              <br />
              <span className="italic text-moss">toda la semana.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/65">
              Elige tus bowls, te los llevamos a la oficina o a la casa. Sin permanencia y con pausa
              cuando viajas.
            </p>
            <ButtonLink to="/planes" variant="primary" size="md" className="mt-7">
              Ver planes y precios
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="space-y-2.5">
            {plans.map((plan) => (
              <Link
                key={plan.id}
                to={`/planes#${plan.id}`}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-paper px-5 py-4 transition-all duration-300 hover:border-forest/40 hover:bg-lime/20"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="hidden font-mono text-[10px] uppercase tracking-[0.12em] text-ink/65 sm:block">
                    SL-{plan.id.slice(0, 2).toUpperCase()}
                  </span>
                  <div>
                    <p className="font-display text-lg leading-tight">{plan.name}</p>
                    <p className="mt-0.5 text-[11px] text-ink/65">
                      {plan.meals} · {plan.cadence}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <p className="text-right">
                    <span className="font-mono text-sm">{formatCOP(plan.price)}</span>
                    <span className="block font-mono text-[8px] uppercase tracking-[0.1em] text-ink/65">/ semana</span>
                  </p>
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-ink/15 transition group-hover:border-forest group-hover:bg-forest group-hover:text-cream">
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Reviews() {
  return (
    <section className="container-x py-16 sm:py-24">
      <SectionHeading
        eyebrow="Reseñas / Verificadas"
        title={
          <>
            Lo que dicen los que
            <br className="hidden sm:block" /> ya <span className="italic text-moss">comen verde.</span>
          </>
        }
        action={
          <div className="flex items-center gap-3 rounded-2xl border border-ink/10 bg-paper px-4 py-3">
            <div className="flex text-orange" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <div>
              <p className="font-mono text-sm font-medium">{site.stats.rating} / 5</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink/65">
                {site.stats.reviews} reseñas
              </p>
            </div>
          </div>
        }
      />

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <figure
            key={testimonial.name}
            data-reveal
            className={`flex flex-col justify-between rounded-2xl border border-ink/10 bg-paper p-6 ${index === 1 ? 'md:-translate-y-3' : ''}`}
          >
            <div>
              <div className="flex text-orange" role="img" aria-label="5 de 5 estrellas">
                {Array.from({ length: 5 }).map((_, star) => (
                  <Star key={star} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-4 font-display text-[17px] leading-snug text-ink/85">
                “{testimonial.quote}”
              </blockquote>
            </div>
            <figcaption className="mt-6 border-t border-ink/10 pt-4">
              <p className="text-[13px] font-medium">{testimonial.name}</p>
              <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-ink/65">
                {testimonial.detail}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function FinalCta() {
  return (
    <section className="container-x pb-16 sm:pb-24">
      <div className="relative overflow-hidden rounded-[2rem] bg-lime px-6 py-12 text-ink sm:rounded-[2.5rem] sm:px-12 sm:py-16">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <CarrotDoodle className="pointer-events-none absolute -bottom-4 right-6 hidden h-32 w-32 rotate-12 sm:block" />
        <TomatoDoodle className="pointer-events-none absolute -left-6 -top-6 hidden h-28 w-28 -rotate-12 sm:block" />

        <div className="relative mx-auto max-w-2xl text-center" data-reveal>
          <p className="eyebrow mb-4 text-forest/70">Hoy hay cosecha</p>
          <h2 className="text-balance font-display text-[2.1rem] leading-[0.98] tracking-[-0.03em] sm:text-5xl">
            Tu próximo almuerzo puede ser
            <br className="hidden sm:block" /> el <span className="italic">mejor del día.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-forest/75">
            Pide antes de las {site.delivery.cutoff} y recibe fresco hoy mismo en {site.delivery.eta}.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonAnchor
              href={waLink(generalMessage())}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="lg"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Pedir por WhatsApp
            </ButtonAnchor>
            <ButtonLink to="/menu" variant="ghost" size="lg" className="border border-forest/25 text-forest hover:bg-forest hover:text-cream">
              Armar mi bowl
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
