import { forwardRef } from 'react'
import mascota640 from '../assets/mascota-leyendo-640.webp'
import mascota1000 from '../assets/mascota-leyendo-1000.webp'
import { BotonEmpezar } from './BotonEmpezar'

/** Hero: entrada solo con desplazamiento (.entrada) para que el LCP pinte de inmediato. */
export const Hero = forwardRef<HTMLDivElement>(function Hero(_, ctaRef) {
  return (
    <section id="inicio" aria-labelledby="hero-titulo" className="mx-auto w-full max-w-6xl px-5 pt-6 pb-16 sm:px-8 lg:pt-12 lg:pb-28">
      <div className="grid items-center gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        <div className="max-w-xl">
          <h1 id="hero-titulo" className="entrada text-display font-black">
            Aprueba la teórica sin miedo.
          </h1>
          <p style={{ '--i': 1 } as React.CSSProperties} className="entrada mt-5 max-w-[36ch] text-lg leading-relaxed text-tinta-suave sm:text-xl">
            Practica con preguntas como las del examen y entiende cada respuesta,
            como si te la explicara un amigo que ya la pasó.
          </p>
          <div ref={ctaRef} style={{ '--i': 2 } as React.CSSProperties} className="entrada mt-8">
            <BotonEmpezar className="w-full sm:w-auto" />
          </div>
        </div>

        <img
          src={mascota1000}
          srcSet={`${mascota640} 640w, ${mascota1000} 1000w`}
          sizes="(min-width: 1024px) 32rem, (min-width: 640px) 28rem, 22rem"
          fetchPriority="high"
          decoding="async"
          style={{ '--i': 3 } as React.CSSProperties}
          alt="La mascota de Inivia lee un libro azul y piensa en una señal de giro a la derecha"
          width={1000}
          height={1000}
          className="entrada mx-auto -mt-2 h-auto w-full max-w-[22rem] sm:max-w-md lg:mt-0 lg:max-w-none"
        />
      </div>
    </section>
  )
})
