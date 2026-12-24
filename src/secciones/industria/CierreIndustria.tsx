import BarraCentral from '../../global/BarraCentral'
import Icono from '../../global/Icono'
import { ancho, bloque, botonIndustria, columnasTransporte, contornos, cuerpo, diagonal, enlace, iconoBotonIndustria, kicker, titulo, tramoTransporte } from './estilos'

type Accion = { texto: string; url: string }
type Cierre = { etiqueta: string; titulo: string; entrada: string; demo: Accion; ventas: Accion }

export default function CierreIndustria({ datos: cierre, transporte = false }: { datos: Cierre; transporte?: boolean }) {
  return <section id="cierre" aria-labelledby="industria-cierre" className={`relative bg-lima ${transporte ? tramoTransporte : `${bloque} ${contornos} before:opacity-24 before:brightness-25`}`}>
    <div className={`${ancho} ${transporte ? columnasTransporte : 'grid items-end gap-[clamp(12px,1.7vw,24px)] min-[721px]:grid-cols-2 min-[721px]:gap-x-[calc(clamp(20px,5vw,80px)+2*clamp(12px,1.7vw,24px))]'}`}>
      <div><p className={`${kicker} text-[#263119] before:bg-oscuro`}>{cierre.etiqueta}</p><h2 id="industria-cierre" className={`tipo-h2 ${titulo} ${transporte ? 'max-w-[16ch] text-balance' : ''}`}>{cierre.titulo}</h2></div>
      <div><p className={`tipo-p ${cuerpo} text-[#263119]`}>{cierre.entrada}</p>
        <div className="mt-[22px] flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={cierre.demo.url} className={transporte ? botonIndustria : 'group/cta inline-flex min-h-11 items-center gap-3.5 rounded-full bg-oscuro py-1.5 pr-[7px] pl-[18px] text-sm font-bold text-white'}>{cierre.demo.texto}<Icono tipo="derecha" clase={transporte ? iconoBotonIndustria : 'size-[30px] rounded-full bg-lima p-[7px] text-oscuro group-hover/cta:bg-white'} /></a>
          <a href={cierre.ventas.url} className={enlace}>{cierre.ventas.texto}<Icono tipo="diagonal" clase={diagonal} /></a>
        </div>
      </div>
    </div>
    <BarraCentral solucion superficie="lima" />
  </section>
}
