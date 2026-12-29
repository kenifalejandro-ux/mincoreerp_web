// src/secciones/operaciones/Medicion.tsx
// «Qué medir. Cuándo intervenir.»: indicadores y matriz de control con filtros por tema.
import { useState } from 'react'
import Icono from '../../global/Icono'
import { medicion as m } from '../../contenido/OperacionesSecciones'
import Etiqueta from '../Etiqueta'
import { ListaRegla } from './Dividida'

const celda = 'border-t border-e-linea px-[15px] py-2.5 align-top text-[13px] leading-[1.46]'

export default function Medicion() {
  const [filtro, setFiltro] = useState('all')
  const filas = m.filas.filter(([grupo]) => filtro === 'all' || grupo === filtro)
  return (
    <section id="medicion" aria-labelledby="medicion-titulo" className="scroll-mt-24 bg-oscuro px-margen py-[clamp(62px,8vw,112px)] text-white">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid items-start gap-[clamp(26px,7vw,110px)] min-[701px]:grid-cols-[.85fr_1.15fr]">
          <div>
            <Etiqueta tono="oscuro">{m.etiqueta}</Etiqueta>
            <h2 id="medicion-titulo" className="tipo-h2 mt-4 max-w-[850px]">{m.titulo} <em className="text-lima not-italic">{m.acento}</em></h2>
            <p className="tipo-p-chico mt-[19px] max-w-[465px] text-[#c2d0c7]">{m.entrada}</p>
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
          <div className="erp-claro bg-e-fondo px-3 pt-1 pb-2.5">
            <div role="group" aria-label="Filtrar controles" className="flex flex-wrap items-center gap-[5px] px-[3px] py-2">
              {m.filtros.map(([clave, texto]) => (
                <button key={clave} type="button" aria-pressed={filtro === clave} onClick={() => setFiltro(clave)}
                  className="cursor-pointer rounded-full border border-e-linea bg-e-papel px-[9px] py-1.5 text-[11px] font-extrabold hover:border-e-lima aria-pressed:border-oscuro aria-pressed:bg-oscuro aria-pressed:text-white">{texto}</button>
              ))}
            </div>
            <p role="status" className="sr-only">{filas.length} controles visibles.</p>
            <div tabIndex={0} role="region" aria-label={m.matriz.aria} className="overflow-auto focus-visible:outline-offset-[-3px]">
              <table className="w-full min-w-[525px] border-collapse text-left">
                <thead><tr>{m.matriz.columnas.map((c) => <th key={c} scope="col" className="bg-e-hondo px-[15px] py-[11px] font-mono text-[10px] font-normal tracking-[.08em] text-e-tenue uppercase">{c}</th>)}</tr></thead>
                <tbody>
                  {filas.map(([, donde, detecta, cuando, bloquea]) => (
                    <tr key={donde} className="bg-e-papel even:bg-e-fondo">
                      <th scope="row" className={`${celda} font-bold`}>{donde}</th>
                      <td className={`${celda} text-e-tenue`}>{detecta}</td>
                      <td className={`${celda} text-e-tenue`}>{bloquea ? <span className="inline-block rounded-[4px] bg-e-alerta-suave px-[5px] py-0.5 text-e-alerta">{cuando}</span> : cuando}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </details>
        <p className="tipo-p-chico mt-[22px] flex items-start gap-2.5 text-[#d3ddd5]">
          <Icono tipo="check" clase="size-[21px] shrink-0 rounded-full bg-lima p-[3px] text-oscuro" />
          <span><strong className="text-[#d3ddd5]">{m.nota.negrita}</strong> {m.nota.texto}</span>
        </p>
      </div>
    </section>
  )
}
