import { useEffect, useState, type RefObject } from 'react'

/** true mientras el elemento está dentro de la pantalla. */
export function useVisible(ref: RefObject<HTMLElement | null>, inicial = false) {
  const [visible, setVisible] = useState(inicial)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    obs.observe(el)
    return () => obs.disconnect()
  }, [ref])
  return visible
}
