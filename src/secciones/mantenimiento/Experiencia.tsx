// src/secciones/mantenimiento/Experiencia.tsx
// «La información se registra donde ocurre el trabajo»: foto con radar y cinco pantallas de campo.
import type { ReactNode } from 'react'
import { experiencia as d } from '../../contenido/MantenimientoSecciones'
import Etiqueta from '../Etiqueta'
import Pantalla from '../ecosistema/Pantalla'
import { Riel } from '../ecosistema/Lectura'
import Celular from '../erp/Celular'
import IconoErp from '../erp/IconoErp'
import MatrizRiesgo from '../erp/MatrizRiesgo'
import { CabeceraApp, CabeceraPasos, PasoJornada, PieMovil, Pregunta } from '../erp/movil'
import { Aviso, Estado, Fila, Placa, Rotulo, suave, Tarjeta, type Tono } from '../erp/piezas'
import { Radar } from './iconos'

const mono = 'font-mono'

const lugar = 'rounded-2xl bg-[#142021] bg-[radial-gradient(circle,#334155_1px,transparent_1px)] bg-size-[16px_16px] px-4 py-7 min-[621px]:max-w-[390px] min-[1120px]:max-w-none'

function Checklist() {
  const t = d.pantallas.checklist
  return (
    <figure className={`m-0 ${lugar}`}>
      <Celular>
        <CabeceraPasos titulo={t.titulo} nota={t.unidad} paso={2} total={4} />
        <div className="grid gap-2 p-3"><strong className="text-sm">{t.seccion}</strong><Pregunta texto={t.preguntas[0]} /><Pregunta texto={t.preguntas[1]} critica={t.critica} malo foto={t.foto} /></div>
        <PieMovil>{t.boton}</PieMovil>
      </Celular>
    </figure>
  )
}

function Riesgo() {
  const t = d.pantallas.riesgo
  return (
    <Pantalla cabecera={t.cabecera} pie={t.pie}>
      <Tarjeta><p className="text-xs font-bold">{t.titulo[0]}</p><p className="mb-2 text-[10px] text-e-tenue">{t.titulo[1]}</p><MatrizRiesgo elegida={t.elegida} /></Tarjeta>
      <Tarjeta clase="mt-2 px-3 py-0.5">{t.lineas.map(([l, n, banda, tono]) => <Fila key={l} titulo={l} marca={n} tono={tono as Tono} derecha={<Estado tono={tono as Tono}>{banda}</Estado>} clase="py-2" />)}</Tarjeta>
    </Pantalla>
  )
}

function Trabajo() {
  const t = d.pantallas.trabajo
  return (
    <figure className={`m-0 ${lugar}`}>
      <Celular hora="10:18">
        <CabeceraApp />
        <div className="grid gap-2 p-3">
          <strong className="text-sm">{t.titulo}</strong>
          <Tarjeta><div className="flex items-center justify-between gap-2"><Placa>{t.orden[0]}</Placa><Estado tono="info">{t.orden[2]}</Estado></div><p className="mt-2 text-xs font-bold">{t.orden[1]}</p><p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-e-tenue"><IconoErp tipo="reloj" clase="size-3.5" />{t.tiempo[0]} <b className="ml-auto text-e-texto tabular-nums">{t.tiempo[1]}</b></p></Tarjeta>
          <Tarjeta><p className="text-xs font-bold">{t.tareasTitulo}</p>{t.tareas.map(([n, hecha]) => <p key={n} className="mt-2 flex items-center gap-2 text-[11px]"><i className={`grid size-4 shrink-0 place-items-center rounded ${hecha ? 'bg-[#4d7c0f] text-white' : 'border border-[#94a3b8]'}`}>{hecha && <IconoErp tipo="check" clase="size-3" />}</i>{n}</p>)}</Tarjeta>
          <Tarjeta><p className="text-xs font-bold">{t.repuestos[0]}</p><p className="mt-1 text-[11px] text-e-tenue">{t.repuestos[1]}</p></Tarjeta>
        </div>
        <PieMovil>{t.boton}</PieMovil>
      </Celular>
    </figure>
  )
}

function Preventivo() {
  const t = d.pantallas.preventivo
  return (
    <Pantalla cabecera={t.cabecera} pie={t.pie}>
      <div className="grid grid-cols-3 gap-1.5">{t.niveles.map(([n, e, tono]) => <Tarjeta key={n} clase="p-2 text-center"><b className="block text-base leading-tight">{n}</b><span className={`mt-1 block rounded-full px-1 py-0.5 text-[9px] leading-tight font-bold ${suave[tono as Tono]}`}>{e}</span></Tarjeta>)}</div>
      <Tarjeta clase="mt-2 p-2.5"><div className="grid grid-cols-7 gap-1">{t.dias.map((x, i) => <span key={i} className="text-center text-[10px] font-bold text-e-tenue">{x}</span>)}{t.celdas.map((c, i) => <i key={i} className={`grid h-6 place-items-center rounded-md text-[10px] not-italic ${c ? `font-bold ${suave[c as Tono]}` : 'bg-e-hondo text-e-tenue'}`}>{i + 1}</i>)}</div></Tarjeta>
    </Pantalla>
  )
}

function Movil() {
  const t = d.pantallas.movil
  return (
    <figure aria-label={t.aria} className={`m-0 ${lugar}`}>
      <Celular sinSenal>
        <CabeceraApp />
        <div className="p-3">
          <Aviso icono="sinSenal">{t.aviso}</Aviso>
          <p className="mt-3 text-[10px] text-e-tenue">{t.fecha}</p><strong className="text-base">{t.saludo}</strong>
          <Rotulo clase="mt-3 mb-1.5">{t.seccion}</Rotulo>
          <Tarjeta clase="">{t.pasos.map(([n, s, e], i) => <PasoJornada key={n} numero={i + 1} titulo={n} nota={s} estado={e} tono={i ? 'neutro' : 'ok'} hecho={!i} actual={i === 1} />)}</Tarjeta>
          <p className="mt-3 text-center"><Estado tono="info">{t.pie}</Estado></p>
        </div>
      </Celular>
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
          <div><Etiqueta>{d.etiqueta}</Etiqueta><h2 id="experiencia-titulo" className="tipo-h2 mt-3.5 max-w-[825px] text-balance">{d.titulo} <em className="text-[#535f17] not-italic">{d.acento}</em></h2></div>
          <p className="tipo-p-chico max-w-[575px] text-[#4d5c55] min-[900px]:pt-[22px]">{d.entrada}</p>
        </div>
        <div className="grid items-start gap-6 min-[900px]:grid-cols-[minmax(0,.85fr)_clamp(50px,6.5vw,100px)_minmax(0,1.15fr)] min-[900px]:gap-0">
          <aside className="min-w-0 min-[900px]:sticky min-[900px]:top-[152px]">
            <figure className="relative m-0 min-h-[340px] overflow-hidden rounded-lg bg-[#172322] max-[620px]:min-h-0 min-[900px]:min-h-0 after:pointer-events-none after:absolute after:inset-x-0 after:top-[40%] after:bottom-0 after:bg-[linear-gradient(0deg,rgb(8_19_20/.82),transparent)] after:content-['']">
              <img src={f.src} alt={f.alt} loading="lazy" className="block h-[320px] w-full object-cover object-[38%_center] [filter:saturate(.78)_contrast(1.02)] min-[621px]:h-[390px] min-[900px]:h-[clamp(180px,calc(100dvh-282px),390px)]" />
              <div className={`absolute inset-x-4 top-[15px] z-2 flex justify-between gap-3 ${mono} text-[8px] tracking-[.1em] text-white [text-shadow:0_1px_8px_#000]`}><span>{f.arriba[0]}</span><span className="text-lima">{f.arriba[1]}</span></div>
              <div aria-label={f.radar[2]} className="absolute right-3.5 bottom-12 z-3 w-[136px] rounded-xl border border-white/20 bg-[rgb(13_23_25/.92)] px-2.5 pt-[9px] pb-[7px] shadow-[0_10px_30px_rgb(0_0_0/.22)] backdrop-blur-sm min-[621px]:w-[172px]">
                <div className={`flex items-center justify-between ${mono} text-[8px] tracking-[.06em] text-[#e2e8f0]`}><span>{f.radar[0]}</span><i className="size-[5px] rounded-full bg-erp shadow-[0_0_8px_#badc1e]" /></div>
                <Radar etiqueta="Radar visual ilustrativo con referencias de equipos y áreas" className="mt-0.5 block h-24 w-full min-[621px]:h-[127px]" />
                <div className={`border-t border-white/15 pt-[5px] text-center ${mono} text-[8px] leading-tight text-[#cbd5e1]`}>{f.radar[1]}</div>
              </div>
              <figcaption className={`absolute inset-x-[17px] bottom-4 z-2 flex justify-between gap-3 ${mono} text-[8px] tracking-[.1em] text-white`}><span>{f.abajo[0]}</span><span>{f.abajo[1]}</span></figcaption>
            </figure>
            <div className="mt-[13px] grid gap-[5px] border-t border-[#cbd4c9] pt-3.5 min-[621px]:grid-cols-[1fr_1.4fr] min-[621px]:gap-3.5"><span className={`${mono} text-[10px] leading-[1.6] tracking-[.09em] text-[#536252]`}>{d.nota[0]}</span><p className="tipo-p-chico text-[#4d5c55]">{d.nota[1]}</p></div>
          </aside>
          <Riel />
          <div className="min-w-0 border-t border-[#bdc9bb]">
            {d.filas.map((x, i) => (
              <article key={x.indice} className="grid items-center gap-[clamp(18px,2.8vw,36px)] border-b border-[#d3dbd0] py-5 last:border-b-0 min-[621px]:grid-cols-[minmax(0,1fr)_minmax(205px,1fr)] min-[900px]:grid-cols-1 min-[1120px]:grid-cols-[minmax(0,1fr)_minmax(205px,.9fr)]">
                <div className="min-w-0"><span className={`${mono} text-[9px] tracking-[.11em] text-[#4d5c55]`}>{x.indice}</span><h3 className="tipo-h3 mt-[11px] text-[#1c2a23]">{x.titulo}</h3><p className="tipo-p-chico mt-2.5 text-[#4d5c55]">{x.texto}</p><small className={`mt-3 block ${mono} text-[9px] tracking-[.08em] text-[#4d5c55]`}>{x.pie}</small></div>
                {pantallas[i]}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
