import { Link } from 'react-router-dom'
import { fechaPartido } from '../../torneos/torneos'
import { etapaDelPartido } from '../portal'
import { usePortal } from '../usePortal'
import BloquePortal from './BloquePortal'

// Bloque «Próximos partidos». Con partidos programados es una tarjeta grande y destacada: arriba el más cercano (cuándo, contra quién,
// en qué cancha y de qué torneo) y debajo, más chicos, los que siguen. Sin partidos (o mientras carga o si falla) es un bloque común.
export default function ProximosPartidos() {
  const portal = usePortal('/portal/partidos')
  const partidos = portal.datos?.partidos ?? []

  if (portal.cargando || portal.error || partidos.length === 0) {
    return (
      <BloquePortal
        titulo="Próximos partidos"
        estado={portal}
        vacio={portal.datos && partidos.length === 0 ? { titulo: 'No tenés partidos programados', detalle: 'Cuando se programe uno, lo vas a ver acá.' } : null}
      />
    )
  }

  const [proximo, ...siguientes] = partidos
  return (
    <section aria-label="Próximos partidos" className="bg-viper/10 border border-viper/40 rounded-2xl p-6 md:p-8 min-w-0">
      <p className="text-xs font-bold uppercase tracking-wide text-viper">Tu próximo partido</p>
      <div className="mt-3 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div className="min-w-0">
          <p className="font-outfit text-3xl md:text-4xl font-bold tabular-nums">{fechaPartido(proximo.fecha, proximo.horaInicio)}</p>
          <p className="mt-2 break-words">
            <span className="text-texto-suave">vs. </span>
            {proximo.rival ?? <span className="text-texto-suave">Rival por definir</span>}
          </p>
          <p className="text-sm text-texto-suave mt-1 break-words">{proximo.torneo.nombre} · {etapaDelPartido(proximo)}</p>
        </div>
        <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
          <p className="font-outfit text-xl font-bold text-viper">{proximo.cancha}</p>
          <Link to="/portal/torneos" className="text-sm font-semibold text-viper hover:underline">Ver mis torneos</Link>
        </div>
      </div>

      {siguientes.length > 0 && (
        <div className="mt-6 pt-4 border-t border-viper/20">
          <h3 className="text-xs font-bold uppercase tracking-wide text-texto-suave">Después</h3>
          <ul className="flex flex-col divide-y divide-viper/20">
            {siguientes.map((p) => (
              <li key={p.id} className="py-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="text-sm font-semibold tabular-nums">{fechaPartido(p.fecha, p.horaInicio)}</p>
                <p className="text-sm text-texto-suave break-words min-w-0">
                  vs. {p.rival ?? 'Rival por definir'} · {p.cancha} · {p.torneo.nombre} · {etapaDelPartido(p)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}