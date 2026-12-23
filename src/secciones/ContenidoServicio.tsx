import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { contactosServicio, type Servicio } from '../contenido/servicios'
import BarraCentral from '../global/BarraCentral'
import Icono from '../global/Icono'
import Etiqueta from './Etiqueta'
import Preguntas from './Preguntas'

const bloque = 'scroll-mt-24 border-t border-[#dbdfd5] pt-[clamp(40px,4vw,60px)] mt-[clamp(56px,6vw,96px)]'
const titulo = 'mt-4 text-[clamp(26px,2.6vw,38px)] leading-[1.1] font-semibold tracking-[-.035em]'
const texto = 'mt-[18px] max-w-[44ch] text-[clamp(15px,1.37vw,18px)] leading-[1.65] text-[#54605a]'

export default function ContenidoServicio({ textos: t, ilustracion }: { textos: Servicio; ilustracion?: ReactNode }) {
  return <section id="contenido" className="relative isolate px-margen py-[clamp(56px,6vw,96px)]">
    <BarraCentral />
    <div className="relative z-2 mx-auto grid max-w-[1320px] items-start gap-[clamp(26px,8vw,120px)] min-[801px]:grid-cols-2">
      <div className="min-[801px]:sticky min-[801px]:top-[104px]"><h2 className="text-[clamp(36px,5vw,68px)] leading-none font-semibold tracking-[-.055em]">{t.encabezado.titulo}</h2>
        <Link to={t.encabezado.url} className="mt-[26px] inline-flex min-h-12 items-center gap-4 rounded-full bg-oscuro px-5 text-sm font-bold text-blanco hover:bg-lima hover:text-oscuro">{t.encabezado.accion}<Icono tipo="derecha" /></Link>
      </div>
      <div className="min-w-0">
        <section id="descripcion" className="scroll-mt-24"><Etiqueta>{t.general.etiqueta}</Etiqueta><h3 className={titulo}>{t.general.titulo}</h3><p className="mt-[26px] max-w-[35ch] text-[clamp(17px,1.8vw,24px)] leading-[1.4] font-bold tracking-[-.035em]">{t.general.entrada}</p>
          <ol className="mt-7 grid gap-7 border-y border-[#dbdfd5]">{t.general.tarjetas.map((item, i) => <li key={item.titulo} className="p-[22px]"><span className="mb-[22px] block font-mono text-[11px] font-medium text-lima">0{i + 1}</span><h4 className="text-[clamp(17px,1.75vw,24px)] leading-[1.15] font-bold tracking-[-.04em]">{item.titulo}</h4><p className="mt-2.5 text-sm text-[#54605a]">{item.descripcion}</p></li>)}</ol>
          {t.nota && <p className="mt-[22px] text-sm text-[#54605a]">{t.nota}</p>}
        </section>
        {t.caracteristicas.map((item, i) => <section key={item.etiqueta} id={`c${i + 1}`} className={bloque}><Etiqueta>{item.etiqueta}</Etiqueta><h3 className={titulo}>{item.titulo}</h3>{item.entrada && <p className={texto}>{item.entrada}</p>}
          {i === 0 && ilustracion}
          {item.tarjetas && <ul className="mt-7 max-w-[55ch] border-t border-[#dbdfd5]">{item.tarjetas.map(fila => <li className="flex items-start gap-3 border-b border-[#dbdfd5] py-3" key={fila.titulo}><span className="grid size-8 shrink-0 place-items-center rounded-md bg-lima"><Icono tipo="calidad" /></span><div><h4 className="mb-[3px] font-bold tracking-[-.025em]">{fila.titulo}</h4><p className="text-[13px] text-[#54605a]">{fila.descripcion}</p></div></li>)}</ul>}
        </section>)}
        <section id="faq" className={bloque}><Etiqueta>{t.faq.etiqueta}</Etiqueta><h3 className={`${titulo} mb-7`}>{t.faq.titulo}</h3><Preguntas preguntas={t.faq.preguntas} abrirPrimera /></section>
        <section id="cierre" className={bloque}><Etiqueta>{t.contacto.etiqueta}</Etiqueta><h3 className={titulo}>{t.contacto.titulo}</h3><p className={texto}>{t.contacto.entrada}</p><div className="mt-[26px] grid gap-3.5">{contactosServicio.map(({ texto, url }) => <a className="w-fit font-semibold [overflow-wrap:anywhere] hover:underline" key={url} href={url}>{texto}</a>)}</div></section>
      </div>
    </div>
  </section>
}
