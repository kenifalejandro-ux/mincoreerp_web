// src/secciones/mantenimiento/Ecosistema.tsx
// «Una gestión propia, con módulos conectados»: módulos internos y módulos conectados.
import { ecosistema as e } from '../../contenido/MantenimientoSecciones'
import Etiqueta from '../Etiqueta'
import { Riel } from '../ecosistema/Lectura'
import { IconoMant } from './iconos'

const mono = 'font-mono'
const titulo = `border-b border-oscuro pb-2.5 ${mono} text-[11px] leading-normal font-normal tracking-[.08em] text-[#4d5c55] uppercase`

export default function Ecosistema() {
  return (
    <section id="ecosistema" aria-labelledby="ecosistema-titulo" className="scroll-mt-24 bg-white px-margen py-[clamp(64px,7vw,108px)]">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-[clamp(36px,4.25vw,62px)] grid items-start gap-6 min-[900px]:grid-cols-2 min-[900px]:gap-[clamp(50px,6.5vw,100px)]">
          <div><Etiqueta>{e.etiqueta}</Etiqueta><h2 id="ecosistema-titulo" className="mt-3.5 max-w-[825px] text-[clamp(36px,4.2vw,62px)] leading-[1.02] font-bold tracking-[-.064em] text-balance">{e.titulo} <em className="text-[#535f17] not-italic">{e.acento}</em></h2></div>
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
              <h3 className={titulo}>{e.internosTitulo}</h3>
              {e.internos.map(([t, x, s, prep], i) => (
                <article key={t} className="grid grid-cols-[23px_minmax(0,1fr)] gap-2.5 border-b border-[#d6dad2] py-3.5">
                  <span className={`${mono} pt-0.5 text-[11px] leading-normal text-[#535f17]`}>{String(i + 1).padStart(2, '0')}</span>
                  <div><h4 className="text-[15px] leading-[1.35] font-extrabold">{t}</h4><p className="mt-[5px] text-sm leading-[1.6] text-[#4d5c55]">{x}</p><small className={`mt-[7px] inline-block ${mono} text-[10px] leading-normal uppercase ${prep ? 'text-[#81551f]' : 'text-[#535f17]'}`}>{s}</small></div>
                </article>
              ))}
            </div>
            <div>
              <h3 className={titulo}>{e.conectadosTitulo}</h3>
              {e.conectados.map(([t, x, s], i) => (
                <article key={t} className="grid gap-[7px] border-b border-[#d6dad2] py-3.5">
                  <IconoMant tipo={i ? 'escudo' : 'caja'} className="size-5 text-[#535f17]" />
                  <div className="min-w-0"><h4 className="text-[15px] leading-[1.35] font-extrabold">{t}</h4><p className="mt-[5px] text-sm leading-[1.6] text-[#4d5c55]">{x}</p></div>
                  <span className={`inline-flex w-fit max-w-full rounded-[3px] bg-[#f1f4eb] px-1.5 py-1 ${mono} text-[8px] leading-[1.4] text-[#748344]`}>{s}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
