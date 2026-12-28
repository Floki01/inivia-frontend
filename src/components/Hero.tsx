import { forwardRef } from 'react'
import logo from '../assets/inivia-logo.png'
import mascota from '../assets/mascota-leyendo.png'
import { BotonEmpezar } from './BotonEmpezar'

export const Hero = forwardRef<HTMLDivElement>(function Hero(_, ctaRef) {
  return (
    <header className="mx-auto w-full max-w-6xl px-5 pt-5 pb-14 sm:px-8 lg:pb-24">
      <img
        src={logo}
        alt="Inivia"
        width={2172}
        height={724}
        className="h-11 w-auto mix-blend-multiply brightness-[1.06] contrast-[1.15] sm:h-12"
      />

      <div className="mt-8 grid items-center gap-6 lg:mt-14 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        <div className="max-w-xl">
          <h1 className="text-display font-black text-balance">
            Aprueba la teórica sin miedo.
          </h1>
          <p className="mt-5 max-w-[36ch] text-lg leading-relaxed text-tinta-suave sm:text-xl">
            Practica con preguntas como las del examen y entiende cada respuesta,
            como si te la explicara un amigo que ya la pasó.
          </p>
          <div ref={ctaRef} className="mt-8">
            <BotonEmpezar className="w-full sm:w-auto" />
          </div>
        </div>

        <img
          src={mascota}
          alt="La mascota de Inivia lee un libro azul y piensa en una señal de giro a la derecha"
          width={1254}
          height={1254}
          className="mx-auto -mt-2 w-full max-w-[22rem] sm:max-w-md lg:mt-0 lg:max-w-none"
        />
      </div>
    </header>
  )
})
