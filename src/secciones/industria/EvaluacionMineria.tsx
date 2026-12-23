import datos from '../../contenido/MineriaNoMetalica'
import Icono from '../../global/Icono'
import CabeceraBloque from './CabeceraBloque'
import { ancho, bloque, numero } from './estilos'
import { aparicion } from './useAparicion'

export default function EvaluacionMineria() {
  const { evalua } = datos
  return <section id="evaluacion" aria-labelledby="mineria-evaluacion" className={`${bloque} bg-white`}>
    <div className={ancho}>
      <CabeceraBloque datos={evalua} id="mineria-evaluacion" />
      <div className="mt-[26px] grid gap-3 min-[721px]:mt-10 min-[721px]:grid-cols-3">
        {evalua.tarjetas.map((tarjeta, i) => <article key={tarjeta.titulo} data-aparicion="" className={`${aparicion} flex flex-col items-start gap-3 rounded-[10px] border border-[#dbdfd5] bg-[#f9faf5] p-[clamp(18px,2.4vw,32px)]`}>
          <div className="flex w-full items-center justify-between font-mono text-[11px] text-[#54605a]"><Icono tipo={tarjeta.icono} clase="box-content size-4 rounded-full bg-lima p-[9px] text-oscuro" /><span>{numero(i)} / 03</span></div>
          <h3 className="text-[clamp(17px,1.75vw,24px)] leading-[1.15] font-bold tracking-[-.04em]">{tarjeta.titulo}</h3>
          <p className="text-sm leading-[1.6] text-[#54605a]">{tarjeta.descripcion}</p>
          <p className="mt-auto w-full border-t border-[#dbdfd5] pt-3 text-[13px] leading-[1.5] font-bold"><strong className="mb-1 block font-mono text-[10px] leading-[1.4] font-medium tracking-[.08em] text-[#54605a] uppercase">{evalua.llevar}</strong>{tarjeta.llevar}</p>
        </article>)}
      </div>
    </div>
  </section>
}
