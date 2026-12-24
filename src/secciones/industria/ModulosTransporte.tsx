import datos from '../../contenido/TransporteDeCarga'
import BarraCentral from '../../global/BarraCentral'
import Icono from '../../global/Icono'
import CabeceraBloque from './CabeceraBloque'
import EjemploTransporte from './EjemploTransporte'
import { ancho, columnasTransporte, cuerpo, diagonal, enlace, kicker, tramoTransporte } from './estilos'

export default function ModulosTransporte() {
  const { modulos, etiquetasModulo } = datos
  return <section id="modulos" aria-labelledby="transporte-modulos" className="scroll-mt-[120px] bg-white min-[721px]:scroll-mt-[66px]">
    <div className="border-b border-[#dbdfd5] pt-[clamp(54px,6vw,90px)] pb-[clamp(24px,3vw,44px)]"><div className={ancho}><CabeceraBloque datos={modulos} id="transporte-modulos" transporte /></div></div>
    {modulos.tarjetas.map((modulo, i) => {
      const oscuro = i % 2 === 1
      return <article id={modulo.id} key={modulo.id} aria-labelledby={`transporte-${modulo.id}`} className={`${tramoTransporte} relative py-[clamp(52px,5.8vw,88px)] ${oscuro ? 'bg-oscuro text-[#f7f8ef] [--accent:var(--color-lima)] [--linea:#36464a] [--muted:#bccac4] [--papel:#17272a]' : '[--accent:#899b0b] [--linea:#dbdfd5] [--muted:#54605a] [--papel:#f5f5ee]'}`}>
        <div className={`${ancho} ${columnasTransporte}`}>
          <div className={oscuro ? 'min-[721px]:col-start-2 min-[721px]:row-start-1' : ''}>
            <p className={`${kicker} text-[var(--muted)]`}>{modulo.etiqueta}</p>
            <h3 id={`transporte-${modulo.id}`} className="mt-3.5 mb-4 max-w-[16ch] text-[clamp(32px,4vw,57px)] leading-[1.02] font-semibold tracking-[-.061em] text-balance">{modulo.titulo}</h3>
            <p className={`${cuerpo} max-w-[44ch] text-[var(--muted)]`}>{modulo.descripcion}</p>
            <ul className="mt-[22px] border-t border-[var(--linea)]">{modulo.puntos.map(punto => <li key={punto} className="flex items-start gap-2.5 border-b border-[var(--linea)] py-2.5 text-sm leading-normal font-semibold"><Icono tipo="check" clase="mt-px size-[19px] shrink-0 rounded-full bg-lima p-[3px] text-oscuro" />{punto}</li>)}</ul>
            <p className={`tipo-p-chico my-5 border-l-2 py-2 pl-3 font-bold ${oscuro ? 'border-lima' : 'border-[#54624b]'}`}><span className="mb-1 block font-mono text-[10px] leading-[1.5] font-medium tracking-[.08em] text-[var(--muted)] uppercase">{etiquetasModulo.decision}</span>{modulo.decision}</p>
            <a href="#cierre" className={`${enlace} ${oscuro ? 'text-lima' : ''}`}>{etiquetasModulo.demo}<Icono tipo="diagonal" clase={diagonal} /></a>
          </div>
          <EjemploTransporte modulo={modulo} oscuro={oscuro} />
        </div>
        <BarraCentral solucion superficie={oscuro ? 'oscuro' : 'blanco'} />
      </article>
    })}
  </section>
}
