// src/global/Buscador.tsx
import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { cabecera, nombres, type Pagina } from '../contenido/global'
import rutas from '../contenido/rutas'
import Icono from './Icono'

const normalizar = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
export default function Buscador({ cerrarMenu }: { cerrarMenu?: () => void }) {
  const dialogo = useRef<HTMLDialogElement>(null)
  const [consulta, setConsulta] = useState('')
  const opciones = (Object.keys(nombres) as Pagina[]).filter(p => normalizar(nombres[p]).includes(normalizar(consulta.trim())))
  return <>
    <button type="button" aria-label={cabecera.buscar} className="grid size-10 cursor-pointer place-items-center rounded-full border border-blanco/28 hover:text-lima" onClick={() => { setConsulta(''); dialogo.current?.showModal() }}><Icono tipo="lupa" clase="size-[18px]" /></button>
    <dialog ref={dialogo} aria-label={cabecera.tituloBusqueda} className="m-auto max-h-[80svh] w-[min(88vw,520px)] rounded-xl bg-fondo-claro p-6 text-oscuro backdrop:bg-oscuro/75" onClick={e => { if (e.target === e.currentTarget) dialogo.current?.close() }}>
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold">{cabecera.tituloBusqueda}</h2>
        <button type="button" aria-label={cabecera.cerrarBusqueda} className="cursor-pointer" onClick={() => dialogo.current?.close()}><Icono tipo="cerrar" clase="size-6" /></button>
      </div>
      <input type="search" autoFocus aria-label={cabecera.buscar} value={consulta} className="my-3 w-full rounded-lg border border-oscuro/25 bg-blanco px-3 py-2" onChange={e => setConsulta(e.target.value)} />
      {opciones.length ? <ul>{opciones.map(p => <li key={p}><Link className="block rounded px-2 py-1.5 hover:bg-lima" to={rutas[p]} onClick={() => { dialogo.current?.close(); cerrarMenu?.() }}>{nombres[p]}</Link></li>)}</ul> : <p>{cabecera.sinResultados}</p>}
    </dialog>
  </>
}
