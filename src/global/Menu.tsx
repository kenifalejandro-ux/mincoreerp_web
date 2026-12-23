// src/global/Menu.tsx
import { useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { cabecera, nombres, pestanas, type Pagina } from '../contenido/global'
import rutas from '../contenido/rutas'
import Icono from './Icono'

const normal = 'flex min-h-[46px] w-full items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-left text-[15px] leading-[1.4] font-medium hover:bg-lima/10 hover:text-lima focus-visible:text-lima'
const dePagina = (ruta: string, pagina: Pagina) => ruta === rutas[pagina] || ruta.startsWith(`${rutas[pagina]}/`)

export default function Menu({ movil = false, cerrar }: { movil?: boolean; cerrar?: () => void }) {
  const ruta = useLocation().pathname
  const [pestana, setPestana] = useState<number | null>(null)
  const [grupo, setGrupo] = useState<number | null>(null)
  const abrir = (indice: number | null) => {
    setPestana(indice)
    setGrupo(indice !== null && !movil && typeof pestanas[indice].opciones[0] === 'object' && pestanas[indice].opciones[0] ? 0 : null)
  }
  const enlace = (pagina: Pagina) => <NavLink end to={rutas[pagina]} onClick={() => { abrir(null); cerrar?.() }} className={({ isActive }) => `${normal} ${isActive ? 'text-lima underline underline-offset-4' : ''}`}>{nombres[pagina]}</NavLink>

  return <nav aria-label={cabecera.principal} onKeyDown={e => { if (e.key === 'Escape' && pestana !== null) { e.stopPropagation(); abrir(null) } }}>
    <ul className={movil ? 'grid gap-1' : 'flex items-center gap-1'}>
      {pestanas.map(({ titulo, opciones }, i) => {
        const abierta = i === pestana
        const actual = opciones.some(o => typeof o === 'string' ? dePagina(ruta, o) : o?.paginas.some(p => dePagina(ruta, p)))
        const sub = grupo === null ? null : opciones[grupo]
        const subpaginas = sub && typeof sub === 'object' ? sub.paginas : []
        return <li key={titulo} className="relative" onMouseEnter={() => { if (!movil) abrir(i) }} onMouseLeave={() => { if (!movil) abrir(null) }} onBlur={e => { if (!movil && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) abrir(null) }}>
          <button type="button" aria-expanded={abierta} onClick={e => abrir(abierta && (movil || e.detail === 0) ? null : i)} className={`relative flex h-[42px] cursor-pointer items-center gap-[7px] rounded-full border border-dotted px-[13px] text-[15px] font-medium whitespace-nowrap ${abierta ? 'border-lima text-lima' : 'border-transparent'} ${actual ? 'underline decoration-lima decoration-2 underline-offset-[7px]' : ''} ${movil ? 'w-full justify-between' : ''}`}>
            {titulo}<Icono tipo="abajo" clase="size-4 text-lima" />
          </button>
          {abierta && <div className={movil ? 'mt-1 border-l border-blanco/20 pl-2' : `absolute top-full pt-4 ${i >= pestanas.length - 2 ? 'right-0' : 'left-0'} ${subpaginas.length ? 'w-[540px]' : 'w-[270px]'}`}>
            <div className={movil ? '' : 'flex items-start rounded-2xl border border-blanco/16 bg-[rgb(20_35_38/.94)] p-2.5 shadow-[0_20px_70px_rgb(0_0_0/.4)] backdrop-blur-[14px]'}>
              <ul className={movil ? '' : 'w-[248px] shrink-0'}>
                {opciones.map((o, j) => <li key={j} onMouseEnter={() => { if (!movil) setGrupo(o && typeof o === 'object' ? j : null) }}>
                  {typeof o === 'string' ? enlace(o) : o ? <>
                    <button type="button" aria-expanded={j === grupo} onFocus={() => { if (!movil) setGrupo(j) }} onClick={() => setGrupo(j === grupo && movil ? null : j)} className={`${normal} cursor-pointer ${j === grupo ? 'bg-lima/10 text-lima' : ''}`}>{o.nombre}<Icono tipo={movil ? 'abajo' : 'derecha'} /></button>
                    {movil && j === grupo && <ul className="ml-4 border-l border-blanco/20">{o.paginas.map(p => <li key={p}>{enlace(p)}</li>)}</ul>}
                  </> : <span className={normal} aria-disabled="true">{cabecera.analytics}<small className="rounded-sm bg-lima/10 px-[7px] py-0.5 text-[11px] text-lima">{cabecera.pronto}</small></span>}
                </li>)}
              </ul>
              {!movil && subpaginas.length > 0 && <ul className="ml-1 w-full border-l border-blanco/10 pl-2.5">{subpaginas.map(p => <li key={p}>{enlace(p)}</li>)}</ul>}
            </div>
          </div>}
        </li>
      })}
    </ul>
  </nav>
}
