import { useMediaQuery } from '../hooks/useMediaQuery'
import { paginasVisibles } from '../utils/paginas'

const BASE = 'min-w-7 h-7 px-1.5 inline-flex items-center justify-center rounded-full text-[13px] leading-none tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-viper'
const INACTIVO = 'text-texto hover:bg-viper/10 hover:text-viper cursor-pointer'
const ACTIVO = 'bg-viper text-sobre-viper font-semibold'
const FLECHA = `${BASE} w-7 px-0 text-texto hover:bg-viper/10 hover:text-viper cursor-pointer disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-texto-suave disabled:cursor-not-allowed`

// Paginación con números de página, redonda y simple. Se pone arriba y abajo de la lista con las mismas propiedades:
//   pagina, totalPaginas  → la página actual (desde 1) y el total
//   onCambiar(n)          → se llama con el número de la página elegida
//   posicion              → 'arriba' o 'abajo' (por defecto 'abajo'). Arriba solo van los números; abajo, además, el resumen.
//   total, enPagina       → cuántos resultados hay en total y cuántos se muestran en esta página
//   unidad                → [singular, plural] para el resumen: ['usuario', 'usuarios'] → «Mostrando 10 de 120 usuarios»
//   resumen               → texto propio que reemplaza al armado con total/enPagina/unidad (por ejemplo «1–10 de 25»)
//   etiqueta              → nombre accesible; por defecto «Paginación superior» o «Paginación inferior» según la posición
// Con una sola página no muestra los números (solo el resumen, abajo, si hay).
export default function Paginacion({ pagina, totalPaginas, onCambiar, posicion = 'abajo', total = null, enPagina = null, unidad = ['resultado', 'resultados'], resumen = null, etiqueta, className = '' }) {
  const hayVarias = totalPaginas > 1
  const esPantallaAncha = useMediaQuery('(min-width: 640px)')
  const abajo = posicion === 'abajo'
  const texto = abajo ? (resumen ?? (total !== null ? `Mostrando ${enPagina ?? total} de ${total} ${total === 1 ? unidad[0] : unidad[1]}` : null)) : null
  if (!hayVarias && !texto) return null

  const paginas = hayVarias ? paginasVisibles(pagina, totalPaginas, esPantallaAncha ? 1 : 0) : []

  return (
    <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${className}`}>
      {texto ? <p className="text-sm text-texto-suave tabular-nums" aria-live="polite">{texto}</p> : <span />}
      {hayVarias && (
        <nav aria-label={etiqueta ?? (abajo ? 'Paginación inferior' : 'Paginación superior')} className="flex items-center">
          <button type="button" aria-label="Página anterior" disabled={pagina <= 1} onClick={() => onCambiar(pagina - 1)} className={FLECHA}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          {paginas.map((n, i) => (n === null
            ? <span key={`hueco-${i}`} className="min-w-7 text-center text-[13px] text-texto" aria-hidden="true">…</span>
            : (
              <button
                key={n}
                type="button"
                aria-label={`Página ${n}`}
                aria-current={n === pagina ? 'page' : undefined}
                onClick={() => n !== pagina && onCambiar(n)}
                className={`${BASE} ${n === pagina ? ACTIVO : INACTIVO}`}
              >
                {n}
              </button>
            )))}
          <button type="button" aria-label="Página siguiente" disabled={pagina >= totalPaginas} onClick={() => onCambiar(pagina + 1)} className={FLECHA}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </nav>
      )}
    </div>
  )
}