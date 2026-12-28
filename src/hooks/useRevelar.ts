import { useEffect } from 'react'

/**
 * Animación al desplazarse: todo elemento con data-revelar aparece una vez
 * cuando entra en pantalla. El retraso escalonado se da con style={{ '--i': n }}.
 * Los estilos están en index.css: solo ocultan con la clase .js en <html>,
 * y respetan prefers-reduced-motion.
 */
export function useRevelar() {
  useEffect(() => {
    const elementos = document.querySelectorAll('[data-revelar]')
    if (!('IntersectionObserver' in window)) {
      elementos.forEach((el) => el.setAttribute('data-visible', ''))
      return
    }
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
    elementos.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}
