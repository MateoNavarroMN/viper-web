import { fechaYHora } from '../caja/caja'

// «hace 5 min», «hace 3 h», «ayer»; con más de una semana, la fecha y la hora.
export const haceCuanto = (iso, ahora = Date.now()) => {
  const minutos = Math.max(0, Math.floor((ahora - new Date(iso).getTime()) / 60000))
  if (minutos < 1) return 'ahora'
  if (minutos < 60) return `hace ${minutos} min`
  const horas = Math.floor(minutos / 60)
  if (horas < 24) return `hace ${horas} h`
  const dias = Math.floor(horas / 24)
  if (dias === 1) return 'ayer'
  if (dias < 7) return `hace ${dias} días`
  return fechaYHora(iso)
}