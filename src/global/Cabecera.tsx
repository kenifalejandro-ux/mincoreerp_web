// src/global/Cabecera.tsx
import { useEffect, useRef, useState } from 'react'
import { cabecera } from '../contenido/global'
import BotonDemo from './BotonDemo'
import Buscador from './Buscador'
import Icono from './Icono'
import Marca from './Marca'
import Menu from './Menu'

export default function Cabecera() {
  const [movil, setMovil] = useState(false)
  const panel = useRef<HTMLDialogElement>(null)
  const cerrar = () => panel.current?.close()
  useEffect(() => {
    const media = matchMedia('(min-width: 1280px)')
    const ajustar = () => { if (media.matches) cerrar() }
    media.addEventListener('change', ajustar)
    return () => media.removeEventListener('change', ajustar)
  }, [])
  return <header className="absolute inset-x-0 top-0 z-30 flex h-[90px] items-center justify-between gap-5 px-margen text-blanco xl:h-32 xl:gap-[clamp(20px,3.4vw,66px)]">
    <Marca />
    <div className="ml-auto hidden h-[86px] items-center gap-5 rounded-full border border-blanco/28 bg-[rgba(190,210,220,0.18)] pr-2 pl-3 backdrop-blur-[14px] xl:flex">
      <Menu />
      <div className="flex items-center gap-2"><BotonDemo /><Buscador /></div>
    </div>
    <button type="button" aria-expanded={movil} aria-label={cabecera.abrir} className="grid size-11 cursor-pointer place-items-center rounded-full border border-blanco/28 bg-[rgba(190,210,220,0.18)] backdrop-blur-[14px] xl:hidden" onClick={() => { panel.current?.showModal(); setMovil(true) }}><Icono tipo="menu" clase="size-5" /></button>
    <dialog ref={panel} aria-label={cabecera.principal} onClose={() => setMovil(false)} className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-oscuro px-margen py-5 text-blanco">
      <div className="mb-8 flex items-center justify-between gap-4">
        <Marca />
        <button type="button" aria-label={cabecera.cerrar} className="grid size-11 cursor-pointer place-items-center rounded-full border border-blanco/28" onClick={cerrar}><Icono tipo="cerrar" clase="size-5" /></button>
      </div>
      {movil && <><Menu movil cerrar={cerrar} /><div className="mt-8 flex flex-wrap items-center gap-3"><BotonDemo /><Buscador cerrarMenu={cerrar} /></div></>}
    </dialog>
  </header>
}
