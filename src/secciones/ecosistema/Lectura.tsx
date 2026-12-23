// src/secciones/ecosistema/Lectura.tsx
// Esquema de lectura de las páginas de ecosistema (Proveedores, Mantenimiento, SSOMA):
// título a la izquierda (fijo al hacer scroll), riel punteado al centro y contenido a la derecha.
import type { ReactNode } from 'react'
import Etiqueta from '../Etiqueta'

export type TonoLectura = 'claro' | 'crema' | 'papel' | 'oscuro'

const fondos: Record<TonoLectura, string> = { claro: 'bg-white', crema: 'bg-[#f0f0e9]', papel: 'bg-[#fafaf6]', oscuro: 'bg-[#132022] text-white' }

export const rejilla = 'min-[900px]:grid min-[900px]:grid-cols-[minmax(0,.78fr)_clamp(50px,6.5vw,100px)_minmax(0,1.22fr)] min-[900px]:items-start'

export function Riel({ oscuro }: { oscuro?: boolean }) {
  return (
    <div aria-hidden="true" className="hidden w-1 self-stretch justify-self-center bg-[repeating-linear-gradient(#89958d_0_2px,transparent_2px_6px)] bg-size-[2px_100%] bg-center bg-no-repeat min-[900px]:block">
      <i className={`sticky top-[152px] block h-[min(132px,100%)] ${oscuro ? 'bg-lima' : 'bg-oscuro'}`} />
    </div>
  )
}

export function Titulo({ id, etiqueta, titulo, acento, entrada, oscuro }: { id: string; etiqueta: string; titulo: string; acento?: string; entrada?: ReactNode; oscuro?: boolean }) {
  return (
    <>
      <Etiqueta tono={oscuro ? 'oscuro' : 'normal'}>{etiqueta}</Etiqueta>
      <h2 id={id} className="mt-3.5 max-w-[825px] text-[clamp(36px,4.2vw,62px)] leading-[1.02] font-bold tracking-[-.064em] text-balance">
        {titulo}{acento && <> <em className={`not-italic ${oscuro ? 'text-lima' : 'text-[#535f17]'}`}>{acento}</em></>}
      </h2>
      {entrada && <p className={`mt-5 max-w-[620px] text-[clamp(14px,1.2vw,17px)] leading-[1.75] ${oscuro ? 'text-[#c5cfca]' : 'text-[#4d5c55]'}`}>{entrada}</p>}
    </>
  )
}

export default function Lectura({ id, tono = 'claro', etiqueta, titulo, acento, entrada, aside, children, arriba, previo }: {
  id: string; tono?: TonoLectura; etiqueta: string; titulo: string; acento?: string; entrada?: ReactNode; aside?: ReactNode; children: ReactNode; arriba?: boolean; previo?: ReactNode
}) {
  const oscuro = tono === 'oscuro'
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={`scroll-mt-24 px-margen ${arriba ? 'pt-[clamp(46px,5.5vw,84px)] pb-[clamp(64px,7vw,108px)]' : 'py-[clamp(64px,7vw,108px)]'} ${fondos[tono]}`}>
      <div className="mx-auto max-w-[1320px]">{previo}</div>
      <div className={`mx-auto max-w-[1320px] ${rejilla} max-[899px]:grid max-[899px]:gap-6`}>
        <div className="min-w-0 min-[900px]:sticky min-[900px]:top-[152px]">
          <Titulo id={`${id}-titulo`} etiqueta={etiqueta} titulo={titulo} acento={acento} entrada={entrada} oscuro={oscuro} />
          {aside}
        </div>
        <Riel oscuro={oscuro} />
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}
