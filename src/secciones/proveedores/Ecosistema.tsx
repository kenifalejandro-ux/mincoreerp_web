// src/secciones/proveedores/Ecosistema.tsx
// «Una gestión transversal, con información compartida»: componentes, áreas usuarias y panel conceptual.
import { ecosistema as e } from '../../contenido/ProveedoresSecciones'
import Etiqueta from '../Etiqueta'
import { Riel } from '../ecosistema/Lectura'
import { Estado, Fila, Rotulo, Tarjeta, Titulo } from '../erp/piezas'
import Ventana, { type OpcionMenu } from '../erp/Ventana'

const mono = 'font-mono'
const titulo = 'border-b border-oscuro pb-2.5 font-mono text-[11px] leading-normal font-normal tracking-[.08em] text-[#4d5c55] uppercase'
const item = 'grid grid-cols-[23px_minmax(0,1fr)] gap-2.5 border-b border-[#d6dad2] py-3.5'

const ciclo = ['Registro', 'Documentación', 'Homologación', 'Selección', 'Compra o contrato', 'Recepción', 'Evaluación y renovación']

function Panel() {
  const p = e.panel
  return (
    <details className="group col-span-full rounded-md border border-[#d6dad2] bg-white">
      <summary className="min-h-11 cursor-pointer px-4 py-3 text-sm font-extrabold">{p.resumen}</summary>
      <Ventana aviso={p.bandera} menu={p.menu as OpcionMenu[]} clase="mx-3 mb-3">
        <Titulo nota={p.intro[0]} derecha={<Estado tono="ok">{p.intro[1]}</Estado>}>{p.cabecera}</Titulo>
        <div className="grid gap-2 @min-[420px]:grid-cols-3">{p.kpis.map(([k, t, s, pronto]) => <Tarjeta key={k}><Rotulo>{k}</Rotulo><strong className={`mt-1 block text-sm ${pronto ? 'text-e-info' : ''}`}>{t}</strong><span className="mt-0.5 block text-[10px] leading-snug text-e-tenue">{s}</span></Tarjeta>)}</div>
        <div className="mt-2 grid gap-2 @min-[560px]:grid-cols-2">
          <Tarjeta><div className="mb-1 flex items-center justify-between gap-2"><strong className="text-xs">{p.categorias[0]}</strong><span className="text-[10px] text-e-tenue">{p.categorias[1]}</span></div>{(p.categorias[2] as string[]).map((c, i) => <Fila key={c} marca={i + 1} titulo={c} clase="py-1.5" />)}</Tarjeta>
          <Tarjeta><div className="mb-1 flex items-center justify-between gap-2"><strong className="text-xs">{p.ciclo[0]}</strong><span className="text-[10px] text-e-tenue">{p.ciclo[1]}</span></div>{ciclo.map((c, i) => <Fila key={c} marca={i + 1} tono={i ? 'neutro' : 'lima'} titulo={c} clase="py-1" />)}<p className="mt-1.5 text-[10px] leading-snug text-e-info">{p.ciclo[2]}</p></Tarjeta>
        </div>
        <div className="mt-3 flex flex-wrap justify-between gap-x-3 gap-y-1 border-t border-e-linea pt-2.5 text-[10px] text-e-tenue"><span>{p.pie[0]}</span><strong className="text-e-lima">{p.pie[1]}</strong></div>
      </Ventana>
    </details>
  )
}

export default function Ecosistema() {
  return (
    <section id="ecosistema" aria-labelledby="ecosistema-titulo" className="scroll-mt-24 bg-white px-margen py-[clamp(64px,7vw,108px)]">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-[clamp(36px,4.25vw,62px)] grid items-start gap-6 min-[900px]:grid-cols-2 min-[900px]:gap-[clamp(50px,6.5vw,100px)]">
          <div><Etiqueta>{e.etiqueta}</Etiqueta><h2 id="ecosistema-titulo" className="tipo-h2 mt-3.5 max-w-[825px] text-balance">{e.titulo}</h2></div>
          <div className="max-w-[575px] text-[clamp(14px,1.2vw,17px)] leading-[1.75] text-[#4d5c55] min-[900px]:pt-[22px]">{e.parrafos.map((p, i) => <p key={p} className={i ? 'mt-3' : ''}>{p}</p>)}</div>
        </div>
        <div className="grid items-start gap-[clamp(28px,4.5vw,66px)] min-[900px]:grid-cols-[minmax(0,.56fr)_clamp(28px,4.5vw,66px)_minmax(0,1.44fr)] min-[900px]:gap-0">
          <div className="grid max-w-[520px] grid-cols-[auto_minmax(0,1fr)] gap-3.5 rounded border-t-[3px] border-lima bg-[#132022] p-5 text-white min-[900px]:sticky min-[900px]:top-[152px]">
            <span className="grid size-[38px] place-items-center border border-white/27 font-mono text-lg text-lima">{e.origen.simbolo}</span>
            <div><small className={`block ${mono} text-[10px] leading-normal tracking-[.06em] text-lima`}>{e.origen.etiqueta}</small><strong className="mt-1.5 block text-lg leading-tight">{e.origen.titulo}</strong><p className="tipo-p-chico mt-2 text-[#c5cfca]">{e.origen.texto}</p></div>
          </div>
          <Riel />
          <div className="grid min-w-0 gap-6 min-[901px]:grid-cols-[minmax(0,1.35fr)_minmax(0,.65fr)]">
            <div>
              <h3 className={titulo}>{e.componentesTitulo}</h3>
              {e.componentes.map(([t, x, s, prev], i) => (
                <article key={t} className={item}>
                  <span className={`${mono} pt-0.5 text-[11px] leading-normal text-[#535f17]`}>{String(i + 1).padStart(2, '0')}</span>
                  <div><h4 className="text-[15px] leading-[1.35] font-extrabold">{t}</h4><p className="tipo-p-chico mt-[5px] text-[#4d5c55]">{x}</p><small className={`mt-[7px] inline-block ${mono} text-[10px] leading-normal uppercase ${prev ? 'text-[#81551f]' : 'text-[#535f17]'}`}>{s}</small></div>
                </article>
              ))}
            </div>
            <div>
              <h3 className={titulo}>{e.areasTitulo}</h3>
              {e.areas.map(([t, x]) => (
                <article key={t} className="grid gap-[7px] border-b border-[#d6dad2] py-3.5">
                  <div className="min-w-0"><h4 className="text-[15px] leading-[1.35] font-extrabold [overflow-wrap:anywhere]">{t}</h4><p className="tipo-p-chico mt-[5px] text-[#4d5c55] [overflow-wrap:anywhere]">{x}</p></div>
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
