type Props = { className?: string }

/** Íconos de estado de respuesta: trazo redondeado de 3, coherente con la señal de giro. */
export function IconoCorrecto({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5.5 12.5l4 4 9-9" />
    </svg>
  )
}

export function IconoIncorrecto({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M7 7l10 10M17 7L7 17" />
    </svg>
  )
}
