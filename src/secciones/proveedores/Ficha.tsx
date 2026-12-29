// src/secciones/proveedores/Ficha.tsx
// Cabecera y pestañas de la ficha del proveedor, igual que en el ERP. La usan la ficha y la gestión documental.
import { proveedorEjemplo as p } from '../../contenido/ProveedoresSecciones'
import IconoErp from '../erp/IconoErp'
import { Estado } from '../erp/piezas'

export function CabeceraProveedor() {
  return (
    <div className="mb-2 flex items-center gap-3">
      <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-xl bg-erp text-base font-extrabold text-erp-tinta">{p.siglas}</span>
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] leading-tight font-bold">{p.nombre} <Estado tono="ok">{p.estado}</Estado></p>
        <p className="mt-0.5 text-[11px] leading-snug text-e-tenue">{p.datos}</p>
        <p className="mt-0.5 flex items-center gap-1 text-[10px] leading-snug text-e-tenue"><IconoErp tipo="edificio" clase="size-3" />{p.ciudad}</p>
      </div>
    </div>
  )
}

export function Pestanas({ textos, activa = 0 }: { textos: string[]; activa?: number }) {
  return (
    <div className="mb-3 flex flex-wrap gap-x-1 border-b border-e-linea">
      {textos.map((t, i) => <span key={t} className={`-mb-px border-b-2 px-2 py-2 text-[11px] whitespace-nowrap ${i === activa ? 'border-[#84cc16] font-bold text-e-lima' : 'border-transparent text-e-tenue'}`}>{t}</span>)}
    </div>
  )
}
