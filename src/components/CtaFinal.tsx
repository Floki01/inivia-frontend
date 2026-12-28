import { forwardRef } from 'react'
import { BotonEmpezar } from './BotonEmpezar'
import { SenalGiro } from './SenalGiro'

export const CtaFinal = forwardRef<HTMLDivElement>(function CtaFinal(_, ctaRef) {
  return (
    <section aria-labelledby="cta-titulo" className="px-5 py-16 sm:px-8 lg:py-24">
      <div
        data-revelar
        className="relative mx-auto max-w-6xl overflow-hidden rounded-pieza bg-azul px-6 py-12 [--foco:var(--color-blanco)] sm:px-12 lg:px-16 lg:py-20"
      >
        <SenalGiro className="pointer-events-none absolute -right-12 -bottom-14 size-40 rotate-12 sm:-right-10 sm:-bottom-10 sm:size-72 lg:-right-6 lg:size-96" />
        <div className="relative max-w-xl">
          <h2 id="cta-titulo" className="text-titulo font-black text-blanco">
            Tu licencia empieza con la teórica.
          </h2>
          <p className="mt-4 max-w-[36ch] text-lg leading-relaxed text-blanco">
            Practica hoy unos minutos y llega al examen sabiendo qué te van a preguntar.
          </p>
          <div ref={ctaRef} className="mt-8">
            <BotonEmpezar className="w-full sm:w-auto" />
          </div>
        </div>
      </div>
    </section>
  )
})
