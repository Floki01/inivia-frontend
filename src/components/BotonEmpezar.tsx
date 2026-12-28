import { URL_APP } from '../data/app'
import { SenalGiro } from './SenalGiro'

type Props = { className?: string; compacto?: boolean }

/** CTA principal. Verde avanzar según la guía de marca; texto en tinta por contraste. */
export function BotonEmpezar({ className = '', compacto = false }: Props) {
  return (
    <a
      href={URL_APP}
      data-impeccable-ignore="hard-offset-shadow"
      className={`group inline-flex items-center justify-center gap-3 rounded-boton bg-verde font-bold text-tinta shadow-[0_4px_0_var(--color-tinta)] transition-[transform,box-shadow,background-color] duration-150 hover:bg-verde-hover active:translate-y-1 active:shadow-[0_0_0_var(--color-tinta)] motion-reduce:active:translate-y-0 ${
        compacto ? 'px-5 py-3 text-base' : 'px-7 py-4 text-lg sm:text-xl'
      } ${className}`}
    >
      <SenalGiro
        className={`shrink-0 transition-transform duration-200 group-hover:rotate-12 motion-reduce:group-hover:rotate-0 ${compacto ? 'size-7' : 'size-9'}`}
      />
      Empezar a practicar
    </a>
  )
}
