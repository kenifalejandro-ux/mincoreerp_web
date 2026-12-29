// src/secciones/erp/Ventana.tsx
// La pantalla del ERP en computadora (cabecera, menú lateral y contenido) y la misma dentro de una tablet.
import type { ReactNode } from 'react'
import IconoErp, { type TipoIconoErp } from './IconoErp'

export type OpcionMenu = [icono: TipoIconoErp, texto: string]
type Datos = { children: ReactNode; aviso?: string; tema?: 'claro' | 'oscuro'; menu?: OpcionMenu[]; activa?: number; clase?: string; cuerpo?: string }

export const logoMincore = '/maqueta/2f6c7ab627-logo-mincore.png'

function Contenido({ children, aviso, menu, activa = 0, cuerpo = 'p-3 @min-[440px]:p-4' }: Datos) {
  return (
    <>
      <div className="flex items-center gap-2.5 border-b border-lima bg-oscuro px-3 py-2 text-white @min-[440px]:px-4">
        <img src={logoMincore} alt="" loading="lazy" className="size-6 object-contain" />
        <span className="leading-tight"><strong className="block text-xs">Mincore ERP</strong><small className="hidden text-[9px] tracking-[.08em] text-[#94a3b8] uppercase @min-[440px]:block">Sistema de gestión</small></span>
        {aviso && <span className="ml-auto text-right text-[10px] text-[#94a3b8]">{aviso}</span>}
        <span aria-hidden="true" className={`grid size-6 place-items-center rounded-md border border-[#334155] bg-[#1e293b] text-lima ${aviso ? '' : 'ml-auto'}`}><IconoErp tipo="usuario" clase="size-3.5" /></span>
      </div>
      <div className="flex min-w-0">
        {menu && (
          <div aria-hidden="true" className="hidden w-[136px] shrink-0 border-l-2 border-erp bg-[#192526] py-3 @min-[540px]:block">
            <p className="mb-2 px-3 text-[9px] font-bold tracking-[.08em] text-[#94a3b8] uppercase">Módulos</p>
            {menu.map(([icono, texto], i) => <span key={texto} className={`flex items-center gap-2 px-3 py-2 text-[11px] ${i === activa ? 'bg-erp font-bold text-erp-tinta' : 'text-[#94a3b8]'}`}><IconoErp tipo={icono} clase="size-3.5" />{texto}</span>)}
          </div>
        )}
        <div className={`min-w-0 flex-1 bg-e-fondo ${cuerpo}`}>{children}</div>
      </div>
    </>
  )
}

export default function Ventana(datos: Datos) {
  const { tema = 'claro', clase = '' } = datos
  return <div className={`erp-${tema} @container min-w-0 overflow-hidden rounded-xl border border-[#334155] bg-e-fondo text-left font-sans shadow-[0_24px_50px_-20px_rgb(2_6_8/.45)] ${clase}`}><Contenido {...datos} /></div>
}

export function Tablet(datos: Datos) {
  const { tema = 'claro', clase = '' } = datos
  return (
    <div className={`relative min-w-0 rounded-[26px] bg-linear-to-br from-[#94a3b8] via-[#1e293b] to-[#64748b] p-[2.5px] shadow-[0_34px_60px_-20px_rgb(2_6_8/.6)] ${clase}`}>
      <i aria-hidden="true" className="absolute -top-0.5 right-12 h-[3px] w-10 rounded-full bg-[#94a3b8]" />
      <div className="relative rounded-[23.5px] bg-[#04080a] p-3">
        <i aria-hidden="true" className="absolute top-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-[#475569]" />
        <div className={`erp-${tema} @container min-w-0 overflow-hidden rounded-[13px] bg-e-fondo text-left font-sans`}><Contenido {...datos} /></div>
      </div>
    </div>
  )
}
