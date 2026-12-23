import type { ReactNode } from 'react'
import { formularioVisualServicio as t } from '../contenido/servicios'

export default function FiguraServicio({ titulo, children }: { titulo: string; children: ReactNode }) {
  const fila = 'flex flex-wrap justify-between gap-3 px-5 py-3.5 font-mono text-[10px] tracking-widest uppercase'
  return <figure className="mt-7 overflow-hidden rounded-xl border border-[#dbdfd5] bg-oscuro text-blanco">
    <div className={`${fila} border-b border-blanco/15`}><span className="flex items-center gap-2 before:size-[7px] before:rounded-full before:bg-lima">{t.marca}</span><span>{t.seccion}</span></div>
    {children}
    <figcaption className={`${fila} bg-blanco text-[#54605a]`}>{titulo}</figcaption>
  </figure>
}
