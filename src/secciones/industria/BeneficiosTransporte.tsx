import datos from '../../contenido/TransporteDeCarga'
import CabeceraBloque from './CabeceraBloque'
import { ancho, numero, tramoTransporte } from './estilos'

export default function BeneficiosTransporte() {
  const { beneficios } = datos
  return <section aria-labelledby="transporte-beneficios" className={`${tramoTransporte} bg-oscuro text-[#f7f8ef]`}>
    <div className={ancho}>
      <CabeceraBloque datos={beneficios} id="transporte-beneficios" transporte oscuro />
      <div className="mt-[clamp(26px,4vw,56px)] grid grid-cols-2 border-y border-[#36464a] min-[941px]:grid-cols-4">{beneficios.puntos.map((punto, i) => <article key={punto.titulo} className="border-[#36464a] px-3 py-[22px] even:border-l min-[421px]:px-[22px] max-[940px]:nth-[n+3]:border-t min-[941px]:not-first:border-l">
        <span className="mb-[22px] block font-mono text-[11px] leading-[1.4] font-medium text-lima">{numero(i)}</span>
        <h3 className="text-[clamp(17px,1.75vw,24px)] leading-[1.15] font-bold tracking-[-.04em]">{punto.titulo}</h3>
        <p className="mt-2.5 text-sm leading-[1.6] text-[#bccac4]">{punto.entrada}</p>
      </article>)}</div>
    </div>
  </section>
}
