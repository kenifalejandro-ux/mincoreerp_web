import t from '../contenido/CentroDeSoporte'
import { fondosPortada } from './Portada'

export default function PortadaCentroSoporte() {
  return <section className={`relative isolate overflow-hidden bg-oscuro bg-cover px-margen py-[clamp(64px,8vw,120px)] text-blanco ${fondosPortada.servicios}`}>
    <img src="/maqueta/centro-de-soporte.svg" alt="" className="pointer-events-none absolute inset-0 -z-1 size-full object-cover object-right max-[1000px]:opacity-[.22]" />
    <p className="font-mono text-sm leading-[1.4] font-medium tracking-[.04em] text-blanco/80">{t.hero.etiqueta}</p>
    <h1 className="tipo-h1 mt-[18px]">{t.hero.titulo}{' '}<br /><em className="text-lima not-italic">{t.hero.acento}</em></h1>
    <p className="tipo-p mt-[18px] text-blanco/85">{t.hero.descripcion}</p>
  </section>
}
