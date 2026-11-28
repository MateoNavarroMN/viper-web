import { useRef, useState } from 'react'
import { post } from '../../../../shared/api/client'
import ConfirmDialog from '../../../../shared/components/ConfirmDialog'

// Confirmación para que el Jugador cancele su inscripción mientras no pagó. Libera el cupo (y el de su compañero, en Pádel).
//   inscripcion: { id, torneo: { nombre } }
//   onCancelada(respuesta): se canceló.     onRechazada(mensaje): la API dijo que ya no se puede (se pagó, se venció, el torneo avanzó).
//   onCerrar(): «Volver», sin tocar nada.
export default function CancelarInscripcion({ inscripcion, onCancelada, onRechazada, onCerrar }) {
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState('')
  const yaEnviado = useRef(false) // frena el doble clic antes de que el botón alcance a deshabilitarse

  const cancelar = async () => {
    if (yaEnviado.current) return
    yaEnviado.current = true
    setEnviando(true)
    setError('')
    try {
      onCancelada(await post(`/mis-inscripciones/${inscripcion.id}/cancelar`))
    } catch (e) {
      yaEnviado.current = false
      setEnviando(false)
      if (e.status === 409 || e.status === 404) onRechazada(e.mensaje)
      else setError(e.mensaje ?? 'No se pudo cancelar la inscripción')
    }
  }

  return (
    <ConfirmDialog
      abierto
      posicion="abajo-movil"
      tipo="peligro"
      titulo="¿Cancelar la inscripción?"
      mensaje={
        <>
          Vas a dejar libre tu lugar en <span className="font-semibold text-texto">{inscripcion.torneo.nombre}</span>. Como todavía no pagaste, no hay nada que reembolsar. Si
          cambiás de idea, tenés que volver a inscribirte y el cupo puede estar ocupado.
          {error && <span role="alert" className="block text-error text-sm mt-4">{error}</span>}
        </>
      }
      textoConfirmar="Cancelar inscripción"
      textoCancelar="Volver"
      cargando={enviando}
      onConfirmar={cancelar}
      onCancelar={enviando ? () => {} : onCerrar}
    />
  )
}