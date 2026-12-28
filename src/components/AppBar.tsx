import { useEffect, useRef, useState } from 'react'
import logo from '../assets/inivia-logo.min.png'
import { secciones } from '../data/secciones'
import { useSeccionActiva } from '../hooks/useSeccionActiva'
import { BotonEmpezar } from './BotonEmpezar'

const ids = secciones.map((s) => s.id)

export function AppBar() {
  const activa = useSeccionActiva(ids)
  const [abierto, setAbierto] = useState(false)
  const [conBorde, setConBorde] = useState(false)
  const botonMenu = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const alDesplazar = () => setConBorde(window.scrollY > 8)
    alDesplazar()
    window.addEventListener('scroll', alDesplazar, { passive: true })
    return () => window.removeEventListener('scroll', alDesplazar)
  }, [])

  useEffect(() => {
    if (!abierto) return
    // Al cerrar con Escape el menú pasa a inert: el foco vuelve al botón para no perderse
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setAbierto(false)
      botonMenu.current?.focus()
    }
    window.addEventListener('keydown', alTeclear)
    return () => window.removeEventListener('keydown', alTeclear)
  }, [abierto])

  return (
    <header
      className={`sticky top-0 z-30 bg-blanco/90 backdrop-blur transition-[border-color] duration-200 border-b-2 ${
        conBorde || abierto ? 'border-tinta/10' : 'border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8 lg:h-20">
        <a href="#inicio" aria-label="Inivia, ir al inicio" onClick={() => setAbierto(false)}>
          <img
            src={logo}
            alt=""
            width={316}
            height={132}
            className="h-9 w-auto lg:h-11"
          />
        </a>

        <nav aria-label="Secciones" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {secciones.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={activa === s.id ? 'true' : undefined}
                  className={`rounded-full px-4 py-2 font-semibold transition-colors hover:bg-arena ${
                    activa === s.id ? 'bg-cielo text-azul' : 'text-tinta-suave'
                  }`}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <BotonEmpezar compacto />
        </div>

        <button
          ref={botonMenu}
          type="button"
          onClick={() => setAbierto((v) => !v)}
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          className="grid size-11 place-items-center rounded-full hover:bg-arena lg:hidden"
        >
          <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d={abierto ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h10'} className="transition-all" />
          </svg>
        </button>
      </div>

      <nav
        id="menu-movil"
        aria-label="Secciones"
        inert={!abierto}
        className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out lg:hidden ${
          abierto ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="min-h-0">
          <ul className="flex flex-col px-5 pt-2 pb-6 sm:px-8">
            {secciones.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={() => setAbierto(false)}
                  aria-current={activa === s.id ? 'true' : undefined}
                  className={`flex items-center justify-between border-b-2 border-tinta/5 py-4 text-xl font-bold ${
                    activa === s.id ? 'text-azul' : ''
                  }`}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  )
}
