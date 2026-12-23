// src/secciones/proveedores/Ecosistema.tsx
// «Una gestión transversal, con información compartida»: componentes, áreas usuarias y panel conceptual.
import { ecosistema as e } from '../../contenido/ProveedoresSecciones'
import Etiqueta from '../Etiqueta'
import { Riel } from '../ecosistema/Lectura'

const mono = 'font-mono'
const titulo = 'border-b border-oscuro pb-2.5 font-mono text-[11px] leading-normal font-normal tracking-[.08em] text-[#4d5c55] uppercase'
const item = 'grid grid-cols-[23px_minmax(0,1fr)] gap-2.5 border-b border-[#d6dad2] py-3.5'

function Panel() {
  const p = e.panel
  const rotulo = `${mono} text-xs leading-normal tracking-[.065em] uppercase`
  return (
    <details className="group col-span-full rounded-md border border-[#d6dad2] bg-white">
      <summary className="min-h-11 cursor-pointer px-4 py-3 text-sm font-extrabold">{p.resumen}</summary>
      <div className="relative mx-3 mb-3 overflow-hidden rounded-[10px] border border-white/15 bg-[linear-gradient(145deg,#1b2b2d_0%,#101d1f_68%,#132426_100%)] p-[17px] text-[#f5f7f1] max-[620px]:p-3">
        <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-3">
          <div className="flex items-center gap-3"><span className="grid size-[34px] place-items-center rounded-[7px] bg-lima font-mono text-base font-bold text-oscuro">{p.marca}</span><div className="grid gap-[3px]"><small className={`${rotulo} text-[#aab8ad]`}>{p.cabecera[0]}</small><strong className="text-[13px] font-bold">{p.cabecera[1]}</strong></div></div>
          <span className={`${rotulo} text-lima`}>{p.bandera}</span>
        </div>
        <div className="relative mt-[15px] mb-3 flex flex-wrap items-end justify-between gap-3 max-[620px]:flex-col max-[620px]:items-start">
          <div className="grid gap-[5px]"><small className={`${rotulo} text-lima`}>{p.intro[0]}</small><strong className="text-[17px] tracking-[-.04em]">{p.intro[1]}</strong></div>
          <span className={`${mono} text-xs text-[#b9c8b8]`}>{p.intro[2]}</span>
        </div>
        <div className="relative grid gap-[7px] min-[621px]:grid-cols-3">
          {p.kpis.map(([k, t, s, sig]) => (
            <div key={k} className={`grid min-h-[83px] content-start gap-1.5 rounded-md border p-2.5 ${sig ? 'border-lima/30 bg-lima/[.04]' : 'border-white/13 bg-white/[.03]'}`}>
              <small className={`${rotulo} text-[#b8c5b8]`}>{k}</small><strong className={`text-sm ${sig ? 'text-lima' : 'text-[#f4f7f0]'}`}>{t}</strong><span className={`${mono} text-xs text-[#9ba99e]`}>{s}</span>
            </div>
          ))}
        </div>
        <div className="relative mt-[11px] grid gap-2.5 min-[621px]:grid-cols-[1fr_1.05fr]">
          <div className="min-w-0 rounded-md border border-white/10 bg-white/[.025] p-2.5">
            <div className="mb-2 flex items-center justify-between gap-3"><strong className="text-sm">{p.categorias[0]}</strong><span className={`${rotulo} text-[#91a096]`}>{p.categorias[1]}</span></div>
            {(p.categorias[2] as string[]).map((c, i) => <div key={c} className="grid grid-cols-[20px_1fr] items-start gap-1.5 border-t border-white/8 py-1.5 text-sm leading-[1.35] text-[#cad3ca] [overflow-wrap:anywhere]"><i className={`${mono} text-xs text-lima not-italic`}>{String(i + 1).padStart(2, '0')}</i><span>{c}</span></div>)}
          </div>
          <div className="min-w-0 rounded-md border border-white/10 bg-white/[.025] p-2.5">
            <div className="mb-2 flex items-center justify-between gap-3"><strong className="text-sm">{p.ciclo[0]}</strong><span className={`${rotulo} text-[#91a096]`}>{p.ciclo[1]}</span></div>
            <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-[5px] gap-y-1.5">
              {['Registro', 'Documentación', 'Homologación', 'Selección', 'Compra / contrato', 'Recepción', 'Evaluación', 'Renovación'].map((c, i) => [
                <span key={c} className={`rounded-sm border px-[5px] py-[7px] text-center text-sm [overflow-wrap:anywhere] ${i ? 'border-white/12 text-[#cbd5cb]' : 'border-lima/50 bg-lima/5 text-lima'} ${i % 3 === 2 ? 'col-span-1' : ''}`}>{c}</span>,
                i % 2 === 0 && i < 7 ? <b key={`f${i}`} className={`${mono} text-center text-[9px] text-[#9ead9d]`}>→</b> : null,
              ])}
            </div>
            <p className="mt-[9px] text-sm text-[#c6d17f]">{p.ciclo[2]}</p>
          </div>
        </div>
        <div className={`relative mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-[9px] ${rotulo} text-[#aab8ad]`}><span>{p.pie[0]}</span><strong className="font-medium text-lima">{p.pie[1]}</strong></div>
      </div>
    </details>
  )
}

export default function Ecosistema() {
  return (
    <section id="ecosistema" aria-labelledby="ecosistema-titulo" className="scroll-mt-24 bg-white px-margen py-[clamp(64px,7vw,108px)]">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-[clamp(36px,4.25vw,62px)] grid items-start gap-6 min-[900px]:grid-cols-2 min-[900px]:gap-[clamp(50px,6.5vw,100px)]">
          <div><Etiqueta>{e.etiqueta}</Etiqueta><h2 id="ecosistema-titulo" className="mt-3.5 max-w-[825px] text-[clamp(36px,4.2vw,62px)] leading-[1.02] font-bold tracking-[-.064em] text-balance">{e.titulo}</h2></div>
          <div className="max-w-[575px] text-[clamp(14px,1.2vw,17px)] leading-[1.75] text-[#4d5c55] min-[900px]:pt-[22px]">{e.parrafos.map((p, i) => <p key={p} className={i ? 'mt-3' : ''}>{p}</p>)}</div>
        </div>
        <div className="grid items-start gap-[clamp(28px,4.5vw,66px)] min-[900px]:grid-cols-[minmax(0,.56fr)_clamp(28px,4.5vw,66px)_minmax(0,1.44fr)] min-[900px]:gap-0">
          <div className="grid max-w-[520px] grid-cols-[auto_minmax(0,1fr)] gap-3.5 rounded border-t-[3px] border-lima bg-[#132022] p-5 text-white min-[900px]:sticky min-[900px]:top-[152px]">
            <span className="grid size-[38px] place-items-center border border-white/27 font-mono text-lg text-lima">{e.origen.simbolo}</span>
            <div><small className={`block ${mono} text-[10px] leading-normal tracking-[.06em] text-lima`}>{e.origen.etiqueta}</small><strong className="mt-1.5 block text-lg leading-tight">{e.origen.titulo}</strong><p className="mt-2 text-[13px] leading-[1.6] text-[#c5cfca]">{e.origen.texto}</p></div>
          </div>
          <Riel />
          <div className="grid min-w-0 gap-6 min-[901px]:grid-cols-[minmax(0,1.35fr)_minmax(0,.65fr)]">
            <div>
              <h3 className={titulo}>{e.componentesTitulo}</h3>
              {e.componentes.map(([t, x, s, prev], i) => (
                <article key={t} className={item}>
                  <span className={`${mono} pt-0.5 text-[11px] leading-normal text-[#535f17]`}>{String(i + 1).padStart(2, '0')}</span>
                  <div><h4 className="text-[15px] leading-[1.35] font-extrabold">{t}</h4><p className="mt-[5px] text-sm leading-[1.6] text-[#4d5c55]">{x}</p><small className={`mt-[7px] inline-block ${mono} text-[10px] leading-normal uppercase ${prev ? 'text-[#81551f]' : 'text-[#535f17]'}`}>{s}</small></div>
                </article>
              ))}
            </div>
            <div>
              <h3 className={titulo}>{e.areasTitulo}</h3>
              {e.areas.map(([t, x]) => (
                <article key={t} className="grid gap-[7px] border-b border-[#d6dad2] py-3.5">
                  <div className="min-w-0"><h4 className="text-[15px] leading-[1.35] font-extrabold [overflow-wrap:anywhere]">{t}</h4><p className="mt-[5px] text-sm leading-[1.6] text-[#4d5c55] [overflow-wrap:anywhere]">{x}</p></div>
                  <span className={`inline-flex w-fit max-w-full rounded-[3px] bg-[#f1f4eb] px-1.5 py-1 ${mono} text-[10px] leading-[1.4] text-[#748344]`}>{e.area}</span>
                </article>
              ))}
            </div>
            <Panel />
          </div>
        </div>
      </div>
    </section>
  )
}
