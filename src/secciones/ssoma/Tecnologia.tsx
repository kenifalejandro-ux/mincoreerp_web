// src/secciones/ssoma/Tecnologia.tsx
// «La conectividad puede variar» (tecnología) y los perfiles de acceso.
import { perfiles as p, tecnologia as t } from '../../contenido/SsomaSecciones'
import Etiqueta from '../Etiqueta'
import Lectura from '../ecosistema/Lectura'

const mono = 'font-mono'

export function Tecnologia() {
  return (
    <section id="tecnologia" aria-labelledby="tecnologia-titulo" className="scroll-mt-24 bg-[#fafaf6] px-margen py-[clamp(64px,7vw,108px)]">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-[clamp(36px,4.25vw,62px)] grid items-start gap-6 min-[900px]:grid-cols-2 min-[900px]:gap-[clamp(50px,6.5vw,100px)]">
          <div><Etiqueta>{t.etiqueta}</Etiqueta><h2 id="tecnologia-titulo" className="mt-3.5 max-w-[825px] text-[clamp(36px,4.2vw,62px)] leading-[1.02] font-bold tracking-[-.064em] text-balance">{t.titulo} <em className="text-[#535f17] not-italic">{t.acento}</em></h2></div>
          <p className="max-w-[575px] text-[clamp(14px,1.2vw,17px)] leading-[1.75] text-[#4d5c55] min-[900px]:pt-[22px]">{t.entrada}</p>
        </div>
        <div className="grid items-start gap-6 min-[1101px]:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] min-[1101px]:gap-[clamp(24px,4vw,62px)]">
          <div className="relative max-w-[620px] overflow-hidden rounded-[7px] bg-[#142426] p-5 text-white min-[1101px]:max-w-none">
            <small className={`${mono} text-[9px] leading-normal tracking-[.06em] text-[#aebeaa]`}>{t.visual.etiqueta}</small>
            <h3 className="mt-[9px] text-[23px] leading-[1.1] tracking-[-.04em]">{t.visual.titulo[0]}<br />{t.visual.titulo[1]}</h3>
            <div className="mt-5 grid items-center gap-[9px] min-[621px]:grid-cols-[1fr_auto_1fr]">
              {t.visual.nodos.flatMap(([a, b], i) => [
                ...(i ? [<div key="f" className="text-lg text-lima max-[620px]:rotate-90 max-[620px]:text-center">→</div>] : []),
                <div key={a} className="min-w-0 border border-white/19 bg-white/[.03] px-[9px] py-3"><strong className="block text-[11px]">{a}</strong><span className="mt-[5px] block text-[10px] leading-[1.45] text-[#bdc8be]">{b}</span></div>,
              ])}
            </div>
            <div className={`mt-4 border-t border-white/15 pt-2.5 ${mono} text-[9px] leading-normal text-[#bec8bd]`}>{t.visual.pie}</div>
          </div>
          <div className="border-t border-oscuro">
            {t.filas.map(([a, s, x], i) => (
              <article key={a} className="grid grid-cols-[27px_minmax(0,1fr)_auto] items-start gap-x-3.5 gap-y-2.5 border-b border-[#d6dad2] py-[15px]">
                <span className={`${mono} text-[10px] text-[#535f17]`}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-sm leading-[1.35]">{a}</h3><small className={`${mono} text-right text-[9px] leading-[1.4] text-[#5d6a5f] uppercase`}>{s}</small>
                <p className="col-span-full col-start-2 text-xs leading-[1.6] text-[#4d5c55]">{x}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Perfiles() {
  return (
    <Lectura id="perfiles" etiqueta={p.etiqueta} titulo={p.titulo} acento={p.acento} entrada={p.entrada}>
      <div className="border-t-2 border-oscuro">
        <p className={`pt-3 pb-1 ${mono} text-[11px] leading-normal tracking-[.08em] text-[#4d5c55] uppercase`}>{p.grupo}</p>
        {p.filas.map(([n, s, x], i) => (
          <article key={n} className="grid grid-cols-[23px_minmax(0,1fr)] items-start gap-x-[9px] gap-y-1 border-b border-[#d6dad2] py-3 min-[621px]:grid-cols-[20px_minmax(0,.72fr)_minmax(0,1.28fr)] min-[621px]:gap-[13px]">
            <span className={`${mono} pt-0.5 text-[11px] leading-normal text-[#535f17] max-[620px]:row-span-2`}>{String(i + 1).padStart(2, '0')}</span>
            <h3 className="text-[15px] leading-[1.35] font-extrabold">{n}{s && <small className={`ml-2 inline-block rounded-[3px] bg-[#f7f2e7] px-1.5 py-0.5 ${mono} text-[9px] font-normal text-[#85642b]`}>{s}</small>}</h3>
            <p className="text-sm leading-[1.6] text-[#4d5c55] max-[620px]:col-start-2">{x}</p>
          </article>
        ))}
        <p className="mt-[18px] text-xs leading-[1.6] text-[#4d5c55]">{p.nota}</p>
      </div>
    </Lectura>
  )
}
