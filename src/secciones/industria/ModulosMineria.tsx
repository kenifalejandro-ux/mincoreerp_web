import datos from '../../contenido/MineriaNoMetalica'
import BarraCentral from '../../global/BarraCentral'
import Icono from '../../global/Icono'
import CabeceraBloque from './CabeceraBloque'
import { ancho, cuerpo, diagonal, enlace, numero } from './estilos'
import { aparicion } from './useAparicion'

export default function ModulosMineria() {
  const { modulos } = datos
  return <section id="modulos" aria-labelledby="mineria-modulos" className="scroll-mt-[98px] bg-white min-[721px]:scroll-mt-[72px]">
    <div className={`${ancho} pt-[clamp(66px,7vw,108px)] pb-[clamp(10px,2vw,24px)]`}><CabeceraBloque datos={modulos} id="mineria-modulos" /></div>
    {modulos.fichas.map((ficha, i) => {
      const oscuro = i % 2 === 1
      return <article id={ficha.id} aria-labelledby={`${ficha.id}-titulo`} key={ficha.id} className={`group relative scroll-mt-[98px] py-[clamp(46px,6vw,88px)] min-[721px]:scroll-mt-[66px] ${oscuro ? 'bg-[#0d1719] text-[#f7f8ef] [--linea:#36464a] [--muted:#bccac4] [--simbolo:var(--color-lima)]' : '[--linea:#dbdfd5] [--muted:#54605a] [--simbolo:#50680b]'}`}>
        <div className={`${ancho} grid items-center gap-8 min-[721px]:grid-cols-2 min-[721px]:gap-x-[calc(clamp(24px,4.4vw,64px)+2*clamp(10px,1.8vw,24px))]`}>
          <div data-aparicion="" className={`${aparicion} ${oscuro ? 'min-[721px]:col-start-2 min-[721px]:row-start-1' : ''}`}>
            <p className="inline-flex items-center gap-[9px] rounded-full border border-[var(--linea)] px-[11px] py-[7px] font-mono text-[11px] leading-[1.4] font-medium tracking-[.06em] text-[var(--muted)] uppercase"><Icono tipo={ficha.icono} clase="size-4 text-[var(--simbolo)]" />{numero(i)} / {ficha.nombre}</p>
            <h3 id={`${ficha.id}-titulo`} className="mt-[17px] max-w-[15em] text-[clamp(32px,4vw,57px)] leading-[1.03] font-semibold tracking-[-.059em] text-balance">{ficha.titulo}</h3>
            <p className={`${cuerpo} mt-[17px] text-[var(--muted)]`}>{ficha.entrada}</p>
            <ul className="mt-[22px] border-t border-[var(--linea)]">{ficha.puntos.map(punto => <li className="flex items-start gap-[11px] border-b border-[var(--linea)] py-[11px] text-sm leading-normal font-semibold" key={punto}><Icono tipo="check" clase="mt-px size-[19px] shrink-0 rounded-full bg-lima p-[3px] text-oscuro" />{punto}</li>)}</ul>
            <div className={`mt-[22px] mb-6 flex items-start gap-2.5 border-l-[3px] px-3.5 py-3 text-[13px] leading-[1.45] font-bold ${oscuro ? 'border-lima bg-[#17272a]' : 'border-[#a5b80e] bg-[#eef1e4]'}`}><Icono tipo="grafico" clase="mt-0.5 size-4 shrink-0 text-[var(--simbolo)]" /><span><strong className="mb-1 block font-mono text-[10px] leading-[1.35] font-medium tracking-[.09em] text-[var(--muted)]">{modulos.decision}</strong>{ficha.decision}</span></div>
            <a href="#cierre" className={enlace}>{modulos.demo}<Icono tipo="diagonal" clase={diagonal} /></a>
          </div>
          <figure data-aparicion="" className={`${aparicion} ${oscuro ? 'min-[721px]:col-start-1 min-[721px]:row-start-1' : ''}`}>
            <div className="relative isolate aspect-[4/3] overflow-hidden rounded-[15px] bg-[#313d36] after:pointer-events-none after:absolute after:inset-x-0 after:top-[55%] after:bottom-0 after:bg-gradient-to-b after:from-transparent after:to-[#0d1719c4]">
              <img src={ficha.imagen} alt={ficha.alt} loading="lazy" className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-600 motion-safe:group-hover:scale-[1.03]" />
              <span className="absolute top-3.5 right-3.5 z-2 rounded-[5px] border border-white/30 bg-[#0d1719d9] px-2.5 py-[7px] font-mono text-[10px] leading-[1.2] tracking-[.06em] text-white">{numero(i)} / 04</span>
              <div className="absolute bottom-[clamp(12px,1.8vw,20px)] left-[clamp(12px,1.8vw,20px)] z-2 flex max-w-[calc(100%-24px)] items-center gap-3 rounded-[10px] border border-white/24 bg-[#0d1719e6] py-2.5 pr-3.5 pl-2.5 text-white backdrop-blur-[8px]">
                <span className="grid size-[34px] shrink-0 place-items-center rounded-lg bg-lima text-oscuro"><Icono tipo={ficha.icono} /></span>
                <div><span className="block font-mono text-[9px] leading-[1.4] font-medium tracking-[.09em] text-[#c6d0c3]">{ficha.ejemplo.etiqueta}</span><strong className="block text-sm leading-[1.25] tracking-[-.02em]">{ficha.ejemplo.titulo}</strong><span className="block text-xs text-[#c6d0c3]">{ficha.ejemplo.entrada}</span></div>
              </div>
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-[7px] font-mono text-[10px] leading-[1.4] tracking-[.06em] text-[var(--muted)] uppercase"><span className="before:mr-2 before:inline-block before:size-[7px] before:rotate-45 before:bg-[var(--simbolo)]">{ficha.pie}</span><span>{modulos.pie}</span></figcaption>
          </figure>
        </div>
        <BarraCentral solucion superficie={oscuro ? 'oscuro' : 'blanco'} />
      </article>
    })}
  </section>
}
