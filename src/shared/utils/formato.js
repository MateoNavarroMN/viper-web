// Formatos de números en es-AR, uno solo para toda la app (antes cada pantalla armaba el suyo).
const ENTERO = new Intl.NumberFormat('es-AR')
const DOS_DECIMALES = new Intl.NumberFormat('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export const numero = (valor) => ENTERO.format(valor) // 1250 → «1.250»
export const conDosDecimales = (valor) => DOS_DECIMALES.format(valor) // 8000 → «8.000,00»