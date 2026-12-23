// src/secciones/proveedores/Documental.tsx
// «Más que guardar archivos: controlar la información»: gestión documental (capacidad prevista).
import { documental as d } from '../../contenido/ProveedoresSecciones'
import Etiqueta from '../Etiqueta'
import Pantalla from '../ecosistema/Pantalla'
import { Riel } from '../ecosistema/Lectura'

const mono = 'font-mono'
function Visual() {
  const v = d.visual
  return (
    <figure aria-label={v.aria} className="m-0 min-h-[390px] rounded-lg bg-[radial-gradient(circle_at_85%_15%,#3e5a4c_0,transparent_34%),linear-gradient(145deg,#172729,#0d1719)] p-4 max-[620px]:min-h-0">
      <div className={`flex justify-between gap-2.5 ${mono} text-[8px] tracking-[.08em] text-[#becbbe]`}><span>{v.cabecera[0]}</span><span className="text-lima">{v.cabecera[1]}</span></div>
      <div className="mt-8 mb-[15px] rounded-md border border-white/15 bg-[#f9faf6] p-[13px] text-[#26362c] shadow-[0_16px_35px_rgb(0_0_0/.27)]">
        <div className="flex items-center gap-[9px] border-b border-[#e6ebe4] pb-3">
          <span className={`grid h-[37px] w-8 place-items-center bg-[#eff3e4] ${mono} text-[8px] text-[#6b7e44]`}>DOC</span>
          <div className="grid flex-1 gap-1"><small className={`${mono} text-[7px] text-[#849184]`}>{v.ficha.etiqueta}</small><strong className="text-xs">{v.ficha.titulo}</strong><span className="text-[8px] text-[#7b877c]">{v.ficha.cadena}</span></div>
          <i className="text-[#8a986e] not-italic">↗</i>
        </div>
        <div className="mt-2 grid">{v.lineas.map((l) => <span key={l} className="border-b border-[#edf0ea] py-2 text-[9px] text-[#58665b]">{l}</span>)}</div>
      </div>
      <div className="border border-white/15 bg-white/[.04] p-[11px]">
        <small className={`${mono} text-[8px] text-[#bdc8b9]`}>{v.seguimiento.etiqueta}</small>
        <div className="mt-2 flex flex-wrap gap-[7px]">{v.seguimiento.estados.map((e) => <span key={e} className="rounded-[3px] border border-white/15 px-[7px] py-[5px] text-[8px] text-[#e3ebdd]">{e}</span>)}</div>
      </div>
      <figcaption className={`mt-[18px] flex justify-between gap-2 ${mono} text-[8px] tracking-[.08em] text-[#aeb9ae]`}><span>{v.pie[0]}</span><span className="text-lima">{v.pie[1]}</span></figcaption>
    </figure>
  )
}

const fila = 'grid grid-cols-[20px_1fr_auto] items-center gap-2 border-b border-[#edf0ea] py-2.5 text-[8px] text-[#58665b]'

function Pantallas({ i }: { i: number }) {
  const p = d.pantallas
  if (i === 0) return (
    <Pantalla cabecera={p.tipos.cabecera} pie={p.tipos.pie}>
      {p.tipos.filas.map((f, n) => <div key={f} className={fila}><i className={`${mono} text-[8px] text-[#849451] not-italic`}>{String(n + 1).padStart(2, '0')}</i><span>{f}</span><b className={`${mono} text-[7px] font-normal text-[#899489]`}>DOC</b></div>)}
    </Pantalla>
  )
  if (i === 1) return (
    <Pantalla cabecera={p.estados.cabecera} pie={p.estados.pie}>
      {p.estados.filas.map(([t, s, c]) => (
        <div key={t} className="grid grid-cols-[8px_1fr] items-center gap-x-[7px] gap-y-[3px] border-b border-[#edf0ea] py-2.5">
          <span className={`size-[7px] rounded-full ${c === 'soon' ? 'bg-[#d5a85e]' : c === 'expired' ? 'bg-[#c77e67]' : 'bg-[#a6b77a]'}`} /><strong className="text-[9px] text-[#455448]">{t}</strong><small className="col-start-2 text-[8px] text-[#6c7a6a]">{s}</small>
        </div>
      ))}
    </Pantalla>
  )
  return (
    <Pantalla cabecera={p.requisitos.cabecera} pie={p.requisitos.pie}>
      {p.requisitos.tarjetas.map(([k, t, s], n) => (
        <div key={k}>
          {n === 1 && <div className="p-1 text-center text-[#809151]">↓</div>}
          <div className={`mt-3 grid gap-[5px] border p-3 ${n ? 'border-[#dfe6ca] bg-[#f2f5e8]' : 'border-[#e5eae3] bg-[#fafbf8]'}`}><small className={`${mono} text-[7px] text-[#849184]`}>{k}</small><strong className="text-[10px] text-[#364539]">{t}</strong><span className="text-[8px] text-[#6c7a6a]">{s}</span></div>
        </div>
      ))}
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
            <h2 id="documental-titulo" className="mt-3.5 max-w-[825px] text-[clamp(36px,4.2vw,62px)] leading-[1.02] font-bold tracking-[-.064em] text-balance">{d.titulo} <em className="text-[#535f17] not-italic">{d.acento}</em></h2>
          </div>
          <p className="max-w-[575px] text-[clamp(14px,1.2vw,17px)] leading-[1.75] text-[#4d5c55] min-[900px]:pt-[22px]">{d.entrada[0]}<strong className="text-oscuro">{d.entrada[1]}</strong>{d.entrada[2]}</p>
        </div>
        <div className="grid items-start gap-6 min-[900px]:grid-cols-[minmax(0,.85fr)_clamp(50px,6.5vw,100px)_minmax(0,1.15fr)] min-[900px]:gap-0">
          <aside className="min-w-0 min-[900px]:sticky min-[900px]:top-[152px]">
            <Visual />
            <div className="mt-[13px] grid gap-[5px] border-t border-[#cbd4c9] pt-3.5 min-[621px]:grid-cols-[1fr_1.4fr] min-[621px]:gap-3.5">
              <span className={`${mono} text-[10px] leading-[1.6] tracking-[.09em] text-[#536252]`}>{d.visual.nota[0]}</span><p className="text-sm leading-[1.65] text-[#4d5c55]">{d.visual.nota[1]}</p>
            </div>
          </aside>
          <Riel />
          <div className="min-w-0 border-t border-[#bdc9bb]">
            {d.filas.map((f, i) => (
              <article key={f.indice} className="grid items-center gap-[clamp(18px,2.8vw,36px)] border-b border-[#d3dbd0] py-5 min-[621px]:grid-cols-[minmax(0,1fr)_minmax(205px,1fr)] min-[900px]:grid-cols-1 min-[1120px]:grid-cols-[minmax(0,1fr)_minmax(205px,.9fr)]">
                <div className="min-w-0">
                  <span className={`${mono} text-[9px] tracking-[.11em] text-[#4d5c55]`}>{f.indice}</span>
                  <h3 className="mt-[11px] text-[clamp(18px,1.75vw,24px)] leading-[1.2] font-extrabold tracking-[-.045em] text-[#1c2a23]">{f.titulo}</h3>
                  <p className="mt-2.5 text-sm leading-[1.6] text-[#4d5c55]">{f.texto}</p>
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
