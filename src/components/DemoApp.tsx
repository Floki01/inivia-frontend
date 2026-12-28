import { Telefono } from './Telefono'

const pantallas = [
  { nombre: 'Preguntas', texto: 'Preguntas con el mismo formato del examen.' },
  { nombre: 'Explicaciones', texto: 'Cada respuesta viene con el porqué, en palabras simples.' },
  { nombre: 'Tu avance', texto: 'Ves qué temas dominas y cuáles repasar.' },
]

export function DemoApp() {
  return (
    <section id="la-app" aria-labelledby="demo-titulo" className="bg-arena py-16 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 id="demo-titulo" data-revelar className="max-w-[22ch] text-titulo font-black">
          Así se ve Inivia en tu celular
        </h2>
      </div>

      {/* Móvil: carrusel deslizable. Escritorio: tres teléfonos, el del medio adelante. */}
      <ul className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-8 lg:mx-auto lg:max-w-6xl lg:items-center lg:justify-center lg:gap-10 lg:overflow-visible">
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
    </section>
  )
}
