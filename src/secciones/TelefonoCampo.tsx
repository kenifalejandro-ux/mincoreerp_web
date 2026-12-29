// src/secciones/TelefonoCampo.tsx
import { useState } from 'react'
import type contenido from '../contenido/TransporteDeCarga'
import Celular from './erp/Celular'
import IconoErp, { type TipoIconoErp } from './erp/IconoErp'
import { CabeceraApp } from './erp/movil'
import { Estado, Fila, Placa, Tarjeta, type Tono } from './erp/piezas'

const iconos: TipoIconoErp[] = ['checklist', 'llave', 'calendario']
const tonos: Tono[] = ['mal', 'info', 'alerta']

export default function TelefonoCampo({ textos: t }: { textos: typeof contenido.flujo }) {
  const [activa, setActiva] = useState(0)
  const p = t.pantallas[activa]
  return <figure className="min-w-0 overflow-hidden rounded-xl border border-[#334155] bg-[#142021] bg-[radial-gradient(ellipse_at_center,#badc1e1f,transparent_70%),radial-gradient(circle,#334155_1px,transparent_1px)] bg-size-[auto,16px_16px]">
    <div className="px-4 py-[clamp(20px,3vw,40px)]">
      <Celular>
        <CabeceraApp />
        <div className="flex min-h-[430px] flex-col p-3">
          <div role="group" aria-label={t.controles} className="grid grid-cols-3 gap-1 rounded-xl border border-e-linea bg-e-papel p-1">
            {t.pantallas.map(({ pestana }, i) => <button type="button" key={pestana} aria-pressed={activa === i} onClick={() => setActiva(i)} className="grid min-h-11 cursor-pointer place-content-center justify-items-center gap-0.5 rounded-lg text-[11px] font-bold text-e-tenue aria-pressed:bg-erp aria-pressed:text-erp-tinta"><IconoErp tipo={iconos[i]} clase="size-3.5" />{pestana}</button>)}
          </div>
          <div aria-live="polite" aria-atomic="true" className="mt-3">
            <div className="flex items-center justify-between gap-2"><Placa>{p.unidad}</Placa><Estado tono={tonos[activa]}>{p.estado}</Estado></div>
            <h3 className="mt-2.5 text-lg leading-tight font-bold tracking-[-.02em]">{p.titulo}</h3><p className="mb-2.5 text-[11px] text-e-tenue">{p.id}</p>
            <Tarjeta clase="px-3 py-1">{p.items.map(({ nombre, estado, tono, icono }) => <Fila key={nombre} titulo={nombre} nota={estado} icono={icono as TipoIconoErp} tono={tono as Tono} />)}</Tarjeta>
            <p className="mt-2.5 flex items-start gap-2 rounded-xl bg-oscuro p-2.5 text-[11px] leading-snug text-white"><IconoErp tipo="flecha" clase="mt-px size-3.5 text-erp" />{p.nota}</p>
          </div>
          <span aria-hidden="true" className="mt-auto block rounded-2xl bg-erp py-2.5 text-center text-xs font-extrabold text-erp-tinta">{p.boton}</span>
        </div>
      </Celular>
    </div>
    <figcaption className="flex flex-wrap justify-between gap-x-3 gap-y-1 border-t border-[#334155] bg-oscuro px-3.5 py-3 font-mono text-[10px] leading-[1.4] font-medium text-[#cbd5e1] uppercase"><span className="before:mr-1.5 before:inline-block before:size-1.5 before:rounded-full before:bg-lima">{t.pie[0]}</span><span>{t.pie[1]}</span></figcaption>
  </figure>
}
