import datos from '../../contenido/MineriaNoMetalica'
import BarraCentral from '../../global/BarraCentral'
import Icono from '../../global/Icono'
import IconoErp, { type TipoIconoErp } from '../erp/IconoErp'
import { Estado, Rotulo, type Tono } from '../erp/piezas'
import Ventana from '../erp/Ventana'
import { ancho, bloque, cuerpo, diagonal, enlace, kicker, titulo } from './estilos'

const iconos: TipoIconoErp[] = ['checklist', 'escudo', 'llave', 'caja']
const tonos: Tono[] = ['alerta', 'mal', 'info', 'ok']

export default function FlujoMineria() {
  const { flujo } = datos
  return <section id="flujo" aria-labelledby="mineria-flujo" className={`${bloque} relative bg-[#101e21] text-[#f8f9f2]`}>
    <div className={`${ancho} grid items-center gap-[26px] min-[721px]:grid-cols-2 min-[721px]:gap-x-[calc(clamp(24px,5.2vw,82px)+2*clamp(10px,1.8vw,24px))]`}>
      <div>
        <p className={`${kicker} text-[#bccac4]`}>{flujo.etiqueta}</p>
        <h2 id="mineria-flujo" className={`tipo-h2 ${titulo} max-w-[10em]`}>{flujo.titulo} <em className="text-lima not-italic">{flujo.acento}</em></h2>
        <p className={`tipo-p ${cuerpo} mt-[18px] max-w-[37ch] text-[#cad5d0]`}>{flujo.entrada}</p>
        <a href="#evaluacion" className={`${enlace} mt-6 text-lima`}>{flujo.enlace}<Icono tipo="diagonal" clase={diagonal} /></a>
      </div>
      <Ventana tema="oscuro" aviso={flujo.ejemplo}>
        <Rotulo>{flujo.ubicacion}</Rotulo>
        <ol className="mt-2 grid gap-2">{flujo.pasos.map((paso, i) => <li key={paso.codigo} className="flex items-start gap-3 rounded-xl border border-e-linea bg-e-papel p-3 @min-[440px]:p-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-erp text-erp-tinta"><IconoErp tipo={iconos[i]} /></span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1"><Rotulo>{paso.categoria}</Rotulo><Estado tono={tonos[i]}>{paso.estado}</Estado></div>
            <h3 className="tipo-h3 mt-1">{paso.titulo}</h3>
            <p className="tipo-p-chico mt-1.5 text-[#cbd5e1]">{paso.entrada}</p>
            <p className="mt-2 font-mono text-[11px] text-e-lima">{paso.codigo}</p>
          </div>
        </li>)}</ol>
      </Ventana>
    </div>
    <BarraCentral solucion superficie="oscuro" />
  </section>
}
