// src/secciones/ecosistema/Panel.tsx
// Panel ilustrativo (encabezado, cuerpo y pie) de los recorridos de las páginas de ecosistema.
import type { ReactNode } from 'react'

const mono = 'font-mono'

export default function Panel({ cabecera, pie, icono, children }: { cabecera: string[]; pie: string[]; icono?: ReactNode; children: ReactNode }) {
  return (
    <figure className="m-0 block min-w-0 overflow-hidden rounded-lg border border-[#d5ded2] bg-[#eef2e9] shadow-[0_8px_24px_rgb(13_23_25/.08)]">
      <figcaption className="flex min-h-12 flex-wrap items-center justify-between gap-x-3.5 gap-y-2 border-b border-[#dfe6dc] bg-[#f3f6ef] px-[11px] py-[11px] text-[#26352b] min-[621px]:px-[15px]">
        <strong className="flex items-center gap-2 text-sm leading-[1.4] text-[#24342a]">{icono}{cabecera[0]}</strong>
        <span className={`${mono} text-right text-xs leading-[1.4] tracking-[.06em] text-[#4d5c55] uppercase`}>{cabecera[1]}</span>
      </figcaption>
      <div className="min-w-0 bg-white p-[11px] min-[621px]:p-[15px]">{children}</div>
      <div className={`flex min-h-[38px] flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border-t border-[#dfe6dc] bg-[#f3f6ef] px-[11px] py-[9px] ${mono} text-xs leading-[1.45] tracking-[.045em] text-[#4d5c55] uppercase min-[621px]:px-[15px]`}>
        <span>{pie[0]}</span><strong className="font-medium text-[#535f17] normal-case">{pie[1]}</strong>
      </div>
    </figure>
  )
}
