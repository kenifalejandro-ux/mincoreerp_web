import { useState } from 'react'
import type { ComponentProps } from 'react'
import Icono from '../../global/Icono'
import CabeceraBloque from './CabeceraBloque'
import { ancho, bloque, kicker, numero } from './estilos'
import { aparicion } from './useAparicion'

type Modulo = { id: string; nombre: string; icono: ComponentProps<typeof Icono>['tipo'] }
type Operacion = { titulo: string; entrada: string; imagen: string; alt: string; recomienda: readonly string[] }
type Datos = { etiqueta: string; titulo: string; entrada: string; ver: string; recomienda: string; fichas: readonly Operacion[] }

export default function TiposOperacion({ datos, modulos }: { datos: Datos; modulos: readonly Modulo[] }) {
  const [abierto, setAbierto] = useState<number | null>(null)
  const seleccion = abierto === null ? null : datos.fichas[abierto]
  return <section id="operaciones" aria-labelledby="operaciones-titulo" className={`${bloque} bg-white`}>
    <div className={ancho}>
      <CabeceraBloque datos={datos} id="operaciones-titulo" />
      <div className="mt-[26px] grid gap-3.5 min-[421px]:grid-cols-2 min-[721px]:mt-10 min-[941px]:grid-cols-4">
        {datos.fichas.map((ficha, i) => <article key={ficha.titulo} data-aparicion="" className={`${aparicion} group flex flex-col overflow-hidden rounded-[10px] border ${abierto === i ? 'border-[#6e800a] bg-[#f0f4dd]' : 'border-[#dbdfd5] bg-[#fbfcf7]'}`}>
          <div className="relative aspect-[1.55] overflow-hidden bg-[#ddd9ca]"><img src={ficha.imagen} alt={ficha.alt} loading="lazy" className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-400 motion-safe:group-hover:scale-[1.045]" /><span className="absolute top-3 left-3 rounded-[3px] bg-oscuro px-2 py-[5px] font-mono text-[10px] tracking-[.06em] text-white">{numero(i)}</span></div>
          <div className="flex flex-1 flex-col p-[clamp(14px,1.8vw,24px)]">
            <h3 className="text-[clamp(17px,1.75vw,24px)] leading-[1.15] font-bold tracking-[-.04em]">{ficha.titulo}</h3>
            <p className="mt-[9px] mb-5 text-sm leading-[1.6] text-[#54605a]">{ficha.entrada}</p>
            <button type="button" aria-expanded={abierto === i} aria-controls="modulos-recomendados" onClick={() => setAbierto(actual => actual === i ? null : i)} className="mt-auto flex w-full cursor-pointer items-center justify-between gap-1.5 border-t border-[#dbdfd5] pt-3 text-left text-[13px] font-bold underline-offset-4 hover:underline">{datos.ver}<Icono tipo="diagonal" clase="size-4 shrink-0" /></button>
          </div>
        </article>)}
      </div>
      <div id="modulos-recomendados" hidden={!seleccion} className="mt-4 flex-wrap items-center justify-between gap-[18px] rounded-[10px] border border-[#dbdfd5] bg-[#f5f5ee] px-[clamp(18px,2.5vw,34px)] py-[22px] not-hidden:flex">
        {seleccion && <><div><p className={`${kicker} text-[#54605a]`}>{datos.recomienda}</p><h3 className="mt-1.5 text-xl font-bold">{seleccion.titulo}</h3></div><div className="flex flex-wrap gap-2">{seleccion.recomienda.map(id => {
          const modulo = modulos.find(ficha => ficha.id === id)
          return modulo && <a key={id} href={`#${id}`} className="inline-flex items-center gap-2 rounded-md border border-[#dbdfd5] bg-white px-[13px] py-[9px] text-[13px] font-bold hover:border-[#70832b]"><Icono tipo={modulo.icono} clase="size-[15px] shrink-0" />{modulo.nombre}<Icono tipo="diagonal" clase="size-[15px] shrink-0" /></a>
        })}</div></>}
      </div>
    </div>
  </section>
}
