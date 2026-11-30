import { useCallback, useEffect, useState } from 'react'
import { get, post } from '../../../shared/api/client'

const CADA_MS = 60000

// Cuántas notificaciones sin leer tiene la persona. Se consulta al entrar, cada minuto y al volver a la pestaña; no hace falta recargar.
// Devuelve { noLeidas, refrescar, restar(n), ponerEnCero }: las dos últimas actualizan el número al instante al leer, sin esperar a la API.
export function useNotificaciones() {
  const [noLeidas, setNoLeidas] = useState(0)

  const refrescar = useCallback(async () => {
    try {
      const { noLeidas: n } = await get('/notificaciones/resumen')
      setNoLeidas(n)
    } catch {
      // sin conexión o sesión vencida: se queda el número anterior (la sesión vencida la maneja el cliente de la API)
    }
  }, [])

  useEffect(() => {
    // La primera consulta va aparte para no actualizar el estado de forma síncrona dentro del efecto
    const primera = setTimeout(refrescar, 0)
    // Con la pestaña oculta no se consulta (al volver se refresca solo)
    const cada = setInterval(() => document.visibilityState === 'visible' && refrescar(), CADA_MS)
    const alVolver = () => document.visibilityState === 'visible' && refrescar()
    document.addEventListener('visibilitychange', alVolver)
    return () => {
      clearTimeout(primera)
      clearInterval(cada)
      document.removeEventListener('visibilitychange', alVolver)
    }
  }, [refrescar])

  const restar = useCallback((n = 1) => setNoLeidas((actual) => Math.max(0, actual - n)), [])
  const ponerEnCero = useCallback(() => setNoLeidas(0), [])
  return { noLeidas, refrescar, restar, ponerEnCero }
}

// Marcar como leídas: devuelven una promesa y no lanzan (si falla, el número se corrige solo en la próxima consulta).
export const marcarLeida = (id) => post(`/notificaciones/${id}/leer`).catch(() => {})
export const marcarTodasLeidas = () => post('/notificaciones/leer-todas').catch(() => {})