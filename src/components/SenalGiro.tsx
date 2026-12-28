type Props = { className?: string }

/** Señal de tránsito "giro a la derecha" de la mascota: el motivo de la marca. */
export function SenalGiro({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <rect
        x="8.5"
        y="8.5"
        width="23"
        height="23"
        rx="3.5"
        transform="rotate(45 20 20)"
        fill="var(--color-amarillo)"
        stroke="var(--color-tinta)"
        strokeWidth="2.5"
      />
      <path
        d="M15.5 25v-3.5a4.5 4.5 0 0 1 4.5-4.5h4.5"
        fill="none"
        stroke="var(--color-tinta)"
        strokeWidth="2.75"
        strokeLinecap="round"
      />
      <path d="M23.5 13.5l4.5 3.5-4.5 3.5z" fill="var(--color-tinta)" stroke="var(--color-tinta)" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}
