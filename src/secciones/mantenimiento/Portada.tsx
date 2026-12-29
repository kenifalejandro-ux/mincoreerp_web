// src/secciones/mantenimiento/Portada.tsx
// Foto de portada con el «Centro de mantenimiento» (consola ilustrativa) montado sobre la esquina.
import { portada as p } from '../../contenido/MantenimientoSecciones'
import { Estado, Fila, lleno, Tarjeta, Titulo, type Tono } from '../erp/piezas'
import Ventana from '../erp/Ventana'

const tonos: Tono[] = ['ok', 'alerta', 'mal']

export default function PortadaVisual() {
  const c = p.consola
  return (
    <div className="relative min-w-0 pb-[29px] max-[620px]:pb-0">
      <div className="relative aspect-[1.44] overflow-hidden rounded-lg border border-[#334155] bg-[#192526] after:pointer-events-none after:absolute after:top-3.5 after:left-3.5 after:size-[22px] after:border-t-2 after:border-l-2 after:border-lima after:content-['']">
        <img src={p.imagen} alt="" width={1536} height={864} fetchPriority="high" className="size-full object-cover" />
      </div>
      <div className="absolute right-5 bottom-0 z-2 w-[min(calc(100%-40px),375px)] max-[620px]:static max-[620px]:mx-auto max-[620px]:mt-3">
        <Ventana tema="oscuro" aviso={c.etiqueta}>
          <Titulo nota={`${c.intro[0]} · ${c.intro[2]}`}>{c.titulo}</Titulo>
          <div className="grid grid-cols-3 gap-1.5">
            {c.estados.map(([t, s], i) => <Tarjeta key={t} clase="p-2 [overflow-wrap:anywhere]"><i className={`block size-2 rounded-full ${lleno[tonos[i]]}`} /><strong className="mt-1.5 block text-[11px] leading-tight">{t}</strong><small className="mt-1 block text-[10px] leading-tight text-e-tenue">{s}</small></Tarjeta>)}
          </div>
          <Tarjeta clase="mt-1.5 px-2.5 py-0.5"><Fila icono="llave" tono="lima" titulo={c.ot[0]} nota={c.ot[1]} derecha={<Estado tono="info">{c.ot[2]}</Estado>} clase="py-2" /></Tarjeta>
          <p className="mt-2 text-[10px] text-e-tenue">{c.pie[0]}</p>
        </Ventana>
      </div>
    </div>
  )
}
