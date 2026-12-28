import type { ReactNode } from 'react'
import { IconoCorrecto } from './Iconos'
import { SenalGiro } from './SenalGiro'

export type Pantalla = 'Preguntas' | 'Explicaciones' | 'Tu avance'

type Props = { pantalla: Pantalla; className?: string }

/**
 * Teléfono con una ilustración de la pantalla, hecha con el contenido real de
 * la landing (la pregunta de prueba y los temas de "Cómo funciona").
 * Reemplazable por capturas reales de la app cuando existan.
 * El texto interior escala con el ancho del teléfono (unidades cqw).
 */
export function Telefono({ pantalla, className = '' }: Props) {
  return (
    <div
      role="img"
      aria-label={`Ilustración de la pantalla ${pantalla} de la app`}
      className={`relative aspect-[9/19] w-full rounded-[2.5rem] border-[10px] border-tinta bg-tinta ${className}`}
    >
      <div aria-hidden="true" className="absolute top-2 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-tinta" />
      <div aria-hidden="true" className="@container size-full overflow-hidden rounded-[1.85rem] bg-crema">
        <div className="flex h-full flex-col px-[7cqw] pt-[17cqw] pb-[7cqw] text-[5.4cqw] leading-snug text-tinta">
          {pantalla === 'Preguntas' && <PantallaPregunta />}
          {pantalla === 'Explicaciones' && <PantallaExplicacion />}
          {pantalla === 'Tu avance' && <PantallaAvance />}
        </div>
      </div>
    </div>
  )
}

function Barra({ valor, color = 'bg-azul' }: { valor: number; color?: string }) {
  return (
    <div className="h-[2.4cqw] w-full rounded-full bg-arena">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${valor}%` }} />
    </div>
  )
}

function Opcion({ children, correcta = false }: { children: ReactNode; correcta?: boolean }) {
  return (
    <div
      className={`flex items-center gap-[3cqw] rounded-[4cqw] border-[0.8cqw] px-[4cqw] py-[3.2cqw] font-semibold ${
        correcta ? 'border-verde bg-verde/15' : 'border-tinta/15 bg-blanco'
      }`}
    >
      <span
        className={`grid size-[6.5cqw] shrink-0 place-items-center rounded-full border-[0.8cqw] ${
          correcta ? 'border-verde bg-verde' : 'border-tinta/30'
        }`}
      >
        {correcta && <IconoCorrecto className="size-[4.5cqw]" />}
      </span>
      {children}
    </div>
  )
}

function PantallaPregunta() {
  return (
    <>
      <div className="flex items-center justify-between font-bold">
        <span>Señales</span>
        <span className="text-tinta-suave">Pregunta 4</span>
      </div>
      <div className="mt-[3cqw]">
        <Barra valor={22} />
      </div>
      <SenalGiro className="mx-auto mt-[9cqw] size-[30cqw]" />
      <p className="mt-[6cqw] text-[6.4cqw] font-black leading-tight">¿Qué te indica esta señal?</p>
      <div className="mt-[5cqw] flex flex-col gap-[2.6cqw]">
        <Opcion>Giro obligatorio</Opcion>
        <Opcion>Curva a la derecha</Opcion>
        <Opcion>Prohibido girar</Opcion>
      </div>
    </>
  )
}

function PantallaExplicacion() {
  return (
    <>
      <div className="flex items-center gap-[3cqw]">
        <SenalGiro className="size-[14cqw] shrink-0" />
        <p className="font-bold leading-tight">¿Qué te indica esta señal?</p>
      </div>
      <div className="mt-[5cqw]">
        <Opcion correcta>Curva a la derecha</Opcion>
      </div>
      <p className="mt-[7cqw] text-[7cqw] font-black">¡Correcto!</p>
      <div className="mt-[3cqw] rounded-[4cqw] bg-cielo p-[4.5cqw]">
        <p className="font-bold">Por qué</p>
        <p className="mt-[1.5cqw] text-tinta-suave">
          Los rombos amarillos son de advertencia. Esta anticipa una curva: baja la velocidad antes de entrar.
        </p>
      </div>
      <div className="mt-auto rounded-[4cqw] bg-verde py-[3.6cqw] text-center font-bold">Siguiente</div>
    </>
  )
}

const temas = [
  { nombre: 'Señales', valor: 82, color: 'bg-verde' },
  { nombre: 'Prioridad de paso', valor: 58, color: 'bg-azul' },
  { nombre: 'Velocidades', valor: 31, color: 'bg-amarillo', repasar: true },
]

function PantallaAvance() {
  return (
    <>
      <p className="text-[7cqw] font-black">Tu avance</p>
      <p className="mt-[1cqw] text-tinta-suave">Así vas por tema</p>
      <div className="mt-[6cqw] flex flex-col gap-[3cqw]">
        {temas.map((t) => (
          <div key={t.nombre} className="rounded-[4cqw] bg-blanco p-[4cqw]">
            <div className="flex items-center justify-between gap-[2cqw] font-bold">
              <span>{t.nombre}</span>
              {t.repasar && (
                <span className="rounded-full bg-amarillo px-[2.5cqw] py-[0.6cqw] text-[4.4cqw]">Repasar</span>
              )}
            </div>
            <div className="mt-[3cqw]">
              <Barra valor={t.valor} color={t.color} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto rounded-[4cqw] bg-verde py-[3.6cqw] text-center font-bold">Repasar Velocidades</div>
    </>
  )
}
