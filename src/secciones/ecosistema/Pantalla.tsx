// src/secciones/ecosistema/Pantalla.tsx
// Pantalla ilustrativa pequeña (cabecera, contenido y pie) de las filas de «experiencia» y gestión documental.
import type { ReactNode } from 'react'

const mono = 'font-mono'
const pantalla = 'w-full min-w-0 rounded-[5px] border border-[#cbd5ca] bg-white p-3 text-[#25332a] shadow-[0_10px_25px_rgb(18_35_26/.055)] min-[621px]:max-w-[390px] min-[1120px]:max-w-none'

export default function Pantalla({ cabecera, pie, children }: { cabecera: string[]; pie: string[]; children: ReactNode }) {
  return (
    <figure className={`m-0 ${pantalla}`}>
      <div className={`flex justify-between gap-2 border-b border-[#e5eae3] pb-[9px] ${mono} text-[7px] tracking-[.06em] text-[#849084]`}><span>{cabecera[0]}</span><b className="font-normal text-[#758172]">{cabecera[1]}</b></div>
      {children}
      <div className={`flex justify-between gap-2 pt-2.5 ${mono} text-[7px] text-[#899489]`}><span>{pie[0]}</span><b className="font-normal text-[#667466]">{pie[1]}</b></div>
    </figure>
  )
}
