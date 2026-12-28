import { useEffect } from 'react'

/**
 * Animación al desplazarse: todo elemento con data-revelar aparece una vez
 * cuando entra en pantalla. El retraso escalonado se da con style={{ '--i': n }}.
 * Los estilos están en index.css y respetan prefers-reduced-motion.
 */
export function useRevelar() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            e.target.setAttribute('data-visible', '')
            obs.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.15 },
    )
    document.querySelectorAll('[data-revelar]').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}
