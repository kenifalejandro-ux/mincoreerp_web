// src/secciones/erp/movil.tsx
// Piezas de las pantallas del ERP en el celular: cabeceras, pie con botón, pregunta del checklist y paso de la jornada.
import type { ReactNode } from 'react'
import IconoErp from './IconoErp'
import { Estado, type Tono } from './piezas'
import { logoMincore } from './Ventana'

const cuadro = 'grid size-7 shrink-0 place-items-center rounded-lg border'

/** Cabecera de la app: menú, marca y usuario. */
export function CabeceraApp() {
  return (
    <div className="flex items-center gap-2 border-b border-lima bg-oscuro px-3 py-2 text-white">
      <span aria-hidden="true" className={`${cuadro} border-[#334155] text-[#94a3b8]`}><IconoErp tipo="menu" clase="size-3.5" /></span>
      <img src={logoMincore} alt="" loading="lazy" className="size-5 object-contain" /><strong className="text-xs whitespace-nowrap">Mincore ERP</strong>
      <span aria-hidden="true" className={`${cuadro} ml-auto border-[#334155] bg-[#1e293b] text-lima`}><IconoErp tipo="usuario" clase="size-3.5" /></span>
    </div>
  )
}

/** Cabecera de un formulario por pasos: volver, cerrar y el avance en tramos. */
export function CabeceraPasos({ titulo, nota, paso, total }: { titulo: string; nota?: string; paso: number; total: number }) {
  return (
    <div className="border-b border-e-linea bg-e-papel px-3 pt-2.5 pb-3">
      <div className="flex items-center gap-2">
        <span aria-hidden="true" className={`${cuadro} border-e-linea text-e-tenue`}><IconoErp tipo="atras" clase="size-3.5" /></span>
        <div className="min-w-0 flex-1"><strong className="block text-[13px] leading-tight">{titulo}</strong>{nota && <small className="block text-[10px] leading-tight text-e-tenue">{nota}</small>}</div>
        <span aria-hidden="true" className={`${cuadro} border-e-linea text-e-tenue`}><IconoErp tipo="cerrar" clase="size-3.5" /></span>
      </div>
      <div aria-hidden="true" className="mt-2.5 flex gap-1">{Array.from({ length: total }, (_, i) => <i key={i} className={`h-1 flex-1 rounded-full ${i < paso ? 'bg-erp' : 'bg-e-linea'}`} />)}</div>
    </div>
  )
}

export function PieMovil({ children }: { children: ReactNode }) {
  return <div className="mt-auto border-t border-e-linea bg-e-papel px-3 pt-2.5 pb-1"><span className="block rounded-2xl bg-erp py-2.5 text-center text-xs font-extrabold text-erp-tinta">{children}</span></div>
}

/** Pregunta del checklist, con OK / Malo / N/A y la foto obligatoria cuando está malo. */
export function Pregunta({ texto, critica, malo, foto }: { texto: string; critica?: string; malo?: boolean; foto?: string }) {
  const opcion = 'rounded-lg border py-1.5 text-center text-[11px] font-bold'
  return (
    <div className={`rounded-2xl border bg-e-papel p-2.5 ${malo ? 'border-[#ef4444]' : 'border-e-linea'}`}>
      <div className="flex items-start justify-between gap-2"><strong className="text-xs leading-snug font-semibold">{texto}</strong>{critica && <Estado tono="mal">{critica}</Estado>}</div>
      <div className="mt-2 grid grid-cols-3 gap-1.5">
        <span className={`${opcion} ${malo ? 'border-e-linea text-e-tenue' : 'border-[#047857] bg-[#047857] text-white'}`}>OK</span>
        <span className={`${opcion} ${malo ? 'border-[#dc2626] bg-[#dc2626] text-white' : 'border-e-linea text-e-tenue'}`}>Malo</span>
        <span className={`${opcion} border-e-linea text-e-tenue`}>N/A</span>
      </div>
      {foto && <p className="mt-2 flex items-center justify-center gap-1.5 rounded-lg border border-dashed border-[#ef4444] py-1.5 text-[11px] font-semibold text-e-mal"><IconoErp tipo="camara" clase="size-3.5" />{foto}</p>}
    </div>
  )
}

/** Paso de «Mi jornada»: número (o visto bueno), nombre, detalle y estado. */
export function PasoJornada({ numero, titulo, nota, estado, tono, hecho, actual }: { numero: number; titulo: string; nota?: string; estado: string; tono: Tono; hecho?: boolean; actual?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 border-e-linea px-2.5 py-2.5 not-last:border-b">
      <span className={`grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-bold ${hecho ? 'bg-[#047857] text-white' : actual ? 'bg-erp text-erp-tinta' : 'bg-e-hondo text-e-tenue'}`}>{hecho ? <IconoErp tipo="check" clase="size-3.5" /> : numero}</span>
      <div className="min-w-0 flex-1"><strong className="block text-xs leading-snug">{titulo}</strong>{nota && <small className="block text-[10px] leading-snug text-e-tenue">{nota}</small>}</div>
      <Estado tono={tono}>{estado}</Estado>
    </div>
  )
}
