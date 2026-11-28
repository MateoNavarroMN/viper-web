import { useMemo, useState } from 'react'

// Paginación en el navegador para listas que ya llegaron completas de la API. Devuelve la página actual, la cantidad de páginas y los
// elementos que se muestran; si la lista se acorta y la página elegida ya no existe, muestra la última.
//   const { pagina, totalPaginas, visibles, cambiarPagina } = usePaginaLocal(lista, 10)
export function usePaginaLocal(lista, tamanio = 10) {
  const [elegida, setElegida] = useState(1)
  const totalPaginas = Math.max(1, Math.ceil(lista.length / tamanio))
  const pagina = Math.min(elegida, totalPaginas)
  const visibles = useMemo(() => lista.slice((pagina - 1) * tamanio, pagina * tamanio), [lista, pagina, tamanio])
  return { pagina, totalPaginas, visibles, cambiarPagina: setElegida }
}