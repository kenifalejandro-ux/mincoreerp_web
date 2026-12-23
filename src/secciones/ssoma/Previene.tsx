// src/secciones/ssoma/Previene.tsx
// «Preparar al personal. Reconocer los riesgos» y las pestañas del ecosistema.
import { pestanas as p, previene as v } from '../../contenido/SsomaSecciones'
import Etiqueta from '../Etiqueta'
import Lectura from '../ecosistema/Lectura'

const mono = 'font-mono'

export function Previene() {
  return (
    <Lectura id="previene" tono="oscuro" etiqueta={v.etiqueta} titulo={v.titulo} acento={v.acento} entrada={v.entrada}>
      <div className="border-t border-white/22">
        {v.filas.map(([t, x], i) => (
          <article key={t} className="grid grid-cols-[28px_minmax(0,1fr)] items-start gap-4 border-b border-white/17 py-[19px] min-[901px]:grid-cols-[34px_minmax(0,.78fr)_minmax(0,1.22fr)]">
            <span className={`${mono} text-[11px] text-lima`}>{String(i + 1).padStart(2, '0')}</span>
            <h3 className="text-base leading-[1.35]">{t}</h3>
            <p className="col-start-2 text-[13px] leading-[1.65] text-[#c5cfca] min-[901px]:col-start-auto">{x}</p>
          </article>
        ))}
        <p className="mt-[18px] border-l border-[#9daa57] pl-3.5 text-[13px] leading-[1.65] text-[#c5cfca]">{v.nota}</p>
      </div>
    </Lectura>
  )
}

const estado: Record<string, string> = { '': 'text-[#66775e]', pending: 'text-[#85642b]', neutral: 'text-[#7a827a]' }

export function Pestanas() {
  let n = 0
  return (
    <section id="pestanas" aria-labelledby="pestanas-titulo" className="scroll-mt-24 bg-white px-margen py-[clamp(64px,7vw,108px)]">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-[clamp(36px,4.25vw,62px)] grid items-start gap-6 min-[900px]:grid-cols-2 min-[900px]:gap-[clamp(50px,6.5vw,100px)]">
          <div><Etiqueta>{p.etiqueta}</Etiqueta><h2 id="pestanas-titulo" className="mt-3.5 max-w-[825px] text-[clamp(36px,4.2vw,62px)] leading-[1.02] font-bold tracking-[-.064em] text-balance">{p.titulo} <em className="text-[#535f17] not-italic">{p.acento}</em></h2></div>
          <p className="max-w-[620px] text-sm leading-[1.7] text-[#4d5c55] min-[900px]:pt-[22px]">{p.entrada}</p>
        </div>
        <div className="grid gap-[clamp(24px,4vw,58px)] min-[901px]:grid-cols-2">
          {p.grupos.map((g) => (
            <div key={g.titulo}>
              <h3 className={`border-b border-oscuro pb-[11px] ${mono} text-[10px] leading-normal font-normal tracking-[.08em] text-[#68746b] uppercase`}>{g.titulo}</h3>
              {g.filas.map(([t, x, s, k]) => (
                <article key={t} className="grid min-w-0 grid-cols-[27px_minmax(0,1fr)] gap-2.5 border-b border-[#d6dad2] py-3.5">
                  <span className={`${mono} text-[10px] leading-normal text-[#535f17]`}>{String(++n).padStart(2, '0')}</span>
                  <div><h4 className="text-sm leading-[1.35] font-extrabold">{t}</h4><p className="mt-1 text-xs leading-[1.55] text-[#4d5c55] [overflow-wrap:anywhere]">{x}</p><small className={`mt-1.5 inline-flex ${mono} text-[9px] leading-[1.4] uppercase ${estado[k]}`}>{s}</small></div>
                </article>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-[22px] border-l-2 border-[#9daa57] bg-[#fafaf6] px-4 py-3.5 text-xs leading-[1.65] text-[#59665b]"><strong className="text-oscuro">{p.nota[0]}</strong> {p.nota[1]}</p>
      </div>
    </section>
  )
}
