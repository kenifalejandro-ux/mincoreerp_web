import datos from '../../contenido/TransporteDeCarga'
import BarraCentral from '../../global/BarraCentral'
import Icono from '../../global/Icono'
import TelefonoCampo from '../TelefonoCampo'
import { ancho, columnasTransporte, cuerpo, kicker, titulo, tramoTransporte } from './estilos'

export default function FlujoTransporte() {
  const { flujo } = datos
  return <section id="flujo" aria-labelledby="transporte-flujo" className={`${tramoTransporte} relative bg-oscuro text-[#f7f8ef]`}>
    <div className={`${ancho} ${columnasTransporte}`}>
      <div>
        <p className={`${kicker} text-[#bccac4]`}>{flujo.etiqueta}</p>
        <h2 id="transporte-flujo" className={`${titulo} max-w-[16ch] text-balance`}>{flujo.titulo} <em className="text-lima not-italic">{flujo.acento}</em></h2>
        <p className={`${cuerpo} mt-5 max-w-[44ch] text-[#bccac4]`}>{flujo.entrada}</p>
        <ol className="mt-[25px] max-w-[55ch] border-t border-[#36464a]">{flujo.pasos.map(paso => <li key={paso.codigo} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 border-b border-[#36464a] py-3"><span className="grid size-8 place-items-center rounded-md bg-lima text-oscuro"><Icono tipo={paso.icono} /></span><div><h3 className="mb-[3px] flex flex-wrap items-baseline gap-x-3 gap-y-1.5 text-base font-bold tracking-[-.025em]">{paso.titulo}<span className="font-mono text-[10px] leading-[1.5] font-medium tracking-[.08em] text-[#bccac4] uppercase">{paso.codigo}</span></h3><p className="text-[13px] leading-[1.6] text-[#bccac4]">{paso.entrada}</p></div></li>)}</ol>
      </div>
      <TelefonoCampo textos={flujo} />
    </div>
    <BarraCentral solucion superficie="oscuro" />
  </section>
}
