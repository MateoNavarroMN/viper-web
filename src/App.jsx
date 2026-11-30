import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import PublicLayout from './features/public/components/PublicLayout'
import Landing from './features/public/views/Landing'

import Login from './features/privado/auth/views/Login'
import RequireAuth from './features/privado/auth/components/RequireAuth'
import RequireRol from './features/privado/auth/components/RequireRol'

import AppLayout from './features/privado/layout/AppLayout'
import { PANTALLAS } from './features/privado/layout/navegacion'
import Cargando from './shared/components/Cargando'

// Cada pantalla se baja recién cuando se entra a ella: quien abre la landing no descarga el panel privado.
const ReservasInfo = lazy(() => import('./features/public/views/ReservasInfo'))
const TorneosInfo = lazy(() => import('./features/public/views/TorneosInfo'))
const RankingInfo = lazy(() => import('./features/public/views/RankingInfo'))
const TiendaInfo = lazy(() => import('./features/public/views/TiendaInfo'))
const Registro = lazy(() => import('./features/privado/auth/views/Registro'))
const MiPerfil = lazy(() => import('./features/privado/perfil/views/MiPerfil'))
const EditarPerfil = lazy(() => import('./features/privado/perfil/views/EditarPerfil'))
const CanchasYTarifas = lazy(() => import('./features/privado/canchas/views/CanchasYTarifas'))
const EditarCancha = lazy(() => import('./features/privado/canchas/views/EditarCancha'))
const NuevaCancha = lazy(() => import('./features/privado/canchas/views/NuevaCancha'))
const Dashboard = lazy(() => import('./features/privado/dashboard/views/Dashboard'))
const ExportarReporte = lazy(() => import('./features/privado/reportes/views/ExportarReporte'))
const ListadoUsuarios = lazy(() => import('./features/privado/usuarios/views/ListadoUsuarios'))
const NuevoPersonal = lazy(() => import('./features/privado/usuarios/views/NuevoPersonal'))
const DetalleUsuario = lazy(() => import('./features/privado/usuarios/views/DetalleUsuario'))
const GestionTorneos = lazy(() => import('./features/privado/torneos/views/GestionTorneos'))
const TorneosJugador = lazy(() => import('./features/privado/torneos/views/TorneosJugador'))
const Reservas = lazy(() => import('./features/privado/reservas/views/Reservas'))
const NuevaReserva = lazy(() => import('./features/privado/reservas/views/NuevaReserva'))
const PagarReserva = lazy(() => import('./features/privado/reservas/views/PagarReserva'))
const PagarInscripcion = lazy(() => import('./features/privado/torneos/views/PagarInscripcion'))
const PagarCuota = lazy(() => import('./features/privado/perfil/views/PagarCuota'))
const ResultadoPago = lazy(() => import('./features/privado/pagos/views/ResultadoPago'))
const ReservasClub = lazy(() => import('./features/privado/reservas/views/ReservasClub'))
const NuevoTurnoDirecto = lazy(() => import('./features/privado/reservas/views/NuevoTurnoDirecto'))
const AlquileresFijos = lazy(() => import('./features/privado/reservas/views/AlquileresFijos'))
const NuevoAlquilerFijo = lazy(() => import('./features/privado/reservas/views/NuevoAlquilerFijo'))
const DetalleAlquilerFijo = lazy(() => import('./features/privado/reservas/views/DetalleAlquilerFijo'))
const Calendario = lazy(() => import('./features/privado/calendario/views/Calendario'))
const Inscripciones = lazy(() => import('./features/privado/torneos/views/Inscripciones'))
const InscriptosTorneo = lazy(() => import('./features/privado/torneos/views/InscriptosTorneo'))
const FormularioTorneo = lazy(() => import('./features/privado/torneos/views/FormularioTorneo'))
const FichaTorneo = lazy(() => import('./features/privado/torneos/views/FichaTorneo'))
const CabezasDeSerie = lazy(() => import('./features/privado/torneos/views/CabezasDeSerie'))
const GenerarCuadro = lazy(() => import('./features/privado/torneos/views/GenerarCuadro'))
const ArchivarTorneo = lazy(() => import('./features/privado/torneos/views/ArchivarTorneo'))
const GenerarFaseEliminatoria = lazy(() => import('./features/privado/torneos/views/GenerarFaseEliminatoria'))
const ProgramarPartido = lazy(() => import('./features/privado/torneos/views/ProgramarPartido'))
const CargarResultado = lazy(() => import('./features/privado/torneos/views/CargarResultado'))
const RegistrarWO = lazy(() => import('./features/privado/torneos/views/RegistrarWO'))
const FichaTorneoJugador = lazy(() => import('./features/privado/torneos/views/FichaTorneoJugador'))
const InscripcionTorneo = lazy(() => import('./features/privado/torneos/views/InscripcionTorneo'))
const RankingJugador = lazy(() => import('./features/privado/ranking/views/RankingJugador'))
const DetalleJugadorRanking = lazy(() => import('./features/privado/ranking/views/DetalleJugadorRanking'))
const ReglasPuntuacion = lazy(() => import('./features/privado/ranking/views/ReglasPuntuacion'))
const ModificarRegla = lazy(() => import('./features/privado/ranking/views/ModificarRegla'))
const Comunicados = lazy(() => import('./features/privado/comunicados/views/Comunicados'))
const DetalleComunicado = lazy(() => import('./features/privado/comunicados/views/DetalleComunicado'))
const EditarComunicado = lazy(() => import('./features/privado/comunicados/views/EditarComunicado'))
const NuevoComunicado = lazy(() => import('./features/privado/comunicados/views/NuevoComunicado'))
const Socios = lazy(() => import('./features/privado/socios/views/Socios'))
const RegistrarSocio = lazy(() => import('./features/privado/socios/views/RegistrarSocio'))
const DetalleSocio = lazy(() => import('./features/privado/socios/views/DetalleSocio'))
const Tienda = lazy(() => import('./features/privado/tienda/views/Tienda'))
const Caja = lazy(() => import('./features/privado/caja/views/Caja'))
const NuevoProducto = lazy(() => import('./features/privado/tienda/views/NuevoProducto'))
const EditarProducto = lazy(() => import('./features/privado/tienda/views/EditarProducto'))
const DetalleProducto = lazy(() => import('./features/privado/tiendaJugador/views/DetalleProducto'))
const Inicio = lazy(() => import('./features/privado/portal/views/Inicio'))
const Novedades = lazy(() => import('./features/privado/portal/views/Novedades'))
const TiendaJugador = lazy(() => import('./features/privado/tiendaJugador/views/TiendaJugador'))

function App() {
  return (
    <Suspense fallback={<Cargando />}>
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Landing />} />
        <Route path="reservas" element={<ReservasInfo />} />
        <Route path="torneos" element={<TorneosInfo />} />
        <Route path="ranking" element={<RankingInfo />} />
        <Route path="tienda" element={<TiendaInfo />} />
      </Route>

      {/* Acceso */}
      <Route path="login" element={<Login />} />
      <Route path="registro" element={<Registro />} />

      {/* Rutas privadas: sin sesión llevan a /login; cada grupo exige sus roles (Anexo C) */}
      <Route element={<RequireAuth />}>
        <Route element={<AppLayout />}>
          <Route path="perfil" element={<MiPerfil />} />
          <Route path="perfil/editar" element={<EditarPerfil />} />
          <Route path="perfil/cuotas/:cuotaId/pagar" element={<PagarCuota />} />
          {/* A esta pantalla vuelve Mercado Pago: la ve cualquier rol con sesión */}
          <Route path="portal/pago/resultado" element={<ResultadoPago />} />
          <Route element={<RequireRol roles={PANTALLAS.inicio.roles} />}>
            <Route path="portal/inicio" element={<Inicio />} />
            <Route path="portal/novedades" element={<Novedades />} />
          </Route>
          <Route element={<RequireRol roles={PANTALLAS.torneos.roles} />}>
            <Route path="portal/torneos" element={<TorneosJugador />} />
            <Route path="portal/torneos/:id" element={<FichaTorneoJugador />} />
            <Route path="portal/torneos/:id/inscripcion" element={<InscripcionTorneo />} />
            <Route path="portal/inscripciones/:inscripcionId/pagar" element={<PagarInscripcion />} />
          </Route>
          <Route element={<RequireRol roles={PANTALLAS.ranking.roles} />}>
            <Route path="portal/ranking" element={<RankingJugador />} />
            <Route path="portal/ranking/:disciplina/:jugadorId" element={<DetalleJugadorRanking />} />
          </Route>
          <Route element={<RequireRol roles={PANTALLAS.reservas.roles} />}>
            <Route path="portal/reservas" element={<Reservas />} />
            <Route path="portal/reservas/nueva" element={<NuevaReserva />} />
            <Route path="portal/reservas/:reservaId/pagar" element={<PagarReserva />} />
          </Route>
          <Route element={<RequireRol roles={PANTALLAS.tiendaJugador.roles} />}>
            <Route path="portal/tienda" element={<TiendaJugador />} />
            <Route path="portal/tienda/:id" element={<DetalleProducto />} />
          </Route>
          <Route element={<RequireRol roles={PANTALLAS.reservasClub.roles} />}>
            <Route path="gestion/reservas" element={<ReservasClub />} />
            <Route path="gestion/reservas/nueva" element={<NuevoTurnoDirecto />} />
            <Route path="gestion/alquileres-fijos" element={<AlquileresFijos />} />
            <Route path="gestion/alquileres-fijos/nuevo" element={<NuevoAlquilerFijo />} />
            <Route path="gestion/alquileres-fijos/:id" element={<DetalleAlquilerFijo />} />
          </Route>
          <Route element={<RequireRol roles={PANTALLAS.inscripciones.roles} />}>
            <Route path="gestion/inscripciones" element={<Inscripciones />} />
            <Route path="gestion/inscripciones/:id" element={<InscriptosTorneo />} />
          </Route>
          <Route element={<RequireRol roles={PANTALLAS.calendario.roles} />}>
            <Route path="gestion/calendario" element={<Calendario />} />
          </Route>
          <Route element={<RequireRol roles={PANTALLAS.socios.roles} />}>
            <Route path="gestion/socios" element={<Socios />} />
            <Route path="gestion/socios/nuevo" element={<RegistrarSocio />} />
            <Route path="gestion/socios/:id" element={<DetalleSocio />} />
          </Route>
          <Route element={<RequireRol roles={PANTALLAS.tienda.roles} />}>
            <Route path="gestion/tienda" element={<Tienda />} />
          </Route>
          {/* Alta y edición de productos: solo el Administrador (el Recepcionista usa el punto de venta) */}
          <Route element={<RequireRol roles={['ADMINISTRADOR']} />}>
            <Route path="gestion/tienda/productos/nuevo" element={<NuevoProducto />} />
            <Route path="gestion/tienda/productos/:id/editar" element={<EditarProducto />} />
          </Route>
          <Route element={<RequireRol roles={PANTALLAS.caja.roles} />}>
            <Route path="gestion/caja" element={<Caja />} />
          </Route>
          <Route element={<RequireRol roles={PANTALLAS.reglasPuntuacion.roles} />}>
            <Route path="gestion/reglas-puntuacion" element={<ReglasPuntuacion />} />
            <Route path="gestion/reglas-puntuacion/:disciplina/:instancia/modificar" element={<ModificarRegla />} />
          </Route>
          <Route element={<RequireRol roles={PANTALLAS.gestionTorneos.roles} />}>
            <Route path="gestion/torneos" element={<GestionTorneos />} />
            <Route path="gestion/torneos/nuevo" element={<FormularioTorneo />} />
            <Route path="gestion/torneos/:id/editar" element={<FormularioTorneo />} />
            <Route path="gestion/torneos/:id" element={<FichaTorneo />} />
            <Route path="gestion/torneos/:id/cabezas-de-serie" element={<CabezasDeSerie />} />
            <Route path="gestion/torneos/:id/generar-cuadro" element={<GenerarCuadro />} />
            <Route path="gestion/torneos/:id/fase-eliminatoria" element={<GenerarFaseEliminatoria />} />
            <Route path="gestion/torneos/:id/partidos/:partidoId/programar" element={<ProgramarPartido />} />
            <Route path="gestion/torneos/:id/partidos/:partidoId/resultado" element={<CargarResultado key="resultado" />} />
            <Route path="gestion/torneos/:id/partidos/:partidoId/corregir-resultado" element={<CargarResultado key="corregir" corrigiendo />} />
            <Route path="gestion/torneos/:id/partidos/:partidoId/wo" element={<RegistrarWO />} />
          </Route>
          <Route element={<RequireRol roles={['ADMINISTRADOR']} />}>
            <Route path="gestion/torneos/:id/archivar" element={<ArchivarTorneo />} />
          </Route>
          <Route element={<RequireRol roles={PANTALLAS.dashboard.roles} />}>
            <Route path="admin/dashboard" element={<Dashboard />} />
          </Route>
          <Route element={<RequireRol roles={PANTALLAS.reportes.roles} />}>
            <Route path="admin/reportes" element={<ExportarReporte />} />
          </Route>
          <Route element={<RequireRol roles={PANTALLAS.usuarios.roles} />}>
            <Route path="admin/usuarios" element={<ListadoUsuarios />} />
            <Route path="admin/usuarios/nuevo" element={<NuevoPersonal />} />
            <Route path="admin/usuarios/:id" element={<DetalleUsuario />} />
          </Route>
          <Route element={<RequireRol roles={PANTALLAS.comunicados.roles} />}>
            <Route path="gestion/comunicados" element={<Comunicados />} />
            <Route path="gestion/comunicados/nuevo" element={<NuevoComunicado />} />
            <Route path="gestion/comunicados/:id" element={<DetalleComunicado />} />
            <Route path="gestion/comunicados/:id/editar" element={<EditarComunicado />} />
          </Route>
          <Route element={<RequireRol roles={PANTALLAS.canchas.roles} />}>
            <Route path="admin/canchas" element={<CanchasYTarifas />} />
            <Route path="admin/canchas/nueva" element={<NuevaCancha />} />
            <Route path="admin/canchas/:id/editar" element={<EditarCancha />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </Suspense>
  )
}

export default App