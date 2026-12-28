import logo from '../assets/inivia-logo.png'
import { secciones } from '../data/secciones'

export function PiePagina() {
  return (
    <footer className="border-t-2 border-tinta/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <img
            src={logo}
            alt="Inivia"
            width={2172}
            height={724}
            className="h-9 w-auto mix-blend-multiply brightness-[1.06] contrast-[1.15]"
          />
          <p className="mt-2 text-tinta-suave">Cercana, curiosa y sin miedo al examen.</p>
        </div>
        <nav aria-label="Pie de página">
          <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-6">
            {secciones.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="font-semibold text-tinta-suave hover:text-tinta">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-sm text-tinta-suave">© {new Date().getFullYear()} Inivia</p>
      </div>
    </footer>
  )
}
