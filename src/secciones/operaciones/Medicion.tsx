// src/secciones/operaciones/Medicion.tsx
// «Qué medir. Cuándo intervenir.»: indicadores y matriz de control con filtros por tema.
import { useState } from 'react'
import Icono from '../../global/Icono'
import { medicion as m } from '../../contenido/OperacionesSecciones'
import Etiqueta from '../Etiqueta'
import { ListaRegla } from './Dividida'

const celda = 'border-t border-[#e7ece5] px-[15px] py-2.5 align-top text-[13px] leading-[1.46]'

export default function Medicion() {
  const [filtro, setFiltro] = useState('all')
  const filas = m.filas.filter(([grupo]) => filtro === 'all' || grupo === filtro)
  return (
    <section id="medicion" aria-labelledby="medicion-titulo" className="scroll-mt-24 bg-oscuro px-margen py-[clamp(62px,8vw,112px)] text-white">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid items-start gap-[clamp(26px,7vw,110px)] min-[701px]:grid-cols-[.85fr_1.15fr]">
          <div>
            <Etiqueta tono="oscuro">{m.etiqueta}</Etiqueta>
            <h2 id="medicion-titulo" className="mt-4 max-w-[850px] text-[clamp(37px,11vw,55px)] leading-[.98] font-semibold tracking-[-.07em] min-[701px]:text-[clamp(38px,5.4vw,70px)]">{m.titulo} <em className="text-lima not-italic">{m.acento}</em></h2>
            <p className="mt-[19px] max-w-[465px] text-[clamp(14px,1.45vw,17px)] leading-[1.68] text-[#c2d0c7]">{m.entrada}</p>
          </div>
          <ListaRegla items={m.indicadores} oscuro etiqueta="Indicadores operativos" />
        </div>
        <details open className="group mt-[29px] border-y border-[#465a50]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 after:font-mono after:text-[22px] after:text-lima after:content-['+'] group-open:after:content-['−'] [&::-webkit-details-marker]:hidden">
            <span>
              <small className="mb-1 block font-mono text-[9px] tracking-[.1em] text-[#c2d0c7] uppercase">{m.matriz.etiqueta}</small>
              <strong className="text-[clamp(17px,2.2vw,24px)] tracking-[-.035em]">{m.matriz.titulo}</strong>
            </span>
          </summary>
          <div className="bg-[#f7f8f3] px-3 pt-1 pb-2.5 text-oscuro">
            <div role="group" aria-label="Filtrar controles" className="flex flex-wrap items-center gap-[5px] px-[3px] py-2">
              {m.filtros.map(([clave, texto]) => (
                <button key={clave} type="button" aria-pressed={filtro === clave} onClick={() => setFiltro(clave)}
                  className="cursor-pointer rounded-full border border-[#d8ded2] px-[9px] py-1.5 text-[11px] font-extrabold hover:border-[#778621] aria-pressed:border-oscuro aria-pressed:bg-oscuro aria-pressed:text-white">{texto}</button>
              ))}
            </div>
            <p role="status" className="sr-only">{filas.length} controles visibles.</p>
            <div tabIndex={0} role="region" aria-label={m.matriz.aria} className="overflow-auto focus-visible:outline-offset-[-3px]">
              <table className="w-full min-w-[525px] border-collapse text-left">
                <thead><tr>{m.matriz.columnas.map((c) => <th key={c} scope="col" className="bg-[#e8eddf] px-[15px] py-[11px] font-mono text-[10px] font-normal tracking-[.08em] text-[#465347] uppercase">{c}</th>)}</tr></thead>
                <tbody>
                  {filas.map(([, donde, detecta, cuando, bloquea]) => (
                    <tr key={donde} className="even:bg-[#fbfcf9]">
                      <th scope="row" className={`${celda} font-bold`}>{donde}</th>
                      <td className={`${celda} text-[#47544b]`}>{detecta}</td>
                      <td className={`${celda} text-[#47544b]`}>{bloquea ? <span className="inline-block rounded-[4px] bg-[#faead0] px-[5px] py-0.5 text-[#70471b]">{cuando}</span> : cuando}</td>                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </details>
        <p className="mt-[22px] flex items-start gap-2.5 text-[13px] leading-[1.6] text-[#d3ddd5]">
          <Icono tipo="check" clase="size-[21px] shrink-0 rounded-full bg-lima p-[3px] text-oscuro" />
          <span><strong className="text-[#d3ddd5]">{m.nota.negrita}</strong> {m.nota.texto}</span>
        </p>
      </div>
    </section>
  )
}
