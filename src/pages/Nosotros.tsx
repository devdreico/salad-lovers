import { ArrowRight, ArrowUpRight, Check, HeartHandshake, Leaf, Recycle, ScanLine } from 'lucide-react'
import { ButtonAnchor, ButtonLink } from '../components/ui/Button'
import { site } from '../data/site'
import { usePageMeta } from '../lib/usePageMeta'
import { generalMessage, waLink } from '../lib/whatsapp'
import { AvocadoDoodle, CarrotDoodle, FreshSticker, LeafDoodle, SquiggleDoodle, TomatoDoodle } from '../components/brand/Doodles'

const history = [
  { year: '2021', title: 'Seis recetas y una cocina prestada', text: 'Abrimos en Chapinero con un menú corto y entrega en bicicleta.' },
  { year: '2022', title: 'Empaque que vuelve a la tierra', text: 'Cambiamos todo el packaging a compostable y empezamos a compostar residuos.' },
  { year: '2023', title: 'Ocho fincas, una red local', text: 'Firmamos compra directa con productores de La Calera, Sibaté y Tabio.' },
  { year: '2025', title: '12.000 bowls al mes', text: 'Llegamos a nuevas zonas y abrimos el plan para oficinas.' },
  { year: '2026', title: 'Trazabilidad por lote', text: 'Cada pedido tiene origen, hora y temperatura registrados. Beta abierta.' },
]

const values = [
  {
    icon: Leaf,
    title: 'Frescura sin atajos',
    text: 'Cosechamos de madrugada y no congelamos nada. Si un ingrediente no está bueno, no entra al menú.',
  },
  {
    icon: HeartHandshake,
    title: 'Sabor antes que dieta',
    text: 'No contamos calorías por ti ni prometemos milagros. Hacemos comida rica que además te hace bien.',
  },
  {
    icon: Recycle,
    title: 'Cero desperdicio',
    text: 'Compostamos residuos vegetales y trabajamos con pronóstico de demanda para no producir de más.',
  },
  {
    icon: ScanLine,
    title: 'Transparencia radical',
    text: 'Cada lote tiene trazabilidad. Puedes preguntar de dónde viene tu tomate y te lo decimos.',
  },
]

const team = [
  { initials: 'VR', name: 'Valentina Ríos', role: 'Dirección creativa', note: 'Diseña el menú con la cosecha.' },
  { initials: 'CT', name: 'Camilo Torres', role: 'Jefatura de cocina', note: 'Armó el primer bowl en 2021.' },
  { initials: 'AB', name: 'Andrea Beltrán', role: 'Compras y fincas', note: 'Habla con los productores cada semana.' },
]

export function Nosotros() {
  usePageMeta(
    'Nosotros — Salad Lovers',
    'Desde 2021 hacemos ensaladas frescas en Bogotá con ingredientes de ocho fincas locales. Frescura sin atajos, trazabilidad real y cero conservantes.',
  )

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink/10">
        <div className="pointer-events-none absolute -right-20 top-10 h-80 w-80 rounded-full border border-forest/10" aria-hidden="true" />
        <div className="container-x grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div>
            <p className="eyebrow flex items-center gap-3 text-moss">
              <span className="inline-block h-px w-7 bg-moss/50" />
              Nosotros / SL-{site.stats.since}
            </p>
            <h1 className="mt-5 text-balance font-display text-[3rem] leading-[0.92] tracking-[-0.035em] sm:text-[4rem] lg:text-[4.6rem]">
              Somos lo que{' '}
              <br />
              <span className="relative inline-block italic text-moss">
                cultivamos
                <SquiggleDoodle className="absolute -bottom-2 left-0 w-full" />
              </span>
              .
            </h1>
            <p className="mt-6 max-w-lg text-pretty text-sm leading-relaxed text-ink/65 sm:text-base">
              Salad Lovers nació en una cocina pequeña de Chapinero con una obsesión: que una ensalada
              pudiera ser el plato más deseado del día. Hoy somos un equipo de 18 personas y seguimos
              cortando hojas cada mañana.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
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
                Escríbenos
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </ButtonAnchor>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[460px]" data-reveal>
            <div className="absolute -inset-4 rotate-2 rounded-[3rem] bg-sand" aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.2rem] border border-ink/10 bg-sand" data-parallax>
              <img
                src="/img/salad-3.webp"
                alt="Bowl de ensalada con vegetales frescos recién mezclados"
                width={1400}
                height={1750}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -right-4 top-6 -rotate-6 rounded-xl border border-ink/10 bg-cream px-4 py-3 shadow-soft sm:-right-8">
              <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-moss">Desde</p>
              <p className="font-display text-3xl leading-none">2021</p>
            </div>
            <FreshSticker className="absolute -bottom-8 -left-6 h-28 w-28" />
            <LeafDoodle className="absolute -bottom-6 right-4 h-16 w-16" />
          </div>
        </div>
      </section>

      <section className="container-x py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <p className="eyebrow mb-4 text-moss">El manifiesto</p>
            <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/65">
              <span>Documento</span>
              <span className="h-px w-6 bg-ink/20" />
              <span>01 / 01</span>
            </div>
          </div>
          <div>
            <p className="text-balance font-display text-2xl leading-[1.15] tracking-[-0.015em] text-ink sm:text-[2.1rem]">
              “Queremos que la comida rápida sea, por fin, <span className="italic text-moss">comida de verdad</span>. Sin
              conservantes, sin aderezos escondidos y sin hacernos los tontos con lo que hay en el bowl.”
            </p>
            <div className="mt-8 h-px w-16 bg-orange" aria-hidden="true" />
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink/65">
              Eso significa comprar a quien conocemos, pagar a tiempo y aceptar que el menú depende de
              la cosecha. A veces no habrá mango. A veces el kale llega con más tallo. Preferimos
              contártelo a servirte algo que no está bueno.
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/65">
              También significa medir. Registramos la hora de cosecha, la temperatura de la cadena de
              frío y el lote de cada aderezo. La cocina puede parecer artesanal, pero la operación no es
              un misterio.
            </p>
            <p className="mt-6 font-display text-lg italic text-ink/70">— El equipo de Salad Lovers</p>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-sand/50">
        <div className="container-x py-16 sm:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow mb-4 text-moss">Cómo pensamos / 04 principios</p>
              <h2 className="font-display text-[2rem] leading-[1.04] tracking-[-0.02em] sm:text-4xl">
                Reglas de la casa.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/65">
              No son eslóganes de pared. Son filtros que aplicamos antes de cada compra y cada receta.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }, index) => (
              <article key={title} className="rounded-2xl border border-ink/10 bg-paper p-5" data-reveal>
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-lime/40 text-forest">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[9px] text-ink/65">0{index + 1}</span>
                </div>
                <h3 className="mt-5 font-display text-lg leading-tight">{title}</h3>
                <p className="mt-2 text-[12px] leading-relaxed text-ink/65">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow mb-4 flex items-center gap-3 text-moss">
              <span className="inline-block h-px w-7 bg-moss/50" />
              Bitácora / 2021—2026
            </p>
            <h2 className="font-display text-[2rem] leading-[1.04] tracking-[-0.02em] sm:text-4xl">
              Cinco años
              <br />
              <span className="italic text-moss">en verde.</span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/65">
              Un resumen honesto de lo que cambió, incluyendo lo que todavía estamos aprendiendo.
            </p>
            <TomatoDoodle className="mt-10 hidden h-24 w-24 animate-float sm:block" />
          </div>

          <ol className="relative border-l border-ink/15 pl-6 sm:pl-8">
            {history.map((item) => (
              <li key={item.year} className="relative pb-8 last:pb-0">
                <span className="absolute -left-[31px] top-1 grid h-4 w-4 place-items-center rounded-full border border-forest bg-cream sm:-left-[39px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-forest" />
                </span>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-mono text-xs font-medium text-rust">{item.year}</span>
                  <h3 className="font-display text-lg leading-tight">{item.title}</h3>
                </div>
                <p className="mt-1.5 max-w-lg text-[13px] leading-relaxed text-ink/65">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x pb-16 sm:pb-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest-deep px-6 py-10 text-cream sm:px-10 sm:py-12">
          <div className="grain pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full border border-lime/15" aria-hidden="true" />

          <div className="relative grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
            <div>
              <p className="eyebrow mb-3 text-lime/70">Estándares / SL-04</p>
              <h2 className="font-display text-3xl leading-[1.05] tracking-[-0.02em]">
                Lo que no
                <br />
                <span className="italic text-lime">negociamos.</span>
              </h2>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
              {[
                ['06:40', 'hora límite de cosecha'],
                ['4 °C', 'temperatura de cadena de frío'],
                ['0', 'conservantes añadidos'],
                ['100%', 'empaque compostable'],
              ].map(([value, label]) => (
                <div key={label} className="border-t border-cream/15 pt-3">
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-display text-2xl tracking-[-0.01em] text-lime">{value}</dd>
                  <dd className="mt-1 text-[10px] leading-snug text-cream/70">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="container-x pb-16 sm:pb-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow mb-4 text-moss">Equipo / 18 personas</p>
            <h2 className="font-display text-[2rem] leading-[1.04] tracking-[-0.02em] sm:text-4xl">
              Detrás
              <br />
              <span className="italic text-moss">del verde.</span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/65">
              Cocina, compras, reparto y atención. Todos prueban el menú antes de que salga.
            </p>
            <CarrotDoodle className="mt-10 hidden h-20 w-20 sm:block" />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {team.map((member) => (
              <article key={member.name} className="rounded-2xl border border-ink/10 bg-paper p-5">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-forest font-display text-lg text-lime">
                  {member.initials}
                </div>
                <h3 className="mt-5 font-display text-lg leading-tight">{member.name}</h3>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-moss">{member.role}</p>
                <p className="mt-3 text-[12px] leading-relaxed text-ink/65">{member.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x pb-16 sm:pb-24">
        <div className="flex flex-col items-start justify-between gap-8 rounded-[2rem] border border-ink/10 bg-lime/30 px-6 py-10 sm:flex-row sm:items-center sm:px-10">
          <div className="flex items-start gap-4">
            <AvocadoDoodle className="hidden h-16 w-16 shrink-0 sm:block" />
            <div>
              <p className="eyebrow text-moss">Prueba el menú de hoy</p>
              <h2 className="mt-2 font-display text-2xl leading-tight sm:text-3xl">
                La mejor forma de conocernos es almorzando.
              </h2>
              <p className="mt-2 text-sm text-ink/65">Domicilio en {site.delivery.eta} en zonas de cobertura.</p>
            </div>
          </div>
          <ButtonAnchor
            href={waLink(generalMessage())}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="md"
            className="shrink-0"
          >
            <Check className="h-4 w-4" aria-hidden="true" />
            Pedir ahora
          </ButtonAnchor>
        </div>
      </section>
    </>
  )
}
