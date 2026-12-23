// src/secciones/operaciones/Dividida.tsx
// Bloque «título a la izquierda, contenido a la derecha» y lista con reglas (dl) que comparten
// las secciones Jornada, Qué medir, Por dónde empezar y Quién registra.
import type { ReactNode } from 'react'
import Etiqueta from '../Etiqueta'

export function Dividida({ id, etiqueta, titulo, acento, entrada, oscuro, borde, children }: {
  id: string; etiqueta: string; titulo: string; acento: string; entrada: string; oscuro?: boolean; borde?: boolean; children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={`scroll-mt-24 px-margen py-[clamp(62px,8vw,112px)] ${oscuro ? 'bg-oscuro text-white' : 'bg-white'} ${borde ? 'border-t border-[#d8e0d7]' : ''}`}>
      <div className="mx-auto grid max-w-[1320px] items-start gap-[clamp(26px,7vw,110px)] min-[701px]:grid-cols-[.85fr_1.15fr]">
        <div>
          <Etiqueta tono={oscuro ? 'oscuro' : 'normal'}>{etiqueta}</Etiqueta>
          <h2 id={`${id}-titulo`} className="mt-4 max-w-[850px] text-[clamp(37px,11vw,55px)] leading-[.98] font-semibold tracking-[-.07em] min-[701px]:text-[clamp(38px,5.4vw,70px)]">
            {titulo} <em className={`not-italic ${oscuro ? 'text-lima' : 'text-[#7e8b16]'}`}>{acento}</em>
          </h2>
          <p className={`mt-[19px] max-w-[465px] text-[clamp(14px,1.45vw,17px)] leading-[1.68] ${oscuro ? 'text-[#c2d0c7]' : 'text-[#505e54]'}`}>{entrada}</p>
        </div>
        {children}
      </div>
    </section>
  )
}

export function ListaRegla({ items, oscuro, etiqueta }: { items: [string, string][]; oscuro?: boolean; etiqueta?: string }) {
  const linea = oscuro ? 'border-[#465a50]' : 'border-[#d1d9d0]'
  return (
    <dl aria-label={etiqueta}>
      {items.map(([dt, dd]) => (
        <div key={dt} className={`grid items-baseline gap-[5px] border-t py-[15px] last:border-b min-[481px]:grid-cols-[minmax(125px,.55fr)_1fr] min-[481px]:gap-4 ${linea}`}>
          <dt className="text-[15px] leading-[1.35] font-extrabold tracking-[-.024em]">{dt}</dt>
          <dd className={`m-0 text-sm leading-[1.58] ${oscuro ? 'text-[#c2d0c7]' : 'text-[#526056]'}`}>{dd}</dd>
        </div>
      ))}
    </dl>
  )
}
