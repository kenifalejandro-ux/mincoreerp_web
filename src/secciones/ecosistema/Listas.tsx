// src/secciones/ecosistema/Listas.tsx
// Listas de las páginas de ecosistema: indicadores, beneficios, estado de capacidades,
// preguntas frecuentes y cierre de contacto.
import type { ReactNode } from 'react'
import Icono from '../../global/Icono'
import Etiqueta from '../Etiqueta'
import Lectura from './Lectura'

const mono = 'font-mono'

type Base = { id: string; etiqueta: string; titulo: string; entrada: string }

export function Indicadores({ items, nota, secundarios, ...b }: Base & { items: [string, string, string, string][]; nota: string[]; secundarios?: string[] }) {
  return (
    <Lectura {...b} tono="oscuro">
      <div className="border-t-2 border-lima">
        {items.map(([tema, titulo, texto, marca], i) => (
          <article key={titulo} className="grid grid-cols-[24px_minmax(0,1fr)] items-center gap-x-3 gap-y-1 border-b border-[#52625e] py-[17px] min-[621px]:grid-cols-[24px_minmax(0,1fr)_minmax(0,1fr)]">
            <span className={`${mono} text-xs leading-normal text-lima max-[620px]:row-span-3`}>{String(i + 1).padStart(2, '0')}</span>
            <div><small className={`${mono} text-xs leading-[1.4] tracking-[.055em] text-lima`}>{tema}</small><h3 className="mt-1 text-base leading-tight font-extrabold">{titulo}</h3></div>
            <p className="text-sm leading-[1.6] text-[#c5cfca] max-[620px]:col-start-2">{texto}</p>
            <span className={`${mono} text-xs text-lima min-[621px]:col-span-2 min-[621px]:col-start-2 max-[620px]:col-start-2`}>{marca}</span>
          </article>
        ))}
      </div>
      <div className="mt-5 border-l-2 border-lima pl-3.5 text-sm leading-[1.6] text-[#c5cfca]"><strong>{nota[0]}</strong> {nota[1]}</div>
      {secundarios && <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-2 text-[clamp(16px,1.5vw,20px)] font-bold">{secundarios.map((s) => <span key={s}>{s}</span>)}</div>}
    </Lectura>
  )
}

export function Beneficios({ filas, grupo, grupos, nota, ...b }: Base & { filas?: [string, string][]; grupo?: string; grupos?: { etiqueta: string; filas: [string, string][] }[]; nota?: string }) {
  const lista = grupos ?? [{ etiqueta: grupo ?? '', filas: filas ?? [] }]
  let n = 0
  return (
    <Lectura {...b}>
      <div className="border-t-2 border-oscuro">
        {lista.map((g) => (
          <div key={g.etiqueta}>
            <p className={`pt-3 pb-1 ${mono} text-[11px] leading-normal tracking-[.08em] text-[#4d5c55] uppercase`}>{g.etiqueta}</p>
            {g.filas.map(([titulo, texto]) => (
              <article key={titulo} className="grid grid-cols-[23px_minmax(0,1fr)] items-start gap-x-[9px] gap-y-1 border-b border-[#d6dad2] py-3 min-[621px]:grid-cols-[20px_minmax(0,.72fr)_minmax(0,1.28fr)] min-[621px]:gap-[13px]">
                <span className={`${mono} pt-0.5 text-[11px] leading-normal text-[#535f17] max-[620px]:row-span-2`}>{String(++n).padStart(2, '0')}</span>
                <h3 className="text-[15px] leading-[1.35] font-extrabold">{titulo}</h3>
                <p className="text-sm leading-[1.6] text-[#4d5c55] max-[620px]:col-start-2">{texto}</p>
              </article>
            ))}
          </div>
        ))}
      </div>
      {nota && <p className="mt-5 border-l-2 border-[#535f17] pl-3.5 text-sm leading-[1.6] text-[#4d5c55]">{nota}</p>}
    </Lectura>
  )
}

export function Evolucion({ items, aria, dividido, ...b }: Base & { items: [string, string, string][]; aria: string; dividido?: boolean }) {
  return (
    <Lectura {...b} tono="crema">
      <div aria-label={aria} className="border-t-2 border-oscuro">
        {items.map(([estado, titulo, texto]) => (
          <article key={titulo} className={`grid items-baseline gap-x-3.5 gap-y-1 border-b border-[#d6dad2] py-4 ${dividido ? 'min-[901px]:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] min-[901px]:gap-x-[17px] min-[901px]:gap-y-[7px]' : 'min-[621px]:grid-cols-[105px_minmax(0,1fr)]'}`}>
            <span className={`${mono} text-[10px] leading-normal text-[#535f17] uppercase`}>{estado}</span>
            <h3 className="leading-[1.3] font-extrabold">{titulo}</h3>
            <p className={`text-sm leading-[1.6] text-[#4d5c55] ${dividido ? 'min-[901px]:col-start-2 min-[901px]:row-span-2 min-[901px]:row-start-1' : 'min-[621px]:col-start-2'}`}>{texto}</p>
          </article>
        ))}
      </div>
    </Lectura>
  )
}

export function Preguntas({ lista, ...b }: Base & { lista: [string, string][] }) {
  return (
    <Lectura {...b}>
      <div className="border-t-2 border-oscuro">
        {lista.map(([pregunta, respuesta]) => (
          <details key={pregunta} className="group border-b border-[#d6dad2]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-[18px] text-[15px] font-extrabold after:grid after:size-[27px] after:flex-none after:place-items-center after:rounded-full after:border after:border-[#d6dad2] after:font-medium after:content-['+'] group-open:after:border-lima group-open:after:bg-lima group-open:after:content-['−'] [&::-webkit-details-marker]:hidden">{pregunta}</summary>
            <p className="pr-[30px] pb-[18px] text-sm leading-[1.65] text-[#4d5c55]">{respuesta}</p>
          </details>
        ))}
      </div>
    </Lectura>
  )
}

export function Contacto({ etiqueta, titulo, texto, boton, correo, children }: { etiqueta: string; titulo: string; texto: string; boton: string; correo: string; children?: ReactNode }) {
  return (
    <section id="contacto" className="relative scroll-mt-24 overflow-hidden border-t border-[#d6dad2] bg-lima px-margen py-[clamp(64px,7vw,108px)] text-oscuro">
      <div className="relative mx-auto flex w-[min(100%,1320px)] items-center justify-between gap-[50px] max-[620px]:flex-col max-[620px]:items-start max-[620px]:gap-[25px]">
        <div>
          <Etiqueta tono="lima">{etiqueta}</Etiqueta>
          <h2 className="mt-[23px] max-w-[800px] text-[clamp(34px,4.25vw,60px)] leading-[1.05] font-semibold tracking-[-.06em]">{titulo}</h2>
          <p className="mt-[21px] max-w-[480px] text-sm leading-[1.75] text-[#35432c]">{texto}</p>
          {children}
        </div>
        <a href={correo} className="inline-flex min-w-[190px] items-center gap-[22px] rounded-full bg-oscuro px-5 py-[17px] text-sm font-extrabold whitespace-nowrap text-white transition-transform hover:-translate-y-[3px]">
          {boton}<span className="grid size-[27px] place-items-center rounded-full bg-lima text-oscuro"><Icono tipo="derecha" clase="size-3.5" /></span>
        </a>
      </div>
    </section>
  )
}
