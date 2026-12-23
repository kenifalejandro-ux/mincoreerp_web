// src/secciones/servicios/FiguraServicio.tsx
// Figura oscura con cabecera «Mincore ERP / Servicios», esquema y leyenda sobre fondo blanco.
import type { ReactNode } from 'react'

const mono = 'font-mono text-[10px] leading-normal tracking-[.06em] uppercase'

export default function FiguraServicio({ leyenda, children }: { leyenda: string; children: ReactNode }) {
  return (
    <figure className="m-0 min-w-0 overflow-hidden rounded-xl border border-[#dbdfd5] bg-oscuro text-blanco">
      <div className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-[5px] px-[clamp(14px,1.5vw,22px)] py-3.5 ${mono}`}>
        <span><i className="mr-[5px] inline-block size-[7px] rounded-full bg-lima align-middle" />Mincore ERP</span><span>Servicios</span>
      </div>
      {children}
      <figcaption className={`bg-blanco px-[clamp(14px,1.5vw,22px)] py-3.5 font-medium text-oscuro ${mono}`}>{leyenda}</figcaption>
    </figure>
  )
}
