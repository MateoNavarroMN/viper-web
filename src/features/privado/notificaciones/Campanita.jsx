import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { get } from '../../../shared/api/client'
import Alert from '../../../shared/components/Alert'
import Cargando from '../../../shared/components/Cargando'
import EmptyState from '../../../shared/components/EmptyState'
import Paginacion from '../../../shared/components/Paginacion'
import { useCierreFlotante } from '../../../shared/hooks/useCierreFlotante'
import { haceCuanto } from '../portal/portal'
import { marcarLeida, marcarTodasLeidas, useNotificaciones } from './useNotificaciones'

const POR_PAGINA = 6

// Campanita del header: muestra cuántas notificaciones sin leer hay y, al tocarla, abre un panel con las últimas (de a 6 por página).
// Tocar una la marca como leída y, si tiene pantalla asociada, va a ella. «Marcar todas como leídas» vacía el contador.
export default function Campanita() {
  const { noLeidas, refrescar, restar, ponerEnCero } = useNotificaciones()
  const navigate = useNavigate()
  const [abierto, setAbierto] = useState(false)
  const [pagina, setPagina] = useState(1)
  const [respuesta, setRespuesta] = useState(null) // { pagina, datos, error }
  const contenedor = useRef(null)
  const boton = useRef(null)
  const cargando = abierto && respuesta?.pagina !== pagina
  const datos = respuesta?.datos

  const cargar = (n) =>
    get(`/notificaciones?pagina=${n}&limite=${POR_PAGINA}`)
      .then((d) => setRespuesta({ pagina: n, datos: d }))
      .catch((e) => setRespuesta({ pagina: n, error: e.mensaje }))

  const alternar = () => {
    if (abierto) return setAbierto(false)
    setPagina(1)
    setRespuesta(null)
    setAbierto(true)
    cargar(1)
    refrescar()
  }
  const irA = (n) => {
    setPagina(n)
    cargar(n)
  }
  useCierreFlotante(abierto, contenedor, () => setAbierto(false), () => boton.current?.focus())

  const tocar = (n) => {
    if (!n.leida) {
      marcarLeida(n.id)
      restar()
      setRespuesta((r) => r && r.datos && { ...r, datos: { ...r.datos, notificaciones: r.datos.notificaciones.map((x) => (x.id === n.id ? { ...x, leida: true } : x)) } })
    }
    if (n.ruta) {
      setAbierto(false)
      navigate(n.ruta)
    }
  }
  const leerTodas = async () => {
    await marcarTodasLeidas()
    ponerEnCero()
    setRespuesta((r) => r && r.datos && { ...r, datos: { ...r.datos, notificaciones: r.datos.notificaciones.map((x) => ({ ...x, leida: true })) } })
  }

  return (
    <div ref={contenedor} className="sm:relative">
      <button
        ref={boton}
        type="button"
        onClick={alternar}
        aria-label={noLeidas > 0 ? `Notificaciones, ${noLeidas} sin leer` : 'Notificaciones'}
        aria-expanded={abierto}
        aria-haspopup="dialog"
        className="relative p-2 rounded-lg text-texto-suave hover:text-viper transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-viper"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
        {noLeidas > 0 && (
          <span aria-hidden="true" className="absolute top-0.5 right-0.5 min-w-4 h-4 px-1 rounded-full bg-viper text-sobre-viper text-[10px] font-bold leading-4 text-center tabular-nums">
            {noLeidas > 9 ? '9+' : noLeidas}
          </span>
        )}
      </button>

      {abierto && (
        <div role="dialog" aria-label="Notificaciones" className="absolute inset-x-3 top-full mt-2 sm:inset-x-auto sm:right-0 sm:w-96 z-50 bg-panel border border-gray-800 rounded-2xl shadow-xl overflow-hidden">
          <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-gray-800">
            <h2 className="text-sm font-bold">Notificaciones</h2>
            <button type="button" onClick={leerTodas} disabled={noLeidas === 0} className="text-xs font-semibold text-viper hover:underline cursor-pointer disabled:text-texto-suave disabled:no-underline disabled:cursor-default">
              Marcar todas como leídas
            </button>
          </div>
          <div className="max-h-[60vh] overflow-y-auto">
            {cargando && !datos ? (
              <Cargando texto="Cargando las notificaciones" filas={3} className="px-3" />
            ) : respuesta?.error ? (
              <div className="p-4"><Alert variante="error" titulo="No pudimos cargar las notificaciones">{respuesta.error}</Alert></div>
            ) : datos && datos.total === 0 ? (
              <EmptyState titulo="No tenés notificaciones" descripcion="Cuando haya novedades sobre tus pagos, torneos o el club, las vas a ver acá." />
            ) : (
              <ul className={`divide-y divide-gray-800 transition-opacity ${cargando ? 'opacity-60' : ''}`}>
                {datos?.notificaciones.map((n) => (
                  <li key={n.id}>
                    <button type="button" onClick={() => tocar(n)} className="w-full flex items-start gap-3 px-4 py-3 text-left hover:bg-fondo transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-viper">
                      <span aria-hidden="true" className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.leida ? 'bg-transparent' : 'bg-viper'}`} />
                      <span className="min-w-0 flex-1">
                        <span className={`block text-sm ${n.leida ? 'text-texto' : 'font-bold text-texto'}`}>{n.titulo}</span>
                        {n.mensaje && <span className="block text-xs text-texto-suave">{n.mensaje}</span>}
                        <span className="block text-xs text-texto-suave mt-1">{haceCuanto(n.creadaEn)}{n.leida ? '' : ' · sin leer'}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {datos && datos.totalPaginas > 1 && (
            <div className="px-3 py-2 border-t border-gray-800 flex justify-center">
              <Paginacion pagina={pagina} totalPaginas={datos.totalPaginas} onCambiar={irA} posicion="arriba" etiqueta="Páginas de notificaciones" />
            </div>
          )}
        </div>
      )}
    </div>
  )
}