const pasos = [
  {
    titulo: 'Elige un tema',
    texto: 'Señales, prioridad de paso, velocidades… Empieza por el que más te cuesta.',
  },
  {
    titulo: 'Responde y entiende',
    texto: 'Cada pregunta tiene el formato del examen y te explica por qué la respuesta es esa.',
  },
  {
    titulo: 'Haz un ensayo',
    texto: 'Cuando te sientas listo, prueba un examen completo con tiempo, como el día de la prueba.',
  },
]

/** Pasos unidos por una línea discontinua amarilla, como la línea central de una calle. */
export function ComoFunciona() {
  return (
    <section id="como-funciona" aria-labelledby="como-titulo" className="py-16 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 id="como-titulo" data-revelar className="max-w-[20ch] text-titulo font-black">
          De cero a listo para el examen
        </h2>

        <ol className="relative mt-12 grid gap-10 lg:mt-16 lg:grid-cols-3 lg:gap-12">
          <span
            aria-hidden="true"
            data-impeccable-ignore="repeating-stripes-gradient"
            className="linea-calle absolute top-2 bottom-2 left-[1.25rem] w-1 lg:top-[1.25rem] lg:right-0 lg:bottom-auto lg:left-0 lg:h-1 lg:w-auto"
          />
          {pasos.map((p, i) => (
            <li
              key={p.titulo}
              data-revelar
              style={{ '--i': i } as React.CSSProperties}
              className="relative grid grid-cols-[2.5rem_1fr] gap-x-5 lg:block"
            >
              <span className="relative grid size-10 place-items-center rounded-full bg-tinta text-lg font-black text-blanco ring-8 ring-blanco">
                {i + 1}
              </span>
              <div className="lg:mt-6">
                <h3 className="text-2xl font-black">{p.titulo}</h3>
                <p className="mt-2 max-w-[34ch] text-lg leading-relaxed text-tinta-suave">{p.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
