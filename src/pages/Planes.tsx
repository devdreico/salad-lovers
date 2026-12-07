import { ArrowRight, Check, Clock3, PauseCircle, ReceiptText, Sparkles, Truck } from 'lucide-react'
import { Accordion } from '../components/ui/Accordion'
import { ButtonAnchor } from '../components/ui/Button'
import { formatCOP } from '../data/menu'
import { planComparison, plans } from '../data/plans'
import { planFaqs } from '../data/faqs'
import { site } from '../data/site'
import { cn } from '../lib/cn'
import { planMessage, waLink } from '../lib/whatsapp'
import { usePageMeta } from '../lib/usePageMeta'
import { ArrowDoodle, FreshSticker, LeafDoodle, SquiggleDoodle, TomatoDoodle } from '../components/brand/Doodles'

const steps = [
  {
    icon: Sparkles,
    title: 'Elige tu plan',
    text: 'Escríbenos por WhatsApp y te enviamos el menú de la semana con disponibilidad.',
  },
  {
    icon: Clock3,
    title: 'Personaliza',
    text: 'Nos dices qué bowls quieres, restricciones y horario de entrega. Cerramos el domingo.',
  },
  {
    icon: Truck,
    title: 'Recibe fresco',
    text: 'Empacamos la mañana de cada entrega, con aderezo aparte y cadena de frío.',
  },
]

export function Planes() {
  const popularPlan = plans.find((plan) => plan.popular) ?? plans[0]

  usePageMeta(
    'Planes semanales — Salad Lovers',
    'Planes de almuerzos frescos desde $21.450 por comida. Entrega programada, pausa flexible y opciones veganas. Bogotá.',
  )

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink/10">
        <div className="dot-grid pointer-events-none absolute right-0 top-0 h-72 w-72 opacity-40 [mask-image:radial-gradient(circle_at_top_right,black,transparent_70%)]" aria-hidden="true" />
        <div className="container-x relative py-12 sm:py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="eyebrow flex items-center gap-3 text-moss">
                <span className="inline-block h-px w-7 bg-moss/50" />
                Planes / Semanales
              </p>
              <h1 className="mt-5 text-balance font-display text-[3rem] leading-[0.92] tracking-[-0.035em] sm:text-[4rem] lg:text-[4.6rem]">
                Comer bien,{' '}
                <br />
                <span className="relative inline-block italic text-moss">
                  sin pensarlo
                  <SquiggleDoodle className="absolute -bottom-2 left-0 w-full" />
                </span>
                .
              </h1>
              <p className="mt-6 max-w-lg text-pretty text-sm leading-relaxed text-ink/65 sm:text-base">
                Un plan semanal que resuelve tus almuerzos y los de tu equipo. Sin permanencia, sin
                letra pequeña y con la misma frescura del menú de hoy.
              </p>
              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-ink/65">
                <span className="flex items-center gap-1.5">
                  <PauseCircle className="h-3.5 w-3.5 text-moss" aria-hidden="true" /> Pausa flexible
                </span>
                <span className="flex items-center gap-1.5">
                  <ReceiptText className="h-3.5 w-3.5 text-moss" aria-hidden="true" /> Facturación electrónica
                </span>
                <span className="flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 text-moss" aria-hidden="true" /> Domicilio incluido
                </span>
              </div>
            </div>

            <div className="relative hidden justify-end lg:flex" data-reveal>
              <div className="relative w-full max-w-[330px] rounded-2xl border border-ink/10 bg-paper p-5 shadow-soft">
                <div className="flex items-center justify-between border-b border-ink/10 pb-3">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/65">Plan más elegido</p>
                  <span className="rounded-full bg-lime px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em]">Balance</span>
                </div>
                <p className="mt-4 font-display text-2xl leading-none">{popularPlan.meals}</p>
                <p className="mt-1 text-[11px] text-ink/65">{popularPlan.cadence} · menú rotativo</p>
                <div className="mt-4 flex items-end gap-2">
                  <span className="font-display text-3xl tracking-[-0.02em]">{formatCOP(popularPlan.price)}</span>
                  <span className="pb-1 font-mono text-[9px] uppercase tracking-[0.1em] text-ink/65">/ semana</span>
                </div>
                <div className="mt-4 space-y-2 border-t border-ink/10 pt-3">
                  {popularPlan.features.slice(1, 4).map((item) => (
                    <p key={item} className="flex items-center gap-2 text-[11px] text-ink/65">
                      <Check className="h-3 w-3 shrink-0 text-forest" strokeWidth={3} aria-hidden="true" />
                      {item}
                    </p>
                  ))}
                </div>
                <FreshSticker className="absolute -right-8 -top-10 h-24 w-24" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-12 sm:py-16">
        <div className="grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.id}
              id={plan.id}
              className={cn(
                'relative flex scroll-mt-32 flex-col rounded-[1.75rem] border p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7',
                plan.popular
                  ? 'border-forest bg-forest-deep text-cream shadow-card'
                  : 'border-ink/10 bg-paper text-ink',
              )}
            >
              {plan.popular && (
                <>
                  <div className="grain pointer-events-none absolute inset-0 rounded-[1.75rem] opacity-[0.07]" aria-hidden="true" />
                  <span className="absolute right-5 top-5 rounded-full bg-lime px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-ink">
                    Más elegido
                  </span>
                </>
              )}

              <div className="relative">
                <p className={cn('eyebrow', plan.popular ? 'text-lime/70' : 'text-moss')}>{plan.meals}</p>
                <h2 className="mt-2 font-display text-[1.75rem] leading-none tracking-[-0.02em]">{plan.name}</h2>
                <p className={cn('mt-2 max-w-[26ch] text-[12px] leading-relaxed', plan.popular ? 'text-cream/70' : 'text-ink/65')}>
                  {plan.description}
                </p>

                <div className={cn('mt-6 border-t pt-5', plan.popular ? 'border-cream/15' : 'border-ink/10')}>
                  <div className="flex items-end gap-1.5">
                    <span className="font-display text-[2.4rem] leading-none tracking-[-0.03em]">{formatCOP(plan.price)}</span>
                  </div>
                  <p className={cn('mt-1.5 font-mono text-[9px] uppercase tracking-[0.12em]', plan.popular ? 'text-cream/70' : 'text-ink/65')}>
                    {plan.cadence} · {formatCOP(plan.perMeal)} por almuerzo
                  </p>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-[12px] leading-snug">
                      <span
                        className={cn(
                          'mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full',
                          plan.popular ? 'bg-lime/15 text-lime' : 'bg-lime/40 text-forest',
                        )}
                      >
                        <Check className="h-2.5 w-2.5" strokeWidth={3.5} aria-hidden="true" />
                      </span>
                      <span className={plan.popular ? 'text-cream/75' : 'text-ink/65'}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-7 flex flex-1 flex-col justify-end">
                <ButtonAnchor
                  href={waLink(planMessage(plan.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant={plan.popular ? 'lime' : 'primary'}
                  size="md"
                  className="w-full"
                >
                  Elegir {plan.name}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </ButtonAnchor>
                <p className={cn('mt-2.5 text-center font-mono text-[8px] uppercase tracking-[0.1em]', plan.popular ? 'text-cream/70' : 'text-ink/65')}>
                  Se activa por WhatsApp · sin pago en línea
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-5 text-center font-mono text-[9px] uppercase tracking-[0.12em] text-ink/65">
          Precios en COP · Domicilio incluido en zonas de cobertura · Pausa con 48 h de anticipación
        </p>
      </section>

      <section className="border-y border-ink/10 bg-sand/50">
        <div className="container-x py-14 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
            <div>
              <p className="eyebrow mb-4 text-moss">Comparador / SL-Planes</p>
              <h2 className="font-display text-[2rem] leading-[1.04] tracking-[-0.02em] sm:text-4xl">
                Lado a lado,
                <br />
                <span className="italic text-moss">sin sorpresas.</span>
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/65">
                Los tres incluyen ingredientes frescos, aderezo aparte y empaque compostable. Cambia
                el volumen y la frecuencia.
              </p>
              <LeafDoodle className="mt-8 hidden h-16 w-16 sm:block" />
            </div>

            <div className="overflow-hidden rounded-2xl border border-ink/10 bg-paper">
              <table className="w-full text-left text-[12px]">
                <caption className="sr-only">Comparación de los planes semanales</caption>
                <thead>
                  <tr className="border-b border-ink/10 bg-cream/60">
                    <th scope="col" className="px-4 py-3 font-mono text-[9px] font-normal uppercase tracking-[0.12em] text-ink/65">
                      Incluye
                    </th>
                    <th scope="col" className="px-3 py-3 text-center font-display text-sm font-medium">Fresh</th>
                    <th scope="col" className="px-3 py-3 text-center font-display text-sm font-medium text-forest">Balance</th>
                    <th scope="col" className="px-3 py-3 text-center font-display text-sm font-medium">Oficina</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10">
                  {planComparison.map((row) => (
                    <tr key={row.label}>
                      <th scope="row" className="px-4 py-3 font-normal text-ink/65">{row.label}</th>
                      <td className="px-3 py-3 text-center font-mono text-[11px] text-ink/70">{row.fresh}</td>
                      <td className="bg-lime/15 px-3 py-3 text-center font-mono text-[11px] font-medium text-forest">{row.balance}</td>
                      <td className="px-3 py-3 text-center font-mono text-[11px] text-ink/70">{row.oficina}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <p className="eyebrow mb-4 flex items-center gap-3 text-moss">
              <span className="inline-block h-px w-7 bg-moss/50" />
              Cómo funciona
            </p>
            <h2 className="font-display text-[2rem] leading-[1.04] tracking-[-0.02em] sm:text-4xl">
              Tres pasos.
              <br />
              <span className="italic text-moss">Cero fricción.</span>
            </h2>
            <div className="mt-8 flex items-end gap-2">
              <ArrowDoodle className="h-10 w-20" />
              <p className="max-w-[12ch] font-display text-sm italic leading-tight text-ink/65">así de simple</p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <div key={title} className="rounded-2xl border border-ink/10 bg-paper p-5" data-reveal>
                <div className="flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-lime/40 text-forest">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[9px] text-ink/65">0{index + 1}</span>
                </div>
                <h3 className="mt-5 font-display text-lg leading-tight">{title}</h3>
                <p className="mt-2 text-[12px] leading-relaxed text-ink/65">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x pb-16 sm:pb-24">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <p className="eyebrow mb-4 text-moss">Dudas / Planes</p>
            <h2 className="font-display text-[2rem] leading-[1.04] tracking-[-0.02em] sm:text-4xl">
              Lo que suelen
              <br />
              <span className="italic text-moss">preguntar.</span>
            </h2>
            <div className="mt-8 flex items-center gap-3 rounded-xl border border-ink/10 bg-paper p-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lime/40 font-mono text-[10px] text-forest">WA</span>
              <p className="text-[11px] leading-snug text-ink/65">
                ¿Tu equipo tiene restricciones? Escríbenos y armamos un plan a medida.
              </p>
            </div>
          </div>
          <Accordion items={planFaqs} />
        </div>
      </section>

      <section className="container-x pb-16 sm:pb-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-lime px-6 py-10 text-ink sm:rounded-[2.5rem] sm:px-12 sm:py-14">
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
          <TomatoDoodle className="pointer-events-none absolute -bottom-6 -left-4 hidden h-28 w-28 -rotate-12 sm:block" />
          <div className="relative mx-auto max-w-2xl text-center">
            <p className="eyebrow text-forest/70">Empieza cuando quieras</p>
            <h2 className="mt-3 text-balance font-display text-[2rem] leading-[0.98] tracking-[-0.03em] sm:text-5xl">
              Tu semana, resuelta
              <br />
              desde <span className="italic">el próximo lunes.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-forest/70">
              Escríbenos y te enviamos el menú, las zonas de entrega y el formulario de preferencias.
            </p>
            <ButtonAnchor
              href={waLink(planMessage('plan semanal'))}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="lg"
              className="mt-7"
            >
              Activar mi plan
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </ButtonAnchor>
            <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-forest/50">
              Domicilio en {site.delivery.zones.join(' · ')}
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
