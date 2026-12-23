// src/secciones/mantenimiento/Experiencia.tsx
// «La información se registra donde ocurre el trabajo»: foto con radar y cinco pantallas de campo.
import type { ReactNode } from 'react'
import { experiencia as d } from '../../contenido/MantenimientoSecciones'
import Etiqueta from '../Etiqueta'
import Pantalla from '../ecosistema/Pantalla'
import { Riel } from '../ecosistema/Lectura'
import { Radar } from './iconos'

const mono = 'font-mono'
const sep = 'border-b border-[#edf0ea]'

function Checklist() {
  const t = d.pantallas.checklist
  return (
    <Pantalla cabecera={t.cabecera} pie={t.pie}>
      <div className="mt-3 flex items-center justify-between gap-2"><strong className="text-xs tracking-[-.025em]">{t.titulo[0]}</strong><span className={`${mono} text-[8px] text-[#7e8b7e]`}>{t.titulo[1]}</span></div>
      <div className="mt-2 mb-1.5 h-1 bg-[#edf0e9]"><i className="block h-full bg-[#a9c12a]" style={{ width: `${t.avance}%` }} /></div>
      {t.filas.map(([n, e, aviso]) => (
        <div key={n} className={`grid grid-cols-[17px_minmax(0,1fr)_auto] items-center gap-[7px] py-2 text-[8px] ${sep}`}>
          <i className={`grid size-[15px] place-items-center rounded-full text-[9px] not-italic ${aviso ? 'bg-[#fbefe6] text-[#b16b47]' : 'bg-[#eef3e5] text-[#64804c]'}`}>{aviso ? '!' : '✓'}</i><span>{n}</span><b className={`${mono} text-[7px] font-normal ${aviso ? 'text-[#b16b47]' : 'text-[#738174]'}`}>{e}</b>
        </div>
      ))}
    </Pantalla>
  )
}

function Riesgo() {
  const t = d.pantallas.riesgo
  const tono: Record<string, string> = { '': 'bg-[#e7eadf]', mid: 'bg-[#d7d99d]', high: 'bg-[#d79b73]' }
  const puntos = ['bg-[#9eae65]', 'bg-[#c79b57]', 'bg-[#bf7b5a]']
  return (
    <Pantalla cabecera={t.cabecera} pie={t.pie}>
      <div className="my-[11px] flex justify-between gap-2 text-[8px] text-[#5e6b60]"><strong>{t.titulo[0]}</strong><span className={`${mono} text-[7px] text-[#899489]`}>{t.titulo[1]}</span></div>
      <div className="mx-auto mb-3 grid w-[105px] grid-cols-3 gap-1">{t.matriz.map((m, i) => <i key={i} className={`h-[19px] ${tono[m]}`} />)}</div>
      <div className="grid gap-[5px] text-[8px] text-[#68756a]">{t.lineas.map((l, i) => <span key={l} className="flex items-center gap-[7px]"><i className={`size-[5px] rounded-full ${puntos[i]}`} />{l}</span>)}</div>
    </Pantalla>
  )
}

function Trabajo() {
  const t = d.pantallas.trabajo
  const marca: Record<string, string> = { done: 'border-[#a8bb84] bg-[#eef3e5] text-[#637b48]', current: 'border-[#d6db9b] bg-[#f4f5df] text-[#77813d]', '': 'border-[#d7dfd5] text-[#8a9689]' }
  return (
    <Pantalla cabecera={t.cabecera} pie={t.pie}>
      <div className="my-3 mb-2 flex items-center justify-between gap-2"><div className="grid gap-1"><small className={`${mono} text-[7px] text-[#829082]`}>{t.orden[0]}</small><strong className="text-[10px] text-[#27352c]">{t.orden[1]}</strong></div><em className={`bg-[#f2f4e8] px-1.5 py-[5px] ${mono} text-[7px] text-[#748344] not-italic`}>{t.orden[2]}</em></div>
      {t.tareas.map(([i, n, e, k]) => (
        <div key={n} className="grid grid-cols-[16px_minmax(0,1fr)_auto] items-center gap-[7px] border-t border-[#e8ece5] py-2 text-[8px] text-[#5c695f]">
          <i className={`grid size-[15px] place-items-center rounded-full border ${mono} text-[7px] not-italic ${marca[k]}`}>{i}</i><span>{n}</span><b className={`${mono} text-[7px] font-normal text-[#859084]`}>{e}</b>
        </div>
      ))}
    </Pantalla>
  )
}

function Preventivo() {
  const t = d.pantallas.preventivo
  const linea: Record<string, string> = { '': 'bg-[#dce7ca]', soon: 'bg-[#ece1bc]', overdue: 'bg-[#efd4c9]' }
  const borde: Record<string, string> = { '': 'border-[#9cb367]', soon: 'border-[#c8ad5f]', overdue: 'border-[#c17a62]' }
  const celda: Record<string, string> = { '': 'bg-[#f0f2ed]', scheduled: 'bg-[#bdcc8b]', soon: 'bg-[#e5d28d]', overdue: 'bg-[#d7a18c]' }
  return (
    <Pantalla cabecera={t.cabecera} pie={t.pie}>
      <div className="mt-3.5 mb-3 grid grid-cols-3 gap-2">{t.niveles.map(([n, e, k]) => <div key={n} className={`grid gap-[5px] border-t-2 bg-[#f8faf5] px-[7px] pt-2 pb-1.5 ${borde[k]}`}><b className="text-[11px] text-[#334237]">{n}</b><span className="text-[7px] text-[#6c7a6c]">{e}</span><i className={`h-[3px] w-full ${linea[k]}`} /></div>)}</div>
      <div className="grid grid-cols-7 gap-1 border-t border-[#e7ece5] pt-2">{t.dias.map((x, i) => <span key={i} className={`${mono} text-center text-[7px] text-[#7b887b]`}>{x}</span>)}{t.celdas.map((c, i) => <i key={i} className={`h-[9px] ${celda[c]}`} />)}</div>
    </Pantalla>
  )
}

function Movil() {
  const t = d.pantallas.movil
  return (
    <figure aria-label={t.aria} className="m-0 flex min-h-[195px] items-center justify-center rounded-[5px] bg-[#e9ede5] min-[621px]:max-w-[390px] min-[1120px]:max-w-none">
      <div className="relative w-[119px] rounded-[15px] border-2 border-[#718078] bg-[#172426] px-2 pt-2.5 pb-[9px] shadow-[0_9px_22px_rgb(0_0_0/.13)]">
        <div className="absolute top-1 left-[calc(50%-19px)] h-[5px] w-[38px] rounded-[5px] bg-[#52635c]" />
        <div className={`mt-2 grid gap-[3px] ${mono} text-[6px] text-[#dce6d8]`}><span>{t.cabecera[0]}</span><b className="font-normal text-lima">{t.cabecera[1]}</b></div>
        <div className="my-[15px] mb-[9px] grid justify-items-center gap-[3px] border-y border-[#42534b] px-0.5 py-2 text-[#edf2e9]"><span className="grid size-6 place-items-center rounded-full border border-[#92a078] text-[15px] text-lima">{t.sinSenal[0]}</span><strong className="text-[9px]">{t.sinSenal[1]}</strong><small className="text-[6px] text-[#a9b7aa]">{t.sinSenal[2]}</small></div>
        {t.acciones.map(([i, n]) => <div key={n} className="flex items-center gap-1.5 px-px py-[5px] text-[6px] text-[#d4dfd2]"><i className="text-lima not-italic">{i}</i><span>{n}</span></div>)}
        <div className={`mt-2 border-t border-[#42534b] pt-[7px] text-center ${mono} text-[6px] text-[#c5d0c2]`}>{t.pie}</div>
      </div>
    </figure>
  )
}

const pantallas: ReactNode[] = [<Checklist key="c" />, <Riesgo key="r" />, <Trabajo key="t" />, <Preventivo key="p" />, <Movil key="m" />]

export default function Experiencia() {
  const f = d.foto
  return (
    <section id="experiencia" aria-labelledby="experiencia-titulo" className="scroll-mt-24 bg-[#fafaf6] px-margen py-[clamp(64px,7vw,108px)]">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-[clamp(36px,4.25vw,62px)] grid items-start gap-6 min-[900px]:grid-cols-2 min-[900px]:gap-[clamp(50px,6.5vw,100px)]">
          <div><Etiqueta>{d.etiqueta}</Etiqueta><h2 id="experiencia-titulo" className="mt-3.5 max-w-[825px] text-[clamp(36px,4.2vw,62px)] leading-[1.02] font-bold tracking-[-.064em] text-balance">{d.titulo} <em className="text-[#535f17] not-italic">{d.acento}</em></h2></div>
          <p className="max-w-[575px] text-[clamp(14px,1.2vw,17px)] leading-[1.75] text-[#4d5c55] min-[900px]:pt-[22px]">{d.entrada}</p>
        </div>
        <div className="grid items-start gap-6 min-[900px]:grid-cols-[minmax(0,.85fr)_clamp(50px,6.5vw,100px)_minmax(0,1.15fr)] min-[900px]:gap-0">
          <aside className="min-w-0 min-[900px]:sticky min-[900px]:top-[152px]">
            <figure className="relative m-0 min-h-[340px] overflow-hidden rounded-lg bg-[#172322] max-[620px]:min-h-0 min-[900px]:min-h-0 after:pointer-events-none after:absolute after:inset-x-0 after:top-[40%] after:bottom-0 after:bg-[linear-gradient(0deg,rgb(8_19_20/.82),transparent)] after:content-['']">
              <img src={f.src} alt={f.alt} loading="lazy" className="block h-[320px] w-full object-cover object-[38%_center] [filter:saturate(.78)_contrast(1.02)] min-[621px]:h-[390px] min-[900px]:h-[clamp(180px,calc(100dvh-282px),390px)]" />
              <div className={`absolute inset-x-4 top-[15px] z-2 flex justify-between gap-3 ${mono} text-[8px] tracking-[.1em] text-white [text-shadow:0_1px_8px_#000]`}><span>{f.arriba[0]}</span><span className="text-lima">{f.arriba[1]}</span></div>
              <div aria-label={f.radar[2]} className="absolute right-3.5 bottom-12 z-3 w-[136px] border border-white/20 bg-[rgb(13_27_29/.92)] px-2.5 pt-[9px] pb-[7px] shadow-[0_10px_30px_rgb(0_0_0/.22)] backdrop-blur-sm min-[621px]:w-[172px]">
                <div className={`flex items-center justify-between ${mono} text-[7px] tracking-[.08em] text-[#dfe8da]`}><span>{f.radar[0]}</span><i className="size-[5px] rounded-full bg-lima shadow-[0_0_8px_#ddf500]" /></div>
                <Radar etiqueta="Radar visual ilustrativo con referencias de equipos y áreas" className="mt-0.5 block h-24 w-full min-[621px]:h-[127px]" />
                <div className={`border-t border-white/15 pt-[5px] text-center ${mono} text-[6px] tracking-[.06em] text-[#aab8ad]`}>{f.radar[1]}</div>
              </div>
              <figcaption className={`absolute inset-x-[17px] bottom-4 z-2 flex justify-between gap-3 ${mono} text-[8px] tracking-[.1em] text-white`}><span>{f.abajo[0]}</span><span>{f.abajo[1]}</span></figcaption>
            </figure>
            <div className="mt-[13px] grid gap-[5px] border-t border-[#cbd4c9] pt-3.5 min-[621px]:grid-cols-[1fr_1.4fr] min-[621px]:gap-3.5"><span className={`${mono} text-[10px] leading-[1.6] tracking-[.09em] text-[#536252]`}>{d.nota[0]}</span><p className="text-xs leading-[1.65] text-[#4d5c55]">{d.nota[1]}</p></div>
          </aside>
          <Riel />
          <div className="min-w-0 border-t border-[#bdc9bb]">
            {d.filas.map((x, i) => (
              <article key={x.indice} className="grid items-center gap-[clamp(18px,2.8vw,36px)] border-b border-[#d3dbd0] py-5 last:border-b-0 min-[621px]:grid-cols-[minmax(0,1fr)_minmax(205px,1fr)] min-[900px]:grid-cols-1 min-[1120px]:grid-cols-[minmax(0,1fr)_minmax(205px,.9fr)]">
                <div className="min-w-0"><span className={`${mono} text-[9px] tracking-[.11em] text-[#4d5c55]`}>{x.indice}</span><h3 className="mt-[11px] text-[clamp(18px,1.75vw,24px)] leading-[1.2] font-extrabold tracking-[-.045em] text-[#1c2a23]">{x.titulo}</h3><p className="mt-2.5 text-sm leading-[1.6] text-[#4d5c55]">{x.texto}</p><small className={`mt-3 block ${mono} text-[9px] tracking-[.08em] text-[#4d5c55]`}>{x.pie}</small></div>
                {pantallas[i]}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
