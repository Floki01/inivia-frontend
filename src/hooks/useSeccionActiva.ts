import { useEffect, useState } from 'react'

/** Devuelve el id de la sección que ocupa el centro de la pantalla. */
export function useSeccionActiva(ids: readonly string[]) {
  const [activa, setActiva] = useState<string | null>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActiva(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    const els = ids.map((id) => document.getElementById(id)).filter((el) => el !== null)
    els.forEach((el) => obs.observe(el))
    // Fuera de todas las secciones (p. ej. en el hero) no hay ninguna activa
    const alInicio = () => {
      if (els[0] && window.scrollY + window.innerHeight / 2 < els[0].offsetTop) setActiva(null)
    }
    window.addEventListener('scroll', alInicio, { passive: true })
    return () => {
      obs.disconnect()
      window.removeEventListener('scroll', alInicio)
    }
  }, [ids])
  return activa
}
