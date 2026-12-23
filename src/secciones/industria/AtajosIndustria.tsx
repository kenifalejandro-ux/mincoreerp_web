import type { ComponentProps } from 'react'
import Icono from '../../global/Icono'
import { numero } from './estilos'

export default function AtajosIndustria({ etiqueta, enlaces, clase = '' }: { etiqueta: string; enlaces: readonly { id: string; nombre: string; icono: ComponentProps<typeof Icono>['tipo'] }[]; clase?: string }) {
  return <nav aria-label={etiqueta} className={`${clase} grid gap-3 min-[421px]:grid-cols-2 min-[941px]:grid-cols-4`}>
    {enlaces.map(({ id, nombre, icono }, i) => <a key={id} href={`#${id}`} className="flex items-center gap-2.5 rounded-[10px] border border-[#dbdfd5] bg-lima px-[18px] py-4 text-sm leading-[1.25] hover:border-lima"><span className="font-mono text-[11px] text-[#54605a]">{numero(i)}</span><Icono tipo={icono} clase="size-[18px] shrink-0" /><b className="mr-auto">{nombre}</b><Icono tipo="diagonal" clase="size-[18px] shrink-0" /></a>)}
  </nav>
}
