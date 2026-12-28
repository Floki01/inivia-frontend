import { forwardRef } from 'react'
import mascota from '../assets/mascota-leyendo.png'
import { BotonEmpezar } from './BotonEmpezar'

export const Hero = forwardRef<HTMLDivElement>(function Hero(_, ctaRef) {
  return (
    <section id="inicio" aria-labelledby="hero-titulo" className="mx-auto w-full max-w-6xl px-5 pt-6 pb-16 sm:px-8 lg:pt-12 lg:pb-28">
      <div className="grid items-center gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        <div className="max-w-xl">
          <h1 id="hero-titulo" data-revelar className="text-display font-black text-balance">
            Aprueba la teórica sin miedo.
          </h1>
          <p data-revelar style={{ '--i': 1 } as React.CSSProperties} className="mt-5 max-w-[36ch] text-lg leading-relaxed text-tinta-suave sm:text-xl">
            Practica con preguntas como las del examen y entiende cada respuesta,
            como si te la explicara un amigo que ya la pasó.
          </p>
          <div ref={ctaRef} data-revelar style={{ '--i': 2 } as React.CSSProperties} className="mt-8">
            <BotonEmpezar className="w-full sm:w-auto" />
          </div>
        </div>

        <img
          data-revelar
          style={{ '--i': 3 } as React.CSSProperties}
          src={mascota}
          alt="La mascota de Inivia lee un libro azul y piensa en una señal de giro a la derecha"
          width={1254}
          height={1254}
          className="mx-auto -mt-2 w-full max-w-[22rem] sm:max-w-md lg:mt-0 lg:max-w-none"
        />
      </div>
    </section>
  )
})
