import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import Icono from './Icono'
import { MENU_POR_ROL, PANTALLAS } from './navegacion'

const CLAVE_GRUPOS = 'viper_grupos_plegados'

// Los grupos que la persona plegó (se recuerdan en este navegador). Sin almacenamiento, todos quedan abiertos.
const leerPlegados = () => {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_GRUPOS))
    return Array.isArray(guardado) ? guardado : []
  } catch {
    return []
  }
}
const guardarPlegados = (titulos) => {
  try {
    localStorage.setItem(CLAVE_GRUPOS, JSON.stringify(titulos))
  } catch {
    // sin almacenamiento, vale solo para esta visita
  }
}

const CLASE_ITEM = (isActive) =>
  `relative flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors focus-visible:outline-2 focus-visible:outline-viper ${
    isActive ? 'bg-viper/10 text-viper before:absolute before:-left-3 before:top-2 before:bottom-2 before:w-[3px] before:rounded-r before:bg-viper' : 'text-texto-suave hover:text-texto hover:bg-fondo'
  }`

function Item({ pantalla, onNavegar }) {
  return (
    <NavLink to={pantalla.ruta} onClick={onNavegar} className={({ isActive }) => CLASE_ITEM(isActive)}>
      <Icono trazo={pantalla.icono} />
      {pantalla.texto}
    </NavLink>
  )
}

// Un grupo con título: el encabezado pliega y despliega sus secciones, que cuelgan de una línea vertical.
function Grupo({ titulo, pantallas, plegado, onAlternar, onNavegar }) {
  const id = `grupo-${titulo.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        aria-expanded={!plegado}
        aria-controls={id}
        onClick={() => onAlternar(titulo)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-texto hover:bg-fondo transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-viper"
      >
        <svg className={`shrink-0 text-viper transition-transform ${plegado ? '-rotate-90' : ''}`} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
        {titulo}
      </button>
      {!plegado && (
        <div id={id} className="ml-6 pl-3 border-l border-gray-800 flex flex-col gap-1">
          {pantallas.map((pantalla) => <Item key={pantalla.ruta} pantalla={pantalla} onNavegar={onNavegar} />)}
        </div>
      )}
    </div>
  )
}

// Menú lateral del rol actual, agrupado por categorías plegables. `onNavegar` cierra el menú en el celular.
// Si se llega a una sección de un grupo plegado (con un enlace, por ejemplo), el grupo se abre solo.
export default function Navegacion({ onNavegar }) {
  const { rol } = useAuth()
  const { pathname } = useLocation()
  const grupos = (MENU_POR_ROL[rol] ?? []).map(({ titulo, pantallas }) => ({ titulo, pantallas: pantallas.map((clave) => PANTALLAS[clave]) }))
  const [plegados, setPlegados] = useState(leerPlegados)

  // Al llegar a una pantalla de un grupo plegado, el grupo se abre (se ajusta durante el render, al cambiar la ruta)
  const [rutaPrevia, setRutaPrevia] = useState(pathname)
  if (rutaPrevia !== pathname) {
    setRutaPrevia(pathname)
    const actual = grupos.find((g) => g.pantallas.some((p) => pathname === p.ruta || pathname.startsWith(`${p.ruta}/`)))
    if (actual?.titulo && plegados.includes(actual.titulo)) {
      const nuevos = plegados.filter((t) => t !== actual.titulo)
      setPlegados(nuevos)
      guardarPlegados(nuevos)
    }
  }

  const alternar = (titulo) => {
    const nuevos = plegados.includes(titulo) ? plegados.filter((t) => t !== titulo) : [...plegados, titulo]
    setPlegados(nuevos)
    guardarPlegados(nuevos)
  }

  return (
    <nav aria-label="Secciones" className="flex flex-col gap-3">
      {grupos.map(({ titulo, pantallas }) => (titulo
        ? <Grupo key={titulo} titulo={titulo} pantallas={pantallas} plegado={plegados.includes(titulo)} onAlternar={alternar} onNavegar={onNavegar} />
        : (
          <div key={pantallas[0].ruta} className="flex flex-col gap-1">
            {pantallas.map((pantalla) => <Item key={pantalla.ruta} pantalla={pantalla} onNavegar={onNavegar} />)}
          </div>
        )))}
    </nav>
  )
}