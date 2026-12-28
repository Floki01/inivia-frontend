import { useEffect, useRef, useState, type RefObject } from 'react'
import { BarraCtaMovil } from './components/BarraCtaMovil'
import { DemoApp } from './components/DemoApp'
import { Hero } from './components/Hero'
import { PreguntaPrueba } from './components/PreguntaPrueba'

function useVisible(ref: RefObject<HTMLElement | null>, inicial: boolean) {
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

function App() {
  const ctaHero = useRef<HTMLDivElement>(null)
  const ctaFinal = useRef<HTMLDivElement>(null)
  const heroVisible = useVisible(ctaHero, true)
  const finalVisible = useVisible(ctaFinal, false)

  return (
    <>
      <Hero ref={ctaHero} />
      <main className="flex-1 pb-24 sm:pb-0">
        <DemoApp />
        <PreguntaPrueba ref={ctaFinal} />
      </main>
      {/* La barra fija solo aparece cuando ningún otro CTA está a la vista */}
      <BarraCtaMovil visible={!heroVisible && !finalVisible} />
    </>
  )
}

export default App
