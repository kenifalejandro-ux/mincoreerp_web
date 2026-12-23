import type { ComponentProps } from 'react'
import Icono from '../global/Icono'
import Seccion from './Seccion'

export default function ValoresAcerca({ textos }: { textos: { etiqueta: string; titulo: string; entrada?: string; tarjetas: readonly { titulo: string; descripcion: string; icono?: ComponentProps<typeof Icono>['tipo'] }[] } }) {
  return <Seccion etiqueta={textos.etiqueta} titulo={textos.titulo} entrada={textos.entrada} tono="claro">
    <div className="mt-12 grid gap-6 min-[801px]:grid-cols-3">{textos.tarjetas.map(({ titulo, descripcion, icono }) => <article key={titulo} className="rounded-[14px] border border-[#dbdfd5] bg-blanco p-7">
      {icono && <span className="grid size-12 place-items-center rounded-xl bg-lima"><Icono tipo={icono} clase="size-6" /></span>}
      <h3 className={`${icono ? 'mt-5' : 'mt-2'} text-[22px] leading-[1.2] font-semibold tracking-[-.02em]`}>{titulo}</h3>
      <p className="mt-3.5 text-[17px] leading-[1.7] text-[#3a4441]">{descripcion}</p>
    </article>)}</div>
  </Seccion>
}
