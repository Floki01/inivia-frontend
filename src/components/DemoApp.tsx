import { useEffect, useRef, useState } from 'react'
import { Telefono, type Pantalla } from './Telefono'

const pantallas: { nombre: Pantalla; texto: string }[] = [
  { nombre: 'Preguntas', texto: 'Preguntas con el mismo formato del examen.' },
  { nombre: 'Explicaciones', texto: 'Cada respuesta viene con el porqué, en palabras simples.' },
  { nombre: 'Tu avance', texto: 'Ves qué temas dominas y cuáles repasar.' },
]

export function DemoApp() {
  const carrusel = useRef<HTMLUListElement>(null)
  const [actual, setActual] = useState(0)

  // Posición del carrusel (móvil y tablet) para los puntos indicadores
  useEffect(() => {
    const ul = carrusel.current
    if (!ul) return
    const alDesplazar = () => {
      const items = [...ul.children] as HTMLElement[]
      const centro = ul.scrollLeft + ul.clientWidth / 2
      let cercano = 0
      items.forEach((el, i) => {
        const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - centro)
        const dMin = Math.abs(items[cercano].offsetLeft + items[cercano].offsetWidth / 2 - centro)
        if (d < dMin) cercano = i
      })
      setActual(cercano)
    }
    ul.addEventListener('scroll', alDesplazar, { passive: true })
    return () => ul.removeEventListener('scroll', alDesplazar)
  }, [])

  const irA = (i: number) => {
    const ul = carrusel.current
    const el = ul?.children[i] as HTMLElement | undefined
    if (!ul || !el) return
    const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ul.scrollTo({ left: el.offsetLeft - (ul.clientWidth - el.offsetWidth) / 2, behavior: suave ? 'smooth' : 'auto' })
  }

  return (
    <section id="la-app" aria-labelledby="demo-titulo" className="bg-arena py-16 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 id="demo-titulo" data-revelar className="max-w-[22ch] text-titulo font-black">
          Así se ve Inivia en tu celular
        </h2>
      </div>

      {/* Móvil: carrusel deslizable con puntos. Escritorio: tres teléfonos, el del medio adelante. */}
      <ul
        ref={carrusel}
        className="sin-barra mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8 lg:mx-auto lg:max-w-6xl lg:items-center lg:justify-center lg:gap-10 lg:overflow-visible"
      >
        {pantallas.map((p, i) => (
          <li
            key={p.nombre}
            className={`w-[68%] shrink-0 snap-center sm:w-[42%] lg:w-[14.5rem] ${
              i === 1 ? 'lg:-translate-y-6 lg:w-[16.5rem]' : ''
            }`}
          >
            <div data-revelar style={{ '--i': i } as React.CSSProperties}>
              <Telefono pantalla={p.nombre} />
              <h3 className="mt-5 text-xl font-bold">{p.nombre}</h3>
              <p className="mt-1 max-w-[30ch] text-tinta-suave">{p.texto}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex justify-center gap-1 lg:hidden">
        {pantallas.map((p, i) => (
          <button
            key={p.nombre}
            type="button"
            onClick={() => irA(i)}
            aria-label={`Ver pantalla ${p.nombre}`}
            aria-current={actual === i ? 'true' : undefined}
            className="grid size-8 place-items-center rounded-full"
          >
            <span
              className={`block h-2.5 rounded-full transition-[width,background-color] duration-300 ${
                actual === i ? 'w-6 bg-tinta' : 'w-2.5 bg-tinta/30'
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  )
}
