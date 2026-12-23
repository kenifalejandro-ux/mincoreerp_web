// src/secciones/TelefonoCampo.tsx
import { useState } from 'react'
import type contenido from '../contenido/TransporteDeCarga'
import Icono from '../global/Icono'
export default function TelefonoCampo({ textos: t }: { textos: typeof contenido.flujo }) {
  const [activa, setActiva] = useState(0)
  const p = t.pantallas[activa]
  return <figure className="min-w-0 rounded-xl border border-[#36464a] bg-[#101e21] bg-[radial-gradient(ellipse_at_center,#ddf50017,transparent_72%),radial-gradient(circle,#36464a_1px,transparent_1px)] bg-size-[auto,16px_16px]">
    <div className="mx-auto my-[clamp(16px,3vw,38px)] w-[min(calc(100%-28px),320px)] rounded-[30px] border border-[#54605a] bg-oscuro p-[7px] text-oscuro shadow-[0_15px_35px_rgb(0_0_0/.38)]">
      <div className="min-h-[386px] overflow-hidden rounded-[23px] bg-[#f5f5ee] before:mx-auto before:mt-2.5 before:mb-3.5 before:block before:h-1.5 before:w-[49px] before:rounded-full before:bg-oscuro">
        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 px-3.5 pb-3"><span className="text-[17px] font-bold tracking-[-.06em]">{t.marca[0]} <strong className="text-[#50680b]">{t.marca[1]}</strong></span><span className="font-mono text-[9px] text-[#54605a] uppercase">{t.cabecera}</span></div>
        <div role="group" aria-label={t.controles} className="mx-2.5 grid grid-cols-[1.25fr_1fr_1fr] gap-[3px] rounded-lg border border-[#dbdfd5] bg-blanco p-[3px]">
          {t.pantallas.map(({ pestana }, i) => <button type="button" key={pestana} aria-pressed={activa === i} onClick={() => setActiva(i)} className="grid min-h-11 cursor-pointer content-center justify-items-start rounded-[5px] px-1.5 text-left text-xs font-bold aria-pressed:bg-lima"><span className="font-mono text-[9px] text-[#54605a]">0{i + 1}</span>{pestana}</button>)}
        </div>
        <div aria-live="polite" aria-atomic="true" className="px-3.5 pt-[15px] pb-4"><p className="font-mono text-[9px] text-[#54605a] uppercase">{p.id}</p><h3 className="mt-[3px] mb-1.5 text-[23px] leading-[1.05] font-bold tracking-[-.055em]">{p.titulo}</h3><span className="rounded bg-[#e8ecd8] px-1.5 py-0.5 font-mono text-[9px] text-[#38462b]">{p.estado}</span>
          <dl className="mt-[13px]">{p.items.map(({ nombre, estado }) => <div key={nombre} className="grid grid-cols-2 gap-1.5 border-t border-[#dbdfd5] py-2 text-[11px]"><dt className="text-[#54605a]">{nombre}</dt><dd className="text-right font-bold">{estado}</dd></div>)}</dl>
          <p className="mt-2 flex items-start gap-1.5 rounded bg-oscuro p-[7px] text-[10px] leading-[1.45] text-blanco"><Icono tipo="derecha" clase="size-[13px] shrink-0 text-lima" />{p.nota}</p>
        </div>
      </div>
    </div>
    <figcaption className="flex flex-wrap justify-between gap-x-3 gap-y-1 rounded-b-[11px] border-t border-[#36464a] bg-oscuro px-3.5 py-3 font-mono text-[10px] leading-[1.4] font-medium text-[#bccac4] uppercase"><span className="before:mr-[3px] before:inline-block before:size-1.5 before:rounded-full before:bg-lima">{t.pie[0]}</span><span>{t.pie[1]}</span></figcaption>
  </figure>
}
