import { BotonEmpezar } from './BotonEmpezar'

/**
 * En móvil, el CTA queda fijo abajo cuando ningún otro CTA está a la vista.
 * Entra deslizándose; con movimiento reducido, solo aparece con un fundido.
 */
export function BarraCtaMovil({ visible }: { visible: boolean }) {
  return (
    <div
      aria-hidden={!visible}
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-20 border-t-2 border-tinta bg-blanco/95 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition-[translate,opacity] duration-300 ease-out motion-reduce:translate-y-0 sm:hidden ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
      }`}
    >
      <BotonEmpezar compacto className="w-full" />
    </div>
  )
}
