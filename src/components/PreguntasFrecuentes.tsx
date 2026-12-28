// Respuestas de ejemplo: confirmarlas con el producto real antes de publicar.
const faqs = [
  {
    p: '¿Para qué examen me sirve Inivia?',
    r: 'Para el examen teórico de la licencia de conducir. Las preguntas cubren señales, normas de tránsito y conducción segura.',
  },
  {
    p: '¿Las preguntas son como las del examen?',
    r: 'Sí. Tienen el mismo formato: una pregunta con alternativas. La diferencia es que aquí cada una trae su explicación.',
  },
  {
    p: '¿Qué pasa si me equivoco?',
    r: 'Ves cuál era la correcta y por qué. Esa pregunta vuelve más adelante para que la repases hasta dominarla.',
  },
  {
    p: '¿Puedo practicar desde el celular?',
    r: 'Sí, Inivia está pensada primero para el celular. Puedes practicar unos minutos donde estés.',
  },
]

export function PreguntasFrecuentes() {
  return (
    <section id="preguntas-frecuentes" aria-labelledby="faq-titulo" className="bg-cielo/50 py-16 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <h2 id="faq-titulo" data-revelar className="max-w-[14ch] text-titulo font-black">
          Preguntas frecuentes
        </h2>

        <div className="flex flex-col gap-3">
          {faqs.map((f, i) => (
            <details
              key={f.p}
              data-revelar
              style={{ '--i': i } as React.CSSProperties}
              className="group rounded-boton border-2 border-tinta/10 bg-blanco open:border-tinta"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
                {f.p}
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-arena text-xl leading-none transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-[56ch] px-5 pb-5 leading-relaxed text-tinta-suave">{f.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
