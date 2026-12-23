// src/global/Pie.tsx
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cabecera, nombres, pie } from '../contenido/global'
import rutas from '../contenido/rutas'
import Marca from './Marca'

function Columna({ titulo, children }: { titulo: string; children: ReactNode }) {
  return <div className="flex min-w-0 flex-col gap-3.5 text-[15px] text-blanco/78 [&_a:hover]:text-lima">
    <h2 className="mb-2 font-mono text-[11px] font-medium tracking-[.14em] text-lima uppercase">{titulo}</h2>{children}
  </div>
}
export default function Pie() {
  return <footer className="border-t-4 border-lima bg-oscuro px-margen pt-14 pb-9 text-blanco md:pt-[90px]">
    <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr] lg:gap-[clamp(24px,4.1vw,60px)]">
      <div><Marca pie /><p className="mt-[22px] max-w-[320px] text-[15px] leading-[1.6] text-blanco/62">{pie.frase}</p>
        <div className="mt-7 flex gap-3">
          <span aria-label={pie.facebook} role="img" className="grid size-[42px] place-items-center rounded-full border border-blanco/30"><svg className="size-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 21v-8h3l.5-3H14V8c0-1 .4-2 2-2h2V3h-3c-3 0-5 2-5 5v2H7v3h3v8Z" /></svg></span>
          <span aria-label={pie.linkedin} role="img" className="grid size-[42px] place-items-center rounded-full border border-blanco/30"><svg className="size-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 8h3v12H4zm1.5-5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zM10 8h3v1.6c.6-1 1.6-1.8 3.3-1.8 3.5 0 3.7 2.3 3.7 5V20h-3v-6.3c0-1.5-.3-2.9-2-2.9-1.8 0-2 1.5-2 2.8V20h-3z" /></svg></span>
        </div>
      </div>
      <Columna titulo={pie.soluciones}>{(['MineriaNoMetalica', 'TransporteDeCarga', 'Pymes'] as const).map(p => <Link key={p} to={rutas[p]}>{nombres[p]}</Link>)}</Columna>
      <Columna titulo={pie.plataforma}><Link to={`${rutas.Inicio}#producto`}>{pie.producto}</Link><span aria-disabled="true">{cabecera.analytics}</span><Link to={`${rutas.Inicio}#faq`}>{pie.faq}</Link></Columna>
      <Columna titulo={pie.contacto}><a href={`mailto:${pie.correo}`} className="wrap-anywhere">{pie.correo}</a><a href="tel:+51933838793">{pie.celular}</a><span>{pie.ubicacion}</span></Columna>
    </div>
    <div className="mt-[70px] flex flex-wrap justify-between gap-5 border-t border-blanco/12 pt-6 text-xs text-blanco/50"><div className="flex flex-wrap gap-x-3.5 gap-y-2.5"><span>{pie.derechos}</span><span>{pie.privacidad}</span><span>{pie.condiciones}</span><a href="https://portal.mincoreerp.com.pe" rel="noopener" className="text-lima hover:underline">Ingresar al ERP</a></div><span>{pie.lugar}</span></div>
  </footer>
}
