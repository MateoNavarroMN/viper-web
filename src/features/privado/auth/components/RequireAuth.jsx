import { Navigate, Outlet, useLocation } from 'react-router-dom'
import Cargando from '../../../../shared/components/Cargando'
import { useAuth } from '../useAuth'

// Envuelve las rutas privadas. Sin sesión lleva a /login.
export default function RequireAuth() {
  const { autenticado, cargando } = useAuth()
  const location = useLocation()

  // Mientras /auth/me no contestó no sabemos si hay sesión: se espera en vez de mandar a /login
  if (cargando) {
    return (
      <div className="min-h-screen bg-fondo px-4 py-10">
        <Cargando texto="Cargando la sesión" variante="detalle" className="mx-auto max-w-3xl" />
      </div>
    )
  }
  if (!autenticado) return <Navigate to="/login" replace state={{ from: location }} />
  return <Outlet />
}