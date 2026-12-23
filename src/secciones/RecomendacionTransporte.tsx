import { useState } from 'react'
import type contenido from '../contenido/TransporteDeCarga'
import Icono from '../global/Icono'
import CabeceraBloque from './industria/CabeceraBloque'
import { ancho, diagonal, kicker, numero, tramoTransporte } from './industria/estilos'

export default function RecomendacionTransporte({ textos: t }: { textos: typeof contenido.recomendacion }) {
  const [activa, setActiva] = useState<number | null>(null)
  const seleccion = activa === null ? null : t.tipos[activa]
  return <section id="operaciones" aria-labelledby="transporte-operaciones" className={tramoTransporte}>
    <div className={ancho}>
      <CabeceraBloque datos={t} id="transporte-operaciones" transporte />
      <div className="mt-[clamp(26px,4vw,56px)] grid overflow-hidden rounded-xl border border-[#dbdfd5] bg-white min-[421px]:grid-cols-2 min-[941px]:grid-cols-4">
        {t.tipos.map(({ nombre, descripcion, icono }, i) => <article key={nombre} className={`flex min-w-0 flex-col border-[#dbdfd5] p-[clamp(16px,2.3vw,30px)] max-[420px]:not-first:border-t min-[421px]:even:border-l min-[421px]:max-[940px]:nth-[n+3]:border-t min-[941px]:not-first:border-l ${activa === i ? 'bg-[#f0f4dd]' : ''}`}>
          <div className="mb-6 flex items-center justify-between gap-2.5 font-mono text-[10px] text-[#54605a]"><Icono tipo={icono} clase="size-9 rounded-md bg-lima p-2 text-oscuro" /><span>{numero(i)} / 04</span></div>
          <h3 className="text-[clamp(17px,1.75vw,24px)] leading-[1.15] font-bold tracking-[-.04em]">{nombre}</h3><p className="mt-2.5 mb-5 text-sm leading-[1.6] text-[#54605a]">{descripcion}</p>
          <button type="button" aria-expanded={activa === i} aria-controls="modulos-recomendados" onClick={() => setActiva(actual => actual === i ? null : i)} className="mt-auto flex cursor-pointer items-center justify-between gap-2 border-t border-[#dbdfd5] pt-3 text-left text-[13px] font-bold underline-offset-4 hover:underline">{activa === i ? t.ocultar : t.ver}<Icono tipo={activa === i ? 'abajo' : 'diagonal'} /></button>
        </article>)}
      </div>
      <div id="modulos-recomendados" hidden={!seleccion} className="mt-3 flex-wrap items-center justify-between gap-4 rounded-[10px] border border-[#dbdfd5] bg-white p-5 not-hidden:flex" aria-live="polite">
        <div><p className={`${kicker} text-[#54605a]`}>{t.panel}</p><h3 className="mt-1 text-xl font-bold">{seleccion?.nombre}</h3></div>
        <div className="flex flex-wrap gap-2">{seleccion?.modulos.map(id => <a key={id} href={`#${id}`} className="group/link flex items-center gap-2 rounded-[5px] border border-[#dbdfd5] px-2.5 py-2 text-[13px] font-bold hover:border-lima hover:bg-lima">{t.enlaces[id]}<Icono tipo="diagonal" clase={diagonal} /></a>)}</div>
      </div>
    </div>
  </section>
}
