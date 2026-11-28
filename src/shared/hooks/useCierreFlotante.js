import { useEffect } from 'react'

// Para paneles que flotan sobre la pantalla (menú del usuario, notificaciones): mientras está abierto, tocar afuera o apretar
// Escape lo cierra. `contenedor` es la ref del elemento que incluye al botón y al panel; `alCerrarConTecla` recibe el cierre por Escape
// (por ejemplo, para devolver el foco al botón).
export function useCierreFlotante(abierto, contenedor, cerrar, alCerrarConTecla) {
  useEffect(() => {
    if (!abierto) return undefined
    const alTocarAfuera = (evento) => {
      if (!contenedor.current?.contains(evento.target)) cerrar()
    }
    const alTeclear = (evento) => {
      if (evento.key !== 'Escape') return
      cerrar()
      alCerrarConTecla?.()
    }
    document.addEventListener('mousedown', alTocarAfuera)
    document.addEventListener('keydown', alTeclear)
    return () => {
      document.removeEventListener('mousedown', alTocarAfuera)
      document.removeEventListener('keydown', alTeclear)
    }
  }, [abierto, contenedor, cerrar, alCerrarConTecla])
}