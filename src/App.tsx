import { useEffect, useRef, useState } from 'react'
import { BarraCtaMovil } from './components/BarraCtaMovil'
import { DemoApp } from './components/DemoApp'
import { Hero } from './components/Hero'

function App() {
  const ctaRef = useRef<HTMLDivElement>(null)
  const [ctaFueraDeVista, setCtaFueraDeVista] = useState(false)

  useEffect(() => {
    const el = ctaRef.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => setCtaFueraDeVista(!e.isIntersecting))
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <Hero ref={ctaRef} />
      <main className="flex-1">
        <DemoApp />

        {/* Tercera sección: reservada, contenido por definir */}
        <section
          id="empezar"
          aria-label="Sección por definir"
          className="min-h-[50vh] pb-24 sm:pb-0"
        />
      </main>
      <BarraCtaMovil visible={ctaFueraDeVista} />
    </>
  )
}

export default App
