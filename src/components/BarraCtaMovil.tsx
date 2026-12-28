import { BotonEmpezar } from './BotonEmpezar'

/** En móvil, el CTA queda fijo abajo cuando el del hero sale de pantalla. */
export function BarraCtaMovil({ visible }: { visible: boolean }) {
  return (
    <div
      aria-hidden={!visible}
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-20 border-t-2 border-tinta bg-blanco/95 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-300 ease-out sm:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <BotonEmpezar compacto className="w-full" />
    </div>
  )
}
