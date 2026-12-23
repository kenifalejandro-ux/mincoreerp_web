// src/secciones/mantenimiento/Recorrido.tsx
// «Del checklist a la unidad disponible»: cuatro capítulos, cada uno con su tablero ilustrativo.
import type { ReactNode } from 'react'
import { recorrido as r } from '../../contenido/MantenimientoSecciones'
import Lectura from '../ecosistema/Lectura'
import { PanelChecklist, PanelFlota, PanelOrden, PanelPreventivo } from './Paneles'

const paneles: Record<string, ReactNode> = { flota: <PanelFlota />, checklists: <PanelChecklist />, ordenes: <PanelOrden />, preventivo: <PanelPreventivo /> }

export default function Recorrido() {
  return (
    <Lectura id="recorrido" tono="crema" etiqueta={r.etiqueta} titulo={r.titulo} acento={r.acento} entrada={r.entrada}>
      {r.pasos.map((p) => (
        <section key={p.id} id={p.id} aria-labelledby={`${p.id}-titulo`} className="scroll-mt-40 border-t border-[#d6dad2] py-[clamp(24px,3.5vw,48px)] first:pt-7 last:border-b">
          <p className="font-mono text-[11px] leading-normal tracking-[.07em] text-[#535f17] uppercase">{p.etiqueta}</p>
          <h3 id={`${p.id}-titulo`} className="mt-3 max-w-[570px] text-[clamp(28px,3.15vw,48px)] leading-[1.08] font-extrabold tracking-[-.06em]">{p.titulo} <em className="text-[#535f17] not-italic">{p.acento}</em></h3>
          <p className="mt-[18px] text-[15px] leading-[1.7] text-[#4d5c55]">{p.entrada}</p>
          <ul className="mt-[18px] grid gap-[9px] text-sm leading-[1.65] text-[#4d5c55]">
            {p.puntos.map(([b, t]) => <li key={b} className="relative pl-4 before:absolute before:top-[.65em] before:left-px before:size-1.5 before:rotate-45 before:bg-[#535f17] before:content-['']"><strong className="text-oscuro">{b}</strong> {t}</li>)}
          </ul>
          <div className="mt-[22px] min-w-0 rounded-[10px] border border-[#d7dcd1] bg-[#e5e9df] p-[clamp(8px,1.8vw,26px)]">{paneles[p.id]}</div>
        </section>
      ))}
    </Lectura>
  )
}
