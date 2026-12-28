type Props = { pantalla: string; className?: string }

/** Marco de teléfono vacío. Reemplazar el interior por capturas reales de la app. */
export function Telefono({ pantalla, className = '' }: Props) {
  return (
    <div
      role="img"
      aria-label={`Pantalla de la app: ${pantalla} (imagen pendiente)`}
      className={`relative aspect-[9/19] w-full rounded-[2.5rem] border-[10px] border-tinta bg-tinta ${className}`}
    >
      <div className="absolute top-2 left-1/2 h-5 w-20 -translate-x-1/2 rounded-full bg-tinta" />
      <div className="size-full rounded-[1.85rem] bg-cielo" />
    </div>
  )
}
