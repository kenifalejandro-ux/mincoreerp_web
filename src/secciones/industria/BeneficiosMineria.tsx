import datos from '../../contenido/MineriaNoMetalica'
import Icono from '../../global/Icono'
import { ancho, bloque, contornos, kicker, numero, titulo } from './estilos'
import { aparicion } from './useAparicion'

export default function BeneficiosMineria() {
  const { beneficios } = datos
  return <section aria-labelledby="mineria-beneficios" className={`${bloque} ${contornos} bg-oscuro text-[#f7f8ef] before:opacity-40`}>
    <div className={ancho}>
      <p className={`${kicker} text-[#c6d0c3]`}>{beneficios.etiqueta}</p>
      <h2 id="mineria-beneficios" className={`${titulo} text-balance`}>{beneficios.titulo} <em className="text-lima not-italic">{beneficios.acento}</em><br /> {beneficios.final}</h2>
      <div className="mt-[clamp(30px,5vw,60px)] grid grid-cols-2 overflow-hidden rounded-xl border border-white/20 bg-[#111e20e8] min-[941px]:grid-cols-4">
        {beneficios.tarjetas.map((tarjeta, i) => <article key={tarjeta.titulo} data-aparicion="" className={`${aparicion} border-white/20 p-[clamp(18px,2.5vw,32px)] even:border-l max-[940px]:nth-[n+3]:border-t min-[941px]:not-first:border-l`}>
          <div className="flex items-center justify-between"><Icono tipo={tarjeta.icono} clase="size-[25px] text-lima" /><span className="font-mono text-[11px] text-[#afbcba]">{numero(i)}</span></div>
          <h3 className="mt-[25px] text-[clamp(17px,1.75vw,24px)] leading-[1.15] font-bold tracking-[-.04em]">{tarjeta.titulo}</h3>
          <p className="mt-2.5 text-sm leading-[1.6] text-[#c1cbc8]">{tarjeta.descripcion}</p>
        </article>)}
      </div>
    </div>
  </section>
}
