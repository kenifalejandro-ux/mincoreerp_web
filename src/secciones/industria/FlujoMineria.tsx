import datos from '../../contenido/MineriaNoMetalica'
import BarraCentral from '../../global/BarraCentral'
import Icono from '../../global/Icono'
import { ancho, bloque, cuerpo, diagonal, enlace, kicker, numero, titulo } from './estilos'

export default function FlujoMineria() {
  const { flujo } = datos
  return <section id="flujo" aria-labelledby="mineria-flujo" className={`${bloque} relative bg-[#101e21] text-[#f8f9f2]`}>
    <div className={`${ancho} grid items-center gap-[26px] min-[721px]:grid-cols-2 min-[721px]:gap-x-[calc(clamp(24px,5.2vw,82px)+2*clamp(10px,1.8vw,24px))]`}>
      <div>
        <p className={`${kicker} text-[#bccac4]`}>{flujo.etiqueta}</p>
        <h2 id="mineria-flujo" className={`${titulo} max-w-[10em]`}>{flujo.titulo} <em className="text-lima not-italic">{flujo.acento}</em></h2>
        <p className={`${cuerpo} mt-[18px] max-w-[37ch] text-[#cad5d0]`}>{flujo.entrada}</p>
        <a href="#evaluacion" className={`${enlace} mt-6 text-lima`}>{flujo.enlace}<Icono tipo="diagonal" clase={diagonal} /></a>
      </div>
      <div className="min-w-0 rounded-xl border border-[#3b4c4c] bg-[#17272a] px-[clamp(16px,2.5vw,32px)]">
        <div className="flex flex-wrap justify-between gap-x-3.5 gap-y-1.5 border-b border-[#3b4c4c] py-[17px] font-mono text-[10px] leading-[1.5] font-medium tracking-[.08em] text-[#bbc9c5] uppercase"><span className="text-lima">{flujo.ejemplo}</span><span>{flujo.ubicacion}</span></div>
        <ol className="divide-y divide-[#3b4c4c]">{flujo.pasos.map((paso, i) => <li key={paso.codigo} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-[clamp(9px,1.4vw,18px)] py-5">
          <span className="grid size-[34px] place-items-center rounded-md bg-lima/9 text-lima"><Icono tipo={paso.icono} /></span>
          <div>
            <p className="font-mono text-[10px] leading-[1.5] tracking-[.08em] text-[#aebfba] uppercase">{paso.categoria}</p>
            <h3 className="mt-[3px] text-base leading-[1.16] font-bold tracking-[-.03em]">{paso.titulo}</h3>
            <p className="mt-[7px] text-[13px] leading-normal text-[#c6d1cc]">{paso.entrada}</p>
            <span className="mt-2.5 inline-flex items-center gap-2 rounded-[5px] border border-[#3b4c4c] px-[9px] py-[5px] font-mono text-[10px] leading-[1.4] tracking-[.06em] text-[#c6d1cc] uppercase"><b className="font-medium text-lima">{paso.codigo}</b>{paso.estado}</span>
          </div>
          <span aria-hidden="true" className="font-mono text-[10px] leading-[1.5] tracking-[.08em] text-[#aebfba]">{numero(i)}</span>
        </li>)}</ol>
      </div>
    </div>
    <BarraCentral solucion superficie="oscuro" />
  </section>
}
