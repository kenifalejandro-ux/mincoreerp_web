// src/secciones/proveedores/Documental.tsx
// «Más que guardar archivos: controlar la información»: gestión documental (capacidad prevista).
import { documental as d } from '../../contenido/ProveedoresSecciones'
import Etiqueta from '../Etiqueta'
import Pantalla from '../ecosistema/Pantalla'
import { Riel } from '../ecosistema/Lectura'
import type { TipoIconoErp } from '../erp/IconoErp'
import { Estado, Fila, suave, Tarjeta, type Tono } from '../erp/piezas'
import Ventana from '../erp/Ventana'
import { CabeceraProveedor, Pestanas } from './Ficha'

const mono = 'font-mono'

const lugar = 'rounded-2xl bg-[#142021] bg-[radial-gradient(circle,#334155_1px,transparent_1px)] bg-size-[16px_16px] p-4 min-[621px]:p-5'

function Visual() {
  const v = d.visual
  return (
    <figure aria-label={v.aria} className={`m-0 ${lugar}`}>
      <Ventana aviso={v.aviso}>
        <CabeceraProveedor />
        <Pestanas textos={v.pestanas} activa={2} />
        <div className="mb-2 flex items-center justify-between gap-2"><strong className="text-sm">{v.titulo}</strong><Estado tono="info">{v.proximo}</Estado></div>
        <div className="mb-2 grid grid-cols-3 gap-1.5">{v.seguimiento.map(([k, n, tono]) => <Tarjeta key={k} clase="p-2"><span className="block text-[10px] leading-tight text-e-tenue">{k}</span><strong className={`mt-0.5 block w-fit rounded-md px-1.5 text-base ${suave[tono as Tono]}`}>{n}</strong></Tarjeta>)}</div>
        <Tarjeta clase="px-3">{v.lineas.map(([l, estado, tono]) => <Fila key={l} icono="documento" titulo={l} derecha={<Estado tono={tono as Tono}>{estado}</Estado>} clase="py-2" />)}</Tarjeta>
      </Ventana>
    </figure>
  )
}

function Pantallas({ i }: { i: number }) {
  const p = d.pantallas
  if (i === 0) return <Pantalla cabecera={p.tipos.cabecera} pie={p.tipos.pie}><Tarjeta clase="px-3">{p.tipos.filas.map(([icono, f]) => <Fila key={f} icono={icono as TipoIconoErp} titulo={f} clase="py-2" />)}</Tarjeta></Pantalla>
  if (i === 1) return <Pantalla cabecera={p.estados.cabecera} pie={p.estados.pie}><Tarjeta clase="px-3">{p.estados.filas.map(([t, s, estado, tono]) => <Fila key={t} titulo={t} nota={s} derecha={<Estado tono={tono as Tono}>{estado}</Estado>} />)}</Tarjeta></Pantalla>
  return (
    <Pantalla cabecera={p.requisitos.cabecera} pie={p.requisitos.pie}>
      <div className="grid gap-2">{p.requisitos.tarjetas.map(([t, s, reqs], n) => <Tarjeta key={t}><Fila icono={n ? 'casco' : 'edificio'} titulo={t} nota={s} clase="pb-2" /><div className="flex flex-wrap gap-1">{reqs.map((r) => <Estado key={r} tono={n ? 'info' : 'neutro'}>{r}</Estado>)}</div></Tarjeta>)}</div>
    </Pantalla>
  )
}

export default function Documental() {
  return (
    <section id="experiencia" aria-labelledby="documental-titulo" className="scroll-mt-24 bg-[#fafaf6] px-margen py-[clamp(64px,7vw,108px)]">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-[clamp(36px,4.25vw,62px)] grid items-start gap-6 min-[900px]:grid-cols-2 min-[900px]:gap-[clamp(50px,6.5vw,100px)]">
          <div>
            <Etiqueta>{d.etiqueta}</Etiqueta>
            <h2 id="documental-titulo" className="tipo-h2 mt-3.5 max-w-[825px] text-balance">{d.titulo} <em className="text-[#535f17] not-italic">{d.acento}</em></h2>
          </div>
          <p className="tipo-p-chico max-w-[575px] text-[#4d5c55] min-[900px]:pt-[22px]">{d.entrada[0]}<strong className="text-oscuro">{d.entrada[1]}</strong>{d.entrada[2]}</p>
        </div>
        <div className="grid items-start gap-6 min-[900px]:grid-cols-[minmax(0,.85fr)_clamp(50px,6.5vw,100px)_minmax(0,1.15fr)] min-[900px]:gap-0">
          <aside className="min-w-0 min-[900px]:sticky min-[900px]:top-[152px]">
            <Visual />
            <div className="mt-[13px] grid gap-[5px] border-t border-[#cbd4c9] pt-3.5 min-[621px]:grid-cols-[1fr_1.4fr] min-[621px]:gap-3.5">
              <span className={`${mono} text-[10px] leading-[1.6] tracking-[.09em] text-[#536252]`}>{d.visual.nota[0]}</span><p className="tipo-p-chico text-[#4d5c55]">{d.visual.nota[1]}</p>
            </div>
          </aside>
          <Riel />
          <div className="min-w-0 border-t border-[#bdc9bb]">
            {d.filas.map((f, i) => (
              <article key={f.indice} className="grid items-center gap-[clamp(18px,2.8vw,36px)] border-b border-[#d3dbd0] py-5 min-[621px]:grid-cols-[minmax(0,1fr)_minmax(205px,1fr)] min-[900px]:grid-cols-1 min-[1120px]:grid-cols-[minmax(0,1fr)_minmax(205px,.9fr)]">
                <div className="min-w-0">
                  <span className={`${mono} text-[9px] tracking-[.11em] text-[#4d5c55]`}>{f.indice}</span>
                  <h3 className="tipo-h3 mt-[11px] text-[#1c2a23]">{f.titulo}</h3>
                  <p className="tipo-p-chico mt-2.5 text-[#4d5c55]">{f.texto}</p>
                  <small className={`mt-3 block ${mono} text-[9px] tracking-[.08em] text-[#4d5c55]`}>{f.pie}</small>
                </div>
                <Pantallas i={i} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
