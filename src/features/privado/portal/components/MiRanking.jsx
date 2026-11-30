import { Link } from 'react-router-dom'
import Badge from '../../../../shared/components/Badge'
import { DISCIPLINAS, rutaRanking } from '../../ranking/ranking'
import { TEXTO_DISCIPLINA, escribirPuntos } from '../portal'
import { usePortal } from '../usePortal'
import BloquePortal from './BloquePortal'

// Una disciplina: sus puntos en grande, su puesto y su categoría técnica. Quien todavía no tiene puntos ve «0 pts», sin posición y su
// categoría inicial. Va en una columna, sin recuadro propio: las dos columnas se separan con una línea.
function ColumnaDisciplina({ fila }) {
  const disciplina = DISCIPLINAS.find((d) => d.api === fila.disciplina)
  return (
    <div className="min-w-0 flex flex-col gap-2 px-4 first:pl-0 last:pr-0">
      <p className="text-xs font-bold uppercase tracking-wide text-texto-suave">{TEXTO_DISCIPLINA[fila.disciplina]}</p>
      {fila.participa ? (
        <>
          <p className="font-outfit text-3xl sm:text-4xl font-bold tabular-nums">
            {escribirPuntos(fila.puntos)} <span className="text-sm font-normal text-texto-suave">pts</span>
          </p>
          {fila.sinPuntos ? (
            <p className="text-sm text-texto-suave">Sin posición todavía</p>
          ) : (
            <p className="text-sm font-semibold text-viper">Puesto {fila.posicion}</p>
          )}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <Badge variante="info">{fila.categoria}</Badge>
            {fila.sinPuntos && <span className="text-xs text-texto-suave">categoría inicial</span>}
          </div>
        </>
      ) : (
        <p className="text-sm text-texto-suave">Todavía no participás en esta disciplina.</p>
      )}
      <Link to={rutaRanking(disciplina)} className="text-sm font-semibold text-viper hover:underline w-fit mt-1">
        Ver ranking
      </Link>
    </div>
  )
}

// Bloque «Mi ranking»: una columna por disciplina (Tenis y Pádel).
export default function MiRanking() {
  const portal = usePortal('/portal/ranking')
  return (
    <BloquePortal titulo="Mi ranking" estado={portal}>
      {portal.datos && (
        <div className="grid grid-cols-2 divide-x divide-gray-800">
          {portal.datos.ranking.map((fila) => (
            <ColumnaDisciplina key={fila.disciplina} fila={fila} />
          ))}
        </div>
      )}
    </BloquePortal>
  )
}