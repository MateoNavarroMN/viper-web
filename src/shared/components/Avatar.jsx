import { Blobatar } from '@blobatar/react'

// Colores pastel solo para los avatares (no son colores de la interfaz): hex fijos porque el SVG no resuelve variables CSS
const COLORES = [
  '#86d9b4', // Verde
  '#93c5fd', // Azul
  '#f5d98b', // Ámbar
  '#fca5a5', // Rojo
  '#c4b5fd', // Violeta
  '#99e0d6', // Turquesa
  '#a5e6f2', // Cian
  '#a5b4fc', // Índigo
  '#fdba74'  // Naranja
]
// Los ojos van en el color de fondo oscuro: se leen sobre los nueve (contraste mayor a 9)
const OJOS = '#161618'

// Un número estable a partir de la semilla, para que el mismo usuario tenga siempre el mismo color
const indiceDe = (semilla) => {
  let h = 0
  for (const c of String(semilla)) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return h % COLORES.length
}

// Avatar generado con Blobatar (blobatar.dev): mismo texto base, mismo dibujo y mismo color.
// `semilla` debe ser un dato estable del usuario (su id).
export default function Avatar({ semilla, tamano = 40, className = '' }) {
  return (
    <span
      className={`inline-flex shrink-0 overflow-hidden rounded-full bg-panel ${className}`}
      style={{ width: tamano, height: tamano }}
      aria-hidden="true"
    >
      <Blobatar
        name={String(semilla)}
        size={tamano}
        palette={{ head: COLORES[indiceDe(semilla)], eye: OJOS }}
      />
    </span>
  )
}