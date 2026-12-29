// src/secciones/ssoma/Portada.tsx
// Foto de portada de SSOMA con el panel «Del campo a la gestión» y su pie.
import { portada as p } from '../../contenido/SsomaSecciones'
import type { TipoIconoErp } from '../erp/IconoErp'
import { Fila } from '../erp/piezas'
import Ventana from '../erp/Ventana'

export default function PortadaVisual() {
  const { imagen: i, panel: a } = p
  return (
    <figure className="m-0 min-w-0">
      <div className="relative aspect-[1.12] overflow-hidden rounded-lg border border-[#738078] bg-[#25312f] after:absolute after:top-3.5 after:left-3.5 after:z-2 after:size-[22px] after:border-t-2 after:border-l-2 after:border-lima after:content-[''] min-[621px]:aspect-[1.48]">
        <img src={i.src} alt={i.alt} width={1500} height={1000} fetchPriority="high" className="size-full object-cover object-[34%_center] min-[621px]:object-[34%_48%]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#0d17193b,transparent_60%),linear-gradient(0deg,#0d1719a8,transparent_58%)]" />
        <div className="absolute right-[9px] bottom-[9px] z-2 w-[min(300px,calc(100%-18px))] min-[621px]:right-3.5 min-[621px]:bottom-3.5">
          <Ventana tema="oscuro" aviso={a.marca} cuerpo="p-2.5">
            <strong className="block text-[13px]">{a.titulo}</strong>
            {a.pasos.map(([icono, t, s]) => <Fila key={t} icono={icono as TipoIconoErp} tono="lima" titulo={t} derecha={<span className="text-[10px] text-e-tenue">{s}</span>} clase="py-1.5" />)}
            <p className="mt-1.5 border-t border-e-linea pt-1.5 text-[10px] text-e-tenue">{a.pie}</p>
          </Ventana>
        </div>
      </div>
      <figcaption className="mt-[13px] flex flex-wrap justify-between gap-x-3.5 gap-y-1.5 font-mono text-xs leading-normal text-[#c5cfca]"><span className="text-lima">{i.pie[0]}</span><span>{i.pie[1]}</span></figcaption>
    </figure>
  )
}
