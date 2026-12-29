// src/secciones/erp/piezas.tsx
// Piezas que se repiten en las pantallas del ERP: estados, tarjetas, cifras, barras, tablas y botones.
import type { ReactNode } from 'react'
import IconoErp, { type TipoIconoErp } from './IconoErp'

export type Tono = 'ok' | 'alerta' | 'mal' | 'info' | 'neutro' | 'lima'
export const suave: Record<Tono, string> = {
  ok: 'bg-e-ok-suave text-e-ok', alerta: 'bg-e-alerta-suave text-e-alerta', mal: 'bg-e-mal-suave text-e-mal',
  info: 'bg-e-info-suave text-e-info', neutro: 'bg-e-hondo text-e-tenue', lima: 'bg-erp text-erp-tinta',
}
export const lleno: Record<Tono, string> = { ok: 'bg-[#10b981]', alerta: 'bg-[#f59e0b]', mal: 'bg-[#ef4444]', info: 'bg-[#3b82f6]', neutro: 'bg-[#94a3b8]', lima: 'bg-erp' }

export function Estado({ tono = 'neutro', children }: { tono?: Tono; children: ReactNode }) {
  return <span className={`inline-block shrink-0 rounded-full px-2 py-0.5 text-[10px] leading-normal font-bold ${suave[tono]}`}>{children}</span>
}

export function Rotulo({ children, clase = '' }: { children: ReactNode; clase?: string }) {
  return <p className={`text-[10px] leading-normal font-bold tracking-[.07em] text-e-tenue uppercase ${clase}`}>{children}</p>
}

export function Tarjeta({ children, clase = 'p-3' }: { children: ReactNode; clase?: string }) {
  return <div className={`min-w-0 rounded-xl border border-e-linea bg-e-papel ${clase}`}>{children}</div>
}

/** Título de una pantalla del ERP, con su línea de apoyo y lo que va a la derecha. */
export function Titulo({ children, nota, derecha, id }: { children: ReactNode; nota?: ReactNode; derecha?: ReactNode; id?: string }) {
  return (
    <div className="mb-3 flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5">
      <div className="min-w-0"><p id={id} className="text-[17px] leading-tight font-bold tracking-[-.02em]">{children}</p>{nota && <p className="mt-0.5 text-[11px] leading-snug text-e-tenue">{nota}</p>}</div>
      {derecha}
    </div>
  )
}

export function Cifra({ titulo, valor, unidad, nota, tono, icono }: { titulo: string; valor: string; unidad?: string; nota?: string; tono?: Tono; icono?: TipoIconoErp }) {
  return (
    <Tarjeta clase="flex items-center gap-2.5 p-2.5">
      {icono && <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${suave[tono ?? 'neutro']}`}><IconoErp tipo={icono} /></span>}
      <div className="min-w-0"><p className="text-[10px] leading-tight font-semibold text-e-tenue">{titulo}</p><p className="mt-0.5 text-lg leading-tight font-bold tabular-nums">{valor}{unidad && <small className="ml-1 text-[10px] font-medium text-e-tenue">{unidad}</small>}</p>{nota && <p className="text-[10px] leading-tight text-e-tenue">{nota}</p>}</div>
    </Tarjeta>
  )
}

export function Barra({ valor, tono = 'lima', clase = 'h-1.5' }: { valor: number; tono?: Tono; clase?: string }) {
  return <span aria-hidden="true" className={`block overflow-hidden rounded-full bg-e-linea ${clase}`}><i className={`block h-full rounded-full ${lleno[tono]}`} style={{ width: `${valor}%` }} /></span>
}

/** Fila de lista: ícono o marca, dos líneas de texto y algo a la derecha. */
export function Fila({ titulo, nota, icono, tono = 'neutro', marca, derecha, clase = 'py-2.5' }: {
  titulo: ReactNode; nota?: ReactNode; icono?: TipoIconoErp; tono?: Tono; marca?: ReactNode; derecha?: ReactNode; clase?: string
}) {
  return (
    <div className={`flex items-center gap-2.5 border-e-linea not-last:border-b ${clase}`}>
      {(icono || marca) && <span className={`grid size-7 shrink-0 place-items-center rounded-lg text-[10px] font-bold ${suave[tono]}`}>{icono ? <IconoErp tipo={icono} clase="size-3.5" /> : marca}</span>}
      <div className="min-w-0 flex-1"><strong className="block text-xs leading-snug font-semibold">{titulo}</strong>{nota && <span className="block text-[10px] leading-snug text-e-tenue">{nota}</span>}</div>
      {derecha}
    </div>
  )
}

export function Boton({ children, tipo = 'lima', icono, clase = '' }: { children: ReactNode; tipo?: 'lima' | 'borde' | 'mal'; icono?: TipoIconoErp; clase?: string }) {
  const color = { lima: 'bg-erp text-erp-tinta border-erp', borde: 'bg-e-papel text-e-texto border-e-linea', mal: 'bg-e-papel text-e-mal border-e-mal/50' }[tipo]
  return <span className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-center text-[11px] leading-tight font-bold ${color} ${clase}`}>{icono && <IconoErp tipo={icono} clase="size-3.5" />}{children}</span>
}

export function Aviso({ children, tono = 'alerta', icono = 'alerta' }: { children: ReactNode; tono?: Tono; icono?: TipoIconoErp }) {
  return <div className={`flex items-start gap-2 rounded-xl px-2.5 py-2 text-[11px] leading-snug ${suave[tono]}`}><IconoErp tipo={icono} clase="mt-px size-3.5" /><span className="min-w-0 flex-1">{children}</span></div>
}

/** Placa o código de la unidad, como se ve en el ERP. */
export function Placa({ children }: { children: ReactNode }) {
  return <span className="inline-block shrink-0 rounded-md border-[1.5px] border-e-texto px-1.5 py-px font-mono text-[11px] font-medium whitespace-nowrap">{children}</span>
}

/** Tabla del ERP. `ocultas`: columnas que se quitan cuando la ventana es angosta. */
export function Tabla({ columnas, filas, etiqueta, ocultas = [] }: { columnas: string[]; filas: ReactNode[][]; etiqueta: string; ocultas?: number[] }) {
  const ver = (i: number) => ocultas.includes(i) ? 'hidden @min-[460px]:table-cell' : ''
  return (
    <div className="overflow-hidden rounded-xl border border-e-linea bg-e-papel">
      <table aria-label={etiqueta} className="w-full border-collapse text-left">
        <thead><tr className="bg-e-hondo">{columnas.map((c, i) => <th key={c} scope="col" className={`px-2.5 py-2 text-[9px] font-bold tracking-[.06em] text-e-tenue uppercase ${ver(i)}`}>{c}</th>)}</tr></thead>
        <tbody>{filas.map((fila, f) => <tr key={f} className="border-t border-e-linea">{fila.map((celda, i) => <td key={i} className={`px-2.5 py-2 align-middle text-[11px] leading-snug ${ver(i)}`}>{celda}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}

/** Barras verticales por semana, con la última resaltada en lima. */
export function BarrasSemana({ valores, etiquetas, clase = 'h-14' }: { valores: number[]; etiquetas?: string[]; clase?: string }) {
  return (
    <div aria-hidden="true">
      <div className={`flex items-end gap-1 border-b border-e-linea ${clase}`}>{valores.map((v, i) => <i key={i} className={`flex-1 rounded-t-[3px] ${i === valores.length - 1 ? 'bg-erp' : 'bg-[#94a3b8]/45'}`} style={{ height: `${v}%` }} />)}</div>
      {etiquetas && <div className="mt-1 flex gap-1 text-center text-[9px] text-e-tenue">{etiquetas.map((e) => <span key={e} className="flex-1">{e}</span>)}</div>}
    </div>
  )
}
