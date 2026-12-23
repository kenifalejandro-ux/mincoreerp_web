// src/secciones/ssoma/Inicio.tsx
// Franja de valor, «Qué es SSOMA» y «Qué resuelve».
import { queEs as q, resuelve as r, valor as v } from '../../contenido/SsomaSecciones'
import Lectura from '../ecosistema/Lectura'
import Registro from '../ecosistema/Registro'

const mono = 'font-mono'

export function Valor() {
  return (
    <section aria-label={v.aria} className="relative z-2 border-b border-[#dce2d8] bg-[#f4f6ef] px-margen">
      <div className="mx-auto grid max-w-[1320px] min-[901px]:grid-cols-3">
        {v.items.map(([t, h, p], i) => (
          <article key={h} className={`grid min-w-0 grid-cols-[35px_minmax(0,1fr)] gap-3.5 py-[18px] min-[901px]:py-[25px] ${i ? 'border-t border-[#d5ddd2] min-[901px]:border-t-0 min-[901px]:border-l min-[901px]:pl-[clamp(15px,2.2vw,30px)]' : ''} ${i < 2 ? 'min-[901px]:pr-[clamp(15px,2.2vw,30px)]' : ''}`}>
            <span className={`${mono} text-[11px] leading-normal text-[#78886f]`}>{String(i + 1).padStart(2, '0')}</span>
            <div><small className={`block ${mono} text-[9px] leading-normal tracking-[.11em] text-[#75816f]`}>{t}</small><h2 className="mt-[5px] text-base leading-tight font-bold tracking-[-.035em] text-[#162321]">{h}</h2><p className="mt-1.5 text-xs leading-[1.55] text-[#59675f]">{p}</p></div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function QueEs() {
  return (
    <Lectura id="que-es" arriba etiqueta={q.etiqueta} titulo={q.titulo} acento={q.acento}>
      <div className="max-w-[575px] text-[clamp(14px,1.2vw,17px)] leading-[1.75] text-[#4d5c55]">
        {q.parrafos.map(([b, t], i) => <p key={i} className={i ? 'mt-3' : ''}>{b && <strong className="text-oscuro">{b}</strong>}{t}</p>)}
      </div>
      <div className="mt-[22px] border-l-2 border-[#9daa57] bg-[#fafaf6] px-5 py-[18px]">
        <small className={`block ${mono} text-[10px] leading-normal tracking-[.07em] text-[#535f17] uppercase`}>{q.objetivo[0]}</small>
        <p className="mt-[7px] text-[15px] leading-[1.65] font-bold text-oscuro">{q.objetivo[1]}</p>
      </div>
    </Lectura>
  )
}

export function Resuelve() {
  return (
    <Lectura id="resuelve" arriba etiqueta={r.etiqueta} titulo={r.titulo} acento={r.acento} entrada={r.entrada}>
      <Registro columnas={r.columnas} problemas={r.problemas} />
    </Lectura>
  )
}
