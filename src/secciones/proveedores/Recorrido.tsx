// src/secciones/proveedores/Recorrido.tsx
// «Del registro a la mejora continua»: ciclo de siete etapas y cuatro pasos con ejemplo ilustrativo desplegable.
import type { ReactNode } from 'react'
import { recorrido as r } from '../../contenido/ProveedoresSecciones'
import Lectura from '../ecosistema/Lectura'
import { PanelConsulta, PanelFicha, PanelRequisitos, PanelSeguimiento } from './Tableros'

const mono = 'font-mono'
const paneles: Record<string, ReactNode> = { flota: <PanelFicha />, checklists: <PanelRequisitos />, ordenes: <PanelConsulta />, preventivo: <PanelSeguimiento /> }

function Puntos({ items }: { items: string[][] }) {
  return (
    <ul className="mt-[18px] grid gap-[9px] text-sm leading-[1.65] text-[#4d5c55]">
      {items.map(([b, t], i) => <li key={i} className="relative pl-4 before:absolute before:top-[.65em] before:left-px before:size-1.5 before:rotate-45 before:bg-[#535f17] before:content-['']"><strong className="text-oscuro">{b}</strong> {t}</li>)}
    </ul>
  )
}

function Paso({ p }: { p: (typeof r.pasos)[number] }) {
  return (
    <section id={p.id} aria-labelledby={`${p.id}-titulo`} className="scroll-mt-40 border-t border-[#d6dad2] py-[clamp(24px,3.5vw,48px)] first:pt-7 last:border-b">
      <p className={`${mono} text-[11px] leading-normal tracking-[.07em] text-[#535f17] uppercase`}>{p.etiqueta}</p>
      <h3 id={`${p.id}-titulo`} className="mt-3 max-w-[570px] text-[clamp(28px,3.15vw,48px)] leading-[1.08] font-extrabold tracking-[-.06em]">{p.titulo}</h3>
      <p className="mt-[18px] text-[15px] leading-[1.7] text-[#4d5c55]">{p.entrada}</p>
      <Puntos items={p.puntos} />
      {p.preguntas && (
        <>
          <p className={`mt-3.5 ${mono} text-[11px] tracking-[.06em] text-[#4d5c55] uppercase`}>{p.preguntasEtiqueta}</p>
          <Puntos items={p.preguntas.map((q) => ['', q])} />
        </>
      )}
      {p.estado && <p className="mt-3.5 border-l-2 border-[#9daa57] pl-3 text-sm text-[#4d5c55]">{p.estado[0]}<strong className="text-oscuro">{p.estado[1]}</strong>{p.estado[2]}</p>}
      <details className="group mt-[22px] rounded-md border border-[#d6dad2] bg-white">
        <summary className="min-h-11 cursor-pointer px-4 py-3 text-sm font-extrabold text-oscuro marker:text-oscuro">{r.verEjemplo}</summary>
        <div className="mx-3 mb-3 rounded-[10px] border border-[#d7dcd1] bg-[#e5e9df] p-[clamp(8px,1.8vw,26px)]">{paneles[p.id]}</div>
      </details>
    </section>
  )
}

export default function Recorrido() {
  return (
    <Lectura id="recorrido" tono="crema" etiqueta={r.etiqueta} titulo={r.titulo} entrada={r.entrada}>
      <div aria-label={r.cicloAria} className="pb-6">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,145px),1fr))] items-stretch gap-2">
          {r.ciclo.map(([n, t, s]) => (
            <article key={n} className="grid min-w-0 content-start gap-[5px] rounded-[5px] border border-[#d9ded5] bg-white px-3 py-2.5">
              <span className={`${mono} text-xs text-[#4d5c55]`}>{n}</span><strong className="text-sm [overflow-wrap:anywhere]">{t}</strong><small className="text-xs text-[#4d5c55]">{s}</small>
            </article>
          ))}
        </div>
        <p className={`mt-3 border-l-2 border-[#9daa57] pl-3 ${mono} text-sm text-oscuro`}>{r.nota}</p>
      </div>
      {r.pasos.map((p) => <Paso key={p.id} p={p} />)}
    </Lectura>
  )
}
