import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Alert from '../../../../shared/components/Alert'
import Button from '../../../../shared/components/Button'
import EmptyState from '../../../../shared/components/EmptyState'
import EstadoBadge from '../../../../shared/components/EstadoBadge'
import Spinner from '../../../../shared/components/Spinner'
import { useToast } from '../../../../shared/hooks/useToast'
import PantallaDePago from '../../pagos/components/PantallaDePago'
import { ETIQUETA_DISCIPLINA, fechaLarga, precio } from '../../torneos/torneos'
import CancelarReserva from '../components/CancelarReserva'
import { fechaHoraCorta } from '../reservas'
import { useReserva } from '../useReserva'

const REGEX_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const MIS_RESERVAS = '/portal/reservas?pestana=mis-reservas'

// Por qué una reserva ya no se puede pagar en línea (o null si se puede)
const motivoNoPagable = (reserva, ahora) => {
  if (reserva.estado === 'CONFIRMADA') return 'Esta reserva ya está paga.'
  if (reserva.estado === 'CANCELADA') return 'Esta reserva está cancelada.'
  if (reserva.estado === 'EXPIRADA' || (reserva.estado === 'PENDIENTE' && reserva.expiracionPago && new Date(reserva.expiracionPago).getTime() <= ahora)) {
    return 'El plazo de pago de esta reserva venció y la franja fue liberada.'
  }
  if (reserva.estado !== 'PENDIENTE' || reserva.tipo !== 'OCASIONAL' || !(reserva.precioAplicado > 0)) return 'Esta reserva no se paga en línea.'
  return null
}

// Pantalla «Pagar reserva»: el Jugador elige pagar en línea con Mercado Pago o en recepción, o cancela la reserva si ya no la quiere.
// Se llega desde la solicitud de reserva y desde «Mis reservas».
export default function PagarReserva() {
  const { reservaId } = useParams()
  const navigate = useNavigate()
  const { mostrarToast } = useToast()
  const [ahora] = useState(() => Date.now())
  const [cancelando, setCancelando] = useState(false)
  const valido = REGEX_ID.test(reservaId ?? '')
  const { cargando, error, reserva, noExiste, reintentar } = useReserva(valido ? reservaId : '')
  const volver = () => navigate(MIS_RESERVAS)

  if (!valido || noExiste) {
    return <EmptyState titulo="No encontramos esa reserva" descripcion="Revisá tus reservas para elegir cuál pagar." accion={<Button onClick={volver}>Ir a mis reservas</Button>} />
  }
  if (cargando) return <div className="py-16 flex justify-center"><Spinner texto="Cargando la reserva" /></div>
  if (error) {
    return (
      <Alert variante="error" titulo="No pudimos cargar la reserva">
        {error}{' '}
        <button type="button" onClick={reintentar} className="underline font-semibold cursor-pointer">Reintentar</button>
      </Alert>
    )
  }

  const motivo = motivoNoPagable(reserva, ahora)
  const total = precio(reserva.precioAplicado ?? 0)
  const lineas = [`${ETIQUETA_DISCIPLINA[reserva.cancha.deporte]} · ${reserva.cancha.tipoSuperficie}`]
  if (reserva.estado === 'PENDIENTE' && reserva.expiracionPago && !motivo) lineas.push(`Vence el ${fechaHoraCorta(reserva.expiracionPago)} · Después se libera la franja`)

  return (
    <>
      <PantallaDePago
        concepto="RESERVA"
        origenId={reserva.id}
        nombreOrigen="reserva"
        titulo="Pagar reserva"
        subtitulo={{ pagable: 'Elegí cómo abonar tu reserva pendiente.', noPagable: 'Esta reserva no se puede pagar ahora.' }}
        volverA={MIS_RESERVAS}
        textoVolver="Volver a mis reservas"
        etiquetaOrigen="Reserva a pagar"
        tituloOrigen={`${reserva.cancha.nombre} · ${fechaLarga(reserva.fecha)} · ${reserva.horaInicio} a ${reserva.horaFin}`}
        lineas={lineas}
        insignia={<EstadoBadge tipo="reserva" estado={motivo && reserva.estado === 'PENDIENTE' ? 'EXPIRADA' : reserva.estado} />}
        total={total}
        filas={[
          { titulo: 'Concepto', valor: 'Reserva' },
          { titulo: 'Cancha', valor: reserva.cancha.nombre },
          { titulo: 'Fecha y hora', valor: `${fechaLarga(reserva.fecha)} · ${reserva.horaInicio}` },
        ]}
        motivo={motivo}
        cancelar={motivo || reserva.acciones?.cancelar?.permitido === false ? undefined : { texto: 'Cancelar reserva', ayuda: '¿No vas a pagar? Cancelá la reserva y dejá libre la franja.', onClick: () => setCancelando(true) }}
      />
      {cancelando && (
        <CancelarReserva
          reserva={reserva}
          personal={false}
          onCerrar={() => setCancelando(false)}
          onCancelada={(r) => {
            mostrarToast(r.mensaje)
            volver()
          }}
          onRechazada={(mensaje) => {
            setCancelando(false)
            mostrarToast(mensaje, 'advertencia')
            volver()
          }}
        />
      )}
    </>
  )
}