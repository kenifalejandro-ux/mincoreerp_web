import { useRef, useState } from 'react'
import { Link } from 'react-router'
import t from '../contenido/Inicio'
import rutas from '../contenido/rutas'
import BarraCentral from '../global/BarraCentral'
import Icono from '../global/Icono'
import PantallaProducto from './escenas/PantallaProducto'

const nombres = ['erp', 'analytics'] as const
const etiqueta = 'block font-mono text-[10px] tracking-[.14em] text-[#545756] uppercase'

export default function PanelProducto() {
  const [pestana, setPestana] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const p = t.pestanasProducto
  return <section id="producto" className="scroll-mt-24 bg-oscuro pt-20">
    <h2 className="px-margen text-center text-[clamp(30px,3.4vw,48px)] leading-[1.18] tracking-[-.04em] text-blanco">{p.titulo[0]} <em className="text-lima not-italic">{p.titulo[1]}</em>,<br />{p.titulo[2]}</h2>
    <div role="tablist" aria-label={p.etiqueta} className="relative z-2 mx-auto mt-9 -mb-[46px] grid w-[min(720px,calc(100%-2*var(--spacing-margen)))] grid-cols-2 gap-2">
      {nombres.map((nombre, i) => <button key={nombre} ref={el => { tabs.current[i] = el }} role="tab" type="button" id={`tab-${nombre}`} aria-controls={`panel-${nombre}`} aria-selected={pestana === i} tabIndex={pestana === i ? 0 : -1} onClick={() => setPestana(i)} onKeyDown={e => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return
        e.preventDefault()
        const siguiente = e.key === 'Home' ? 0 : e.key === 'End' ? 1 : 1 - i
        setPestana(siguiente)
        tabs.current[siguiente]?.focus()
      }} className="grid h-[92px] cursor-pointer place-items-center rounded-[11px] border border-dashed border-[#b7bdb9] bg-blanco px-1 text-[clamp(15px,2.3vw,33px)] tracking-[-.04em] aria-selected:border-solid aria-selected:border-oscuro aria-selected:bg-lima"><span>{p.marca}<b>{p[nombre]}</b></span></button>)}
    </div>
    <div className="bg-fondo-claro px-margen pt-[110px] pb-[90px] text-oscuro">
      {nombres.map((nombre, i) => <div key={nombre} role="tabpanel" id={`panel-${nombre}`} aria-labelledby={`tab-${nombre}`} hidden={pestana !== i} tabIndex={0} className="relative grid items-start gap-12 min-[901px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <BarraCentral superficie="claro" portada />
        <div><span className={etiqueta}>{t.producto[nombre]}</span>
          <p className="mt-6 max-w-[560px] text-[clamp(16px,1.5vw,20px)] leading-normal">{i ? t.producto.descripcionAnalytics : t.producto.descripcionErp}</p>
          {i === 1 && <p className="mt-6 max-w-[560px] text-[clamp(16px,1.5vw,20px)] leading-normal">{p.detalleAnalytics}</p>}
          <h3 className={`mt-9 ${etiqueta}`}>{t.producto.caracteristicas}</h3>
          <ul className="mt-[18px] grid gap-3">{(i ? t.producto.listaAnalytics : t.producto.listaErp).map(item => <li className="flex items-center gap-3 text-[clamp(15px,1.4vw,18px)]" key={item}><Icono tipo="calidad" clase="size-6 shrink-0 rounded-full bg-lima p-[5px]" />{item}</li>)}</ul>
          <div className="mt-[34px] mb-7 max-w-[560px] border-t border-dotted border-[#8a918c]" />
          <Link to={i ? rutas.Mantenimiento : rutas.Operaciones} className="inline-flex rounded-full bg-lima px-6 py-3.5 text-sm font-semibold hover:underline">{t.producto.mas}</Link>
        </div>
        <PantallaProducto analytics={i === 1} />
      </div>)}
    </div>
  </section>
}
