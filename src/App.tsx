import { useRef } from 'react'
import { AppBar } from './components/AppBar'
import { BarraCtaMovil } from './components/BarraCtaMovil'
import { ComoFunciona } from './components/ComoFunciona'
import { CtaFinal } from './components/CtaFinal'
import { DemoApp } from './components/DemoApp'
import { Hero } from './components/Hero'
import { PiePagina } from './components/PiePagina'
import { PreguntaPrueba } from './components/PreguntaPrueba'
import { PreguntasFrecuentes } from './components/PreguntasFrecuentes'
import { useRevelar } from './hooks/useRevelar'
import { useVisible } from './hooks/useVisible'

function App() {
  useRevelar()

  const ctaHero = useRef<HTMLDivElement>(null)
  const ctaPrueba = useRef<HTMLDivElement>(null)
  const ctaFinal = useRef<HTMLDivElement>(null)
  const heroVisible = useVisible(ctaHero, true)
  const pruebaVisible = useVisible(ctaPrueba)
  const finalVisible = useVisible(ctaFinal)

  return (
    <>
      <AppBar />
      <main className="flex-1">
        <Hero ref={ctaHero} />
        <ComoFunciona />
        <DemoApp />
        <PreguntaPrueba ref={ctaPrueba} />
        <PreguntasFrecuentes />
        <CtaFinal ref={ctaFinal} />
      </main>
      <PiePagina />
      {/* Espacio para que la barra fija no tape el pie en móvil */}
      <div className="h-20 sm:hidden" aria-hidden="true" />
      {/* La barra fija solo aparece cuando ningún otro CTA está a la vista */}
      <BarraCtaMovil visible={!heroVisible && !pruebaVisible && !finalVisible} />
    </>
  )
}

export default App
