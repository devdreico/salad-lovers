import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { ButtonLink } from '../components/ui/Button'
import { BowlDoodle, LeafDoodle, SparkleDoodle, TomatoDoodle } from '../components/brand/Doodles'
import { usePageMeta } from '../lib/usePageMeta'

export function NotFound() {
  usePageMeta('Página no encontrada — Salad Lovers', 'Esta hoja no está en el menú. Vuelve al inicio o explora los platos de temporada.')

  return (
    <section className="relative overflow-hidden">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]" aria-hidden="true" />
      <div className="container-x relative flex min-h-[64vh] flex-col items-center justify-center py-20 text-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-moss">Error 404 / Fuera de carta</span>
        <BowlDoodle className="mt-8 h-28 w-36 animate-float" />
        <h1 className="mt-8 max-w-2xl text-balance font-display text-[2.6rem] leading-[0.95] tracking-[-0.03em] sm:text-6xl">
          Esta hoja no está{' '}
          <br />
          <span className="italic text-moss">en el menú.</span>
        </h1>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/65">
          Puede que el plato haya cambiado con la cosecha o que el enlace esté mal. Vuelve al inicio
          y te armamos algo rico.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink to="/" variant="primary" size="lg">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Volver al inicio
          </ButtonLink>
          <ButtonLink to="/menu" variant="outline" size="lg">
            Ver el menú
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
        <p className="mt-8 text-[11px] text-ink/65">
          ¿Buscabas algo?{' '}
          <Link to="/contacto" className="underline underline-offset-4 hover:text-ink">
            Escríbenos
          </Link>
          .
        </p>

        <TomatoDoodle className="absolute bottom-16 left-[12%] hidden h-16 w-16 -rotate-12 lg:block" />
        <LeafDoodle className="absolute right-[14%] top-24 hidden h-16 w-16 lg:block" />
        <SparkleDoodle className="absolute right-[28%] top-16 hidden h-5 w-5 sm:block" />
      </div>
    </section>
  )
}
