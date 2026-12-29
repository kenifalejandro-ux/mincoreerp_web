// src/secciones/erp/Celular.tsx
// El único celular de la web: marco metálico, isla, barra de estado y la pantalla del ERP dentro.
import type { ReactNode } from 'react'
import IconoErp from './IconoErp'

const boton = 'absolute w-[3px] rounded-full bg-linear-to-b from-[#64748b] via-[#94a3b8] to-[#475569]'

function BarraEstado({ hora, sinSenal }: { hora: string; sinSenal: boolean }) {
  return (
    <div aria-hidden="true" className="flex h-9 shrink-0 items-center justify-between bg-oscuro px-5 pt-1 text-white">
      <span className="text-[11px] font-bold tabular-nums">{hora}</span>
      <span className="flex items-center gap-1">
        {sinSenal ? <IconoErp tipo="sinSenal" clase="size-3 text-[#fcd34d]" /> : <>
          <svg viewBox="0 0 16 12" className="h-2.5 w-3.5" fill="currentColor"><rect y="8" width="3" height="4" rx=".8" /><rect x="4.3" y="5.5" width="3" height="6.5" rx=".8" /><rect x="8.6" y="3" width="3" height="9" rx=".8" /><rect x="12.9" width="3" height="12" rx=".8" /></svg>
          <IconoErp tipo="senal" clase="size-3" /></>}
        <svg viewBox="0 0 24 12" className="h-2.5 w-5" fill="none"><rect x=".6" y=".6" width="20" height="10.8" rx="3" stroke="currentColor" strokeOpacity=".5" strokeWidth="1.2" /><rect x="2.4" y="2.4" width="13" height="7.2" rx="1.5" fill="currentColor" /><path d="M22.2 4v4" stroke="currentColor" strokeOpacity=".5" strokeWidth="1.6" strokeLinecap="round" /></svg>
      </span>
    </div>
  )
}

export default function Celular({ children, tema = 'claro', hora = '06:42', sinSenal = false, clase = '' }: {
  children: ReactNode; tema?: 'claro' | 'oscuro'; hora?: string; sinSenal?: boolean; clase?: string
}) {
  return (
    <div className={`relative mx-auto w-full max-w-[300px] ${clase}`}>
      <i aria-hidden="true" className={`${boton} top-[92px] -left-0.5 h-6`} /><i aria-hidden="true" className={`${boton} top-[132px] -left-0.5 h-11`} /><i aria-hidden="true" className={`${boton} top-[184px] -left-0.5 h-11`} /><i aria-hidden="true" className={`${boton} top-[148px] -right-0.5 h-16`} />
      <div className="relative rounded-[46px] bg-linear-to-br from-[#94a3b8] via-[#1e293b] to-[#64748b] p-[2.5px] shadow-[0_34px_60px_-18px_rgb(2_6_8/.6),0_10px_22px_-10px_rgb(2_6_8/.45)]">
        <div className="rounded-[43.5px] bg-[#04080a] p-[7px]">
          <div className={`erp-${tema} relative flex flex-col overflow-hidden rounded-[36px] bg-e-fondo text-left font-sans`}>
            <BarraEstado hora={hora} sinSenal={sinSenal} />
            <span aria-hidden="true" className="absolute top-2 left-1/2 flex h-[19px] w-[74px] -translate-x-1/2 items-center justify-end rounded-full bg-black pr-1.5"><i className="size-2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#475569,#0f172a_60%)]" /></span>
            {children}
            <div aria-hidden="true" className="grid h-5 shrink-0 place-items-center bg-e-papel"><i className="h-1 w-24 rounded-full bg-e-texto/35" /></div>
          </div>
        </div>
      </div>
    </div>
  )
}
