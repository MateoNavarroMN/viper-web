// Esqueleto de carga: reemplaza al círculo giratorio cuando una pantalla o una lista espera datos. Mantiene el lugar donde va a
// aparecer el contenido, así la pantalla no «salta» al llegar. El círculo (Spinner) queda solo dentro de los botones.
//   texto     → lo que anuncia el lector de pantalla («Cargando usuarios»)
//   variante  → 'lista' (filas, por defecto) | 'tarjetas' (grilla de tarjetas) | 'detalle' (título y bloques)
//   filas     → cantidad de filas o tarjetas; className → para ajustar el espacio de afuera
const PULSO = 'animate-pulse rounded-lg bg-texto-suave/15'

// Una barra gris que late; se puede usar suelta para esqueletos propios (ancho y alto por className).
export function Esqueleto({ className = '' }) {
  return <span aria-hidden="true" className={`block ${PULSO} ${className}`} />
}

function Fila() {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-gray-800 bg-panel px-4 py-4">
      <Esqueleto className="h-10 w-10 shrink-0 rounded-full" />
      <div className="flex flex-1 flex-col gap-2">
        <Esqueleto className="h-3.5 w-2/5" />
        <Esqueleto className="h-3 w-3/5" />
      </div>
      <Esqueleto className="hidden h-6 w-20 sm:block" />
    </div>
  )
}

function Tarjeta() {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-gray-800 bg-panel p-4">
      <Esqueleto className="h-28 w-full" />
      <Esqueleto className="h-3.5 w-3/5" />
      <Esqueleto className="h-3 w-2/5" />
    </div>
  )
}

export default function Cargando({ texto = 'Cargando', variante = 'lista', filas, className = '' }) {
  return (
    <div role="status" aria-busy="true" className={`py-4 ${className}`}>
      <span className="sr-only">{texto}</span>
      {variante === 'tarjetas' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: filas ?? 6 }, (_, i) => <Tarjeta key={i} />)}
        </div>
      )}
      {variante === 'detalle' && (
        <div className="flex flex-col gap-5">
          <Esqueleto className="h-7 w-1/2" />
          <Esqueleto className="h-4 w-1/3" />
          <Esqueleto className="h-32 w-full" />
          <Esqueleto className="h-32 w-full" />
        </div>
      )}
      {variante === 'lista' && (
        <div className="flex flex-col gap-3">
          {Array.from({ length: filas ?? 5 }, (_, i) => <Fila key={i} />)}
        </div>
      )}
    </div>
  )
}