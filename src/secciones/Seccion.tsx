// src/secciones/Seccion.tsx
import type { ReactNode } from 'react'
import BarraCentral, { type SuperficieEje } from '../global/BarraCentral'
import Etiqueta from './Etiqueta'
export default function Seccion({ etiqueta, titulo, segundaLinea, entrada, id, tono = 'blanco', disposicion = 'normal', bajoTitulo, children, eje, familia = 'editorial', inversa, colorAcento }: {
  segundaLinea?: string;
  etiqueta?: string; titulo?: ReactNode; entrada?: string; id?: string; tono?: SuperficieEje; disposicion?: 'normal' | 'dos' | 'fijo'; bajoTitulo?: ReactNode; children: ReactNode;
  eje?: boolean | 'lateral'; familia?: 'editorial' | 'inicio' | 'ecosistema'; inversa?: boolean; colorAcento?: string;
}) {
  const fondo = { blanco: 'bg-blanco', claro: 'bg-fondo-claro', oscuro: 'bg-oscuro text-blanco', lima: 'bg-lima', neutral: 'bg-[#f9f9f9]' }[tono]
  const tituloClase = { editorial: 'mt-4 text-[clamp(34px,4.4vw,60px)] leading-[1.04] font-semibold tracking-[-.04em]', inicio: 'mt-[26px] text-[clamp(43px,6vw,84px)] leading-[.98] font-medium tracking-[-.065em]', ecosistema: 'mt-4 text-[clamp(34px,4.8vw,68px)] leading-[1.02] font-bold tracking-[-.055em]' }[familia]
  return <section id={id} className={`relative isolate scroll-mt-24 px-margen ${familia === 'inicio' ? 'py-16 min-[901px]:py-[90px]' : 'py-[clamp(56px,6vw,100px)]'} ${fondo}`}>
    {eje === true && <BarraCentral superficie={tono} portada={familia === 'inicio'} />}
    <div className={`relative mx-auto ${familia === 'inicio' ? '' : 'max-w-[1320px]'} ${eje ? 'z-2' : ''} ${eje === 'lateral' ? 'min-[721px]:pl-11' : ''} ${disposicion !== 'normal' ? `grid items-start gap-[clamp(32px,5vw,80px)] ${familia === 'inicio' ? 'min-[901px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] min-[901px]:gap-12' : 'min-[801px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]'}` : ''}`}>
      {eje === 'lateral' && <BarraCentral lateral superficie={tono} />}
      {(etiqueta || titulo || entrada) && <div className={`min-w-0 ${inversa ? 'min-[901px]:order-1' : ''} ${disposicion === 'fijo' ? 'min-[801px]:sticky min-[801px]:top-24' : ''}`}>
        {etiqueta && <Etiqueta tono={tono === 'oscuro' ? 'oscuro' : tono === 'lima' ? 'lima' : 'normal'}>{etiqueta}</Etiqueta>}
        {titulo && <h2 className={segundaLinea ? 'mt-4 text-[clamp(37px,5vw,70px)] leading-[.99] font-semibold tracking-[-.069em]' : tituloClase}>{titulo}{segundaLinea && <> <br /><em className={`not-italic ${tono === 'oscuro' ? 'text-lima' : colorAcento ?? 'text-[#657269]'}`}>{segundaLinea}</em></>}</h2>}
        {entrada && <p className={`mt-[18px] max-w-[58ch] text-[clamp(16px,1.4vw,19px)] leading-[1.6] ${tono === 'oscuro' ? 'text-blanco/80' : tono === 'lima' ? 'text-oscuro' : 'text-[#54605a]'}`}>{entrada}</p>}
        {bajoTitulo}
      </div>}
      {children}
    </div>
  </section>
}
