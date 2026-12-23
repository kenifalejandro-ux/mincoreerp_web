// src/secciones/mantenimiento/Portada.tsx
// Foto de portada con el «Centro de mantenimiento» (consola ilustrativa) montado sobre la esquina.
import { portada as p } from '../../contenido/MantenimientoSecciones'
import { IconoMant } from './iconos'

const mono = 'font-mono'
const rotulo = `${mono} text-[9px] leading-[1.3] tracking-[.025em] text-[#bbc6ba] uppercase`
const puntos = ['bg-lima', 'bg-[#e0aa57]', 'bg-[#e98772]']

export default function PortadaVisual() {
  const c = p.consola
  return (
    <div className="relative min-w-0 pb-[29px] max-[620px]:pb-0">
      <div className="relative aspect-[1.44] overflow-hidden rounded-lg border border-[#667670] bg-[#25312f] after:pointer-events-none after:absolute after:top-3.5 after:left-3.5 after:size-[22px] after:border-t-2 after:border-l-2 after:border-lima after:content-['']">
        <img src={p.imagen} alt="" width={1536} height={864} fetchPriority="high" className="size-full object-cover" />
      </div>
      <div className="absolute right-5 bottom-0 z-2 w-[min(calc(100%-40px),365px)] rounded-[9px] border border-[#a0b29266] bg-[#111e1ff2] px-[13px] pt-3 pb-2.5 text-white shadow-[0_12px_45px_#070d0db3] max-[620px]:static max-[620px]:mx-auto max-[620px]:mt-3">
        <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-[9px]">
          <strong className="flex items-center gap-[7px] text-xs"><IconoMant tipo="rejilla" className="size-3.5 text-lima" />{c.titulo}</strong>
          <span className={`${rotulo} text-right !text-lima`}>{c.etiqueta}</span>
        </div>
        <div className="flex items-end justify-between gap-2 pt-[7px] pb-[9px]">
          <div><span className={rotulo}>{c.intro[0]}</span><br /><strong className="text-[13px]">{c.intro[1]}</strong></div><span className={rotulo}>{c.intro[2]}</span>
        </div>
        <div className="grid grid-cols-3 gap-[5px]">
          {c.estados.map(([t, s], i) => (
            <div key={t} className="grid grid-rows-[auto_minmax(2.5em,1fr)_auto] gap-1 rounded-[4px] border border-white/12 bg-white/[.03] p-[7px] text-[10px] leading-[1.2] [overflow-wrap:anywhere]">
              <i className={`size-1.5 rounded-full ${puntos[i]}`} /><strong>{t}</strong><small className="text-[9px] text-[#bbc6ba]">{s}</small>
            </div>
          ))}
        </div>
        <div className="mt-[7px] flex items-center justify-between gap-2 rounded-[4px] border border-lima/20 bg-lima/5 px-2 py-1.5">
          <div className="grid gap-0.5"><small className={rotulo}>{c.ot[0]}</small><strong className="text-[10px]">{c.ot[1]}</strong></div>
          <span className={`bg-lima px-[5px] py-[3px] ${mono} text-[9px] text-oscuro`}>{c.ot[2]}</span>
        </div>
        <div aria-hidden="true" className="mt-[7px] grid grid-cols-4 gap-1">{[1, 1, 0, 0].map((x, i) => <span key={i} className={`h-0.5 ${x ? 'bg-lima' : 'bg-white/15'}`} />)}</div>
        <div className={`mt-[7px] flex flex-wrap items-center justify-between gap-2 ${rotulo} !text-[8px]`}><span>{c.pie[0]}</span><span>{c.pie[1]}</span></div>
      </div>
    </div>
  )
}
