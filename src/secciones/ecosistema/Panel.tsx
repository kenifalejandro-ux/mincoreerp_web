// src/secciones/ecosistema/Panel.tsx
// Pantalla del ERP (encabezado, cuerpo y pie) de los recorridos de las páginas de ecosistema.
import type { ReactNode } from 'react'
import IconoErp, { type TipoIconoErp } from '../erp/IconoErp'
import Ventana from '../erp/Ventana'

export default function Panel({ cabecera, pie, icono, children }: { cabecera: string[]; pie: string[]; icono?: TipoIconoErp; children: ReactNode }) {
  return (
    <figure className="m-0 min-w-0">
      <Ventana aviso={cabecera[1]}>
        <figcaption className="mb-3 flex items-center gap-2 text-[17px] leading-tight font-bold tracking-[-.02em]">{icono && <IconoErp tipo={icono} clase="size-5 text-e-lima" />}{cabecera[0]}</figcaption>
        {children}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-e-linea pt-2.5 text-[11px] text-e-tenue"><span>{pie[0]}</span><strong className="font-semibold text-e-lima">{pie[1]}</strong></div>
      </Ventana>
    </figure>
  )
}
