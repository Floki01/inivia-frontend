import { forwardRef, useId, useState } from 'react'
import { BotonEmpezar } from './BotonEmpezar'
import { SenalGiro } from './SenalGiro'

const opciones = [
  { id: 'a', texto: 'Debes girar obligatoriamente a la derecha' },
  { id: 'b', texto: 'Se aproxima una curva a la derecha' },
  { id: 'c', texto: 'Está prohibido girar a la izquierda' },
] as const

const CORRECTA = 'b'

/** Una pregunta real del examen para probar la app sin registrarse. */
export const PreguntaPrueba = forwardRef<HTMLDivElement>(function PreguntaPrueba(_, ctaRef) {
  const [elegida, setElegida] = useState<string | null>(null)
  const tituloId = useId()
  const respondida = elegida !== null
  const acerto = elegida === CORRECTA

  return (
    <section id="prueba" aria-labelledby={tituloId} className="py-16 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div data-revelar className="lg:pt-4">
          <h2 id={tituloId} className="max-w-[16ch] text-titulo font-black">
            Prueba con una pregunta del examen
          </h2>
          <p className="mt-4 max-w-[38ch] text-lg leading-relaxed text-tinta-suave">
            Así practicas en Inivia: respondes, ves si acertaste y entiendes por qué.
          </p>
        </div>

        <div data-revelar style={{ '--i': 1 } as React.CSSProperties} className="rounded-pieza border-2 border-tinta bg-crema p-5 sm:p-8">
          <div className="flex items-center gap-4">
            <SenalGiro className="size-16 shrink-0 sm:size-20" />
            <p className="text-xl font-bold sm:text-2xl">¿Qué te indica esta señal amarilla en forma de rombo?</p>
          </div>

          <ul className="mt-6 flex flex-col gap-3">
            {opciones.map((o) => {
              const esElegida = elegida === o.id
              const esCorrecta = o.id === CORRECTA
              let estado = 'border-tinta/15 bg-blanco hover:border-tinta'
              if (respondida && esCorrecta) estado = 'border-verde bg-verde/15'
              else if (esElegida) estado = 'border-rojo bg-rojo/10'
              else if (respondida) estado = 'border-tinta/10 bg-blanco text-tinta-suave'

              return (
                <li key={o.id}>
                  <button
                    type="button"
                    onClick={() => setElegida(o.id)}
                    aria-pressed={esElegida}
                    className={`flex w-full items-center gap-3 rounded-boton border-2 px-4 py-3.5 text-left text-lg transition-colors ${estado}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`grid size-7 shrink-0 place-items-center rounded-full border-2 text-sm font-bold ${
                        respondida && esCorrecta
                          ? 'border-verde bg-verde text-tinta'
                          : esElegida
                            ? 'border-rojo bg-rojo text-blanco'
                            : 'border-tinta/30'
                      }`}
                    >
                      {respondida && esCorrecta ? '✓' : esElegida ? '✕' : ''}
                    </span>
                    {o.texto}
                  </button>
                </li>
              )
            })}
          </ul>

          <div aria-live="polite">
            {respondida && (
              <div className="mt-6 border-t-2 border-tinta/10 pt-6">
                <p className="text-xl font-black">{acerto ? '¡Correcto!' : 'Casi. La correcta es la segunda.'}</p>
                <p className="mt-2 max-w-[52ch] leading-relaxed text-tinta-suave">
                  Las señales amarillas en forma de rombo son de advertencia: avisan de un peligro más adelante.
                  Esta anticipa una curva a la derecha, así que baja la velocidad antes de entrar en ella.
                </p>
              </div>
            )}
          </div>

          <div ref={ctaRef} className="mt-8">
            <p className="mb-3 font-bold">{respondida ? 'Hay muchas más esperándote.' : 'Elige una respuesta para ver la explicación.'}</p>
            <BotonEmpezar className="w-full" />
          </div>
        </div>
      </div>
    </section>
  )
})
