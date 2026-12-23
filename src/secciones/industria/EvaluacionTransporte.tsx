import datos from '../../contenido/TransporteDeCarga'
import Icono from '../../global/Icono'
import CabeceraBloque from './CabeceraBloque'
import { ancho, numero, tramoTransporte } from './estilos'

export default function EvaluacionTransporte() {
  const { evaluacion } = datos
  return <section id="evaluacion" aria-labelledby="transporte-evaluacion" className={`${tramoTransporte} bg-white`}>
    <div className={ancho}>
      <CabeceraBloque datos={evaluacion} id="transporte-evaluacion" transporte />
      <ol className="mt-[clamp(26px,4vw,56px)] grid gap-3 min-[721px]:grid-cols-3">{evaluacion.puntos.map((punto, i) => <li key={punto.titulo} className="relative rounded-[10px] border border-[#dbdfd5] bg-[#f5f5ee] p-[clamp(16px,2.1vw,28px)]">
        <span className="grid size-[38px] place-items-center rounded-md bg-lima text-oscuro"><Icono tipo={punto.icono} /></span>
        <h3 className="mt-[22px] text-[clamp(17px,1.75vw,24px)] leading-[1.15] font-bold tracking-[-.04em]">{punto.titulo}</h3>
        <p className="mt-2.5 text-sm leading-[1.6] text-[#54605a]">{punto.entrada}</p>
        <span className="absolute top-[clamp(16px,2.1vw,28px)] right-[clamp(16px,2.1vw,28px)] font-mono text-[10px] leading-[1.5] font-medium tracking-[.08em] text-[#54605a]">{numero(i)}</span>
      </li>)}</ol>
    </div>
  </section>
}
