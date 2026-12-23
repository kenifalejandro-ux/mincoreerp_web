// src/secciones/Tarjetas.tsx
import { Link } from 'react-router'
import type { ReactNode } from 'react'
export type Tarjeta = { titulo: string; descripcion?: string; icono?: ReactNode; etiqueta?: string; detalle?: ReactNode; enlace?: { texto: string; url: string }; pendiente?: boolean }
export default function Tarjetas({ tarjetas, tipo = 'editorial' }: { tarjetas: readonly Tarjeta[]; tipo?: 'editorial' | 'valor' }) {
  return <div className={`mt-12 grid gap-6 ${tipo === 'valor' ? 'min-[801px]:grid-cols-3' : 'grid-cols-[repeat(auto-fill,minmax(min(280px,100%),1fr))]'}`}>
    {tarjetas.map(({ titulo, descripcion, icono, etiqueta, detalle, enlace, pendiente }) => <article key={titulo} className={`relative flex min-w-0 flex-col rounded-[14px] border border-[#dbdfd5] bg-blanco text-oscuro ${tipo === 'valor' ? 'p-7' : 'min-h-[230px] gap-3 p-[26px]'} ${pendiente ? 'border-dashed' : ''} ${enlace ? 'hover:border-oscuro' : ''}`}>
      {icono && <span className="grid size-12 place-items-center rounded-xl bg-lima text-oscuro">{icono}</span>}
      {etiqueta && <span className={`self-start rounded-full px-2.5 py-1 font-mono text-[11px] leading-[1.5] font-medium tracking-[.08em] uppercase ${pendiente ? 'bg-[#e9ece4] text-[#54605a]' : 'bg-lima text-oscuro'}`}>{etiqueta}</span>}
      <h3 className={`text-[22px] leading-[1.2] font-semibold tracking-[-.02em] ${tipo === 'valor' ? 'mt-2' : ''}`}>{titulo}</h3>
      {descripcion && <p className={tipo === 'valor' ? 'mt-3.5 text-[17px] leading-[1.7] text-[#3a4441]' : 'text-[15px] leading-[1.5] text-[#54605a]'}>{descripcion}</p>}
      {detalle}
      {enlace && <Link to={enlace.url} className="mt-auto w-fit border-b border-current font-bold after:absolute after:inset-0">{enlace.texto}</Link>}
    </article>)}
  </div>
}
