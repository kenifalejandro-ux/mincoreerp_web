// src/secciones/ecosistema/Pantalla.tsx
// Pantalla pequeña del ERP (cabecera, contenido y pie) de las filas de «experiencia» y gestión documental.
import type { ReactNode } from 'react'
import Ventana from '../erp/Ventana'

export default function Pantalla({ cabecera, pie, children }: { cabecera: string[]; pie: string[]; children: ReactNode }) {
  return (
    <figure className="m-0 w-full min-w-0 min-[621px]:max-w-[390px] min-[1120px]:max-w-none">
      <Ventana>
        <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-x-2"><strong className="text-sm">{cabecera[0]}</strong><span className="text-[10px] text-e-tenue">{cabecera[1]}</span></div>
        {children}
        <div className="mt-2.5 flex flex-wrap justify-between gap-x-2 text-[10px] text-e-tenue"><span>{pie[0]}</span><b className="font-semibold">{pie[1]}</b></div>
      </Ventana>
    </figure>
  )
}
