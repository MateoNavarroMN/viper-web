// Lupa de los campos de búsqueda y de los avisos «sin resultados». Dentro de un campo se posiciona con `className`
// (por defecto, a la izquierda del texto) y no recibe clics.
export default function IconoBuscar({ tamano = 18, className = '' }) {
  return (
    <svg className={className} width={tamano} height={tamano} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}

// Clases de la lupa dentro de un campo de texto
export const LUPA_EN_CAMPO = 'absolute left-4 top-1/2 -translate-y-1/2 text-texto-suave pointer-events-none'