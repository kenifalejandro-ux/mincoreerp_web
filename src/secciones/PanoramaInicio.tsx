import { Link } from 'react-router'
import { cabecera } from '../contenido/global'
import t from '../contenido/Inicio'
import Icono from '../global/Icono'
import Etiqueta from './Etiqueta'

export default function PanoramaInicio() {
  const p = t.panorama
  return <div id="panoramica" className="relative isolate mt-16 flex flex-col gap-4 overflow-hidden bg-oscuro px-6 py-10 text-blanco min-[1001px]:block min-[1001px]:min-h-[680px] min-[1001px]:p-0">
    <div className="absolute inset-0 -z-1 bg-[linear-gradient(180deg,rgb(13_23_25/.55),rgb(13_23_25/.3)_40%,rgb(13_23_25/.8)),url(/maqueta/f5ccbd3758-mincore-mine-hero.png)] bg-cover bg-center" />
    <div className="min-[1001px]:absolute min-[1001px]:top-11 min-[1001px]:left-12"><Etiqueta tono="oscuro">{p.etiqueta}</Etiqueta><div className="mt-[18px] flex items-center gap-3 text-[34px] font-medium tracking-[-.04em]"><img className="size-14 object-contain" src="/maqueta/2f6c7ab627-logo-mincore.png" alt="" /><span>{cabecera.marca}<b className="text-lima">{cabecera.erp}</b></span></div></div>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute inset-0 hidden size-full min-[1001px]:block"><path d="M25.2 43H46L54 57M74.8 43H58L48 62" fill="none" stroke="white" strokeOpacity=".85" strokeWidth="1.2" vectorEffect="non-scaling-stroke" /></svg>
    {['top-[57%] left-[54%]', 'top-[62%] left-[48%]'].map(pos => <span key={pos} className={`absolute hidden -translate-1/2 min-[1001px]:block ${pos}`}><Icono tipo="mas" /></span>)}
    {p.tarjetas.map(({ titulo, descripcion, enlace, url }, i) => <article key={url} className={`border-l-[3px] border-lima bg-oscuro/72 p-[18px] backdrop-blur-[6px] min-[1001px]:absolute min-[1001px]:top-[36%] min-[1001px]:w-[300px] ${i ? 'min-[1001px]:right-12' : 'min-[1001px]:left-12'}`}><h3 className="flex items-center justify-between gap-3 text-[15px] font-semibold">{titulo}<Link to={url} aria-label={enlace} className="grid size-[30px] shrink-0 place-items-center rounded-full bg-blanco/18 hover:bg-lima hover:text-oscuro"><Icono tipo="diagonal" clase="size-3.5" /></Link></h3><p className="mt-2.5 text-xs leading-[1.55] text-blanco/78">{descripcion}</p></article>)}
    <h2 className="mt-10 max-w-[12em] text-[clamp(36px,4.4vw,62px)] leading-[1.02] font-medium tracking-[-.04em] min-[1001px]:absolute min-[1001px]:bottom-12 min-[1001px]:left-12 min-[1001px]:max-w-[calc(100%-555px)] min-[1240px]:max-w-[12em]">{p.titulo}</h2>
    <article className="flex bg-oscuro/72 backdrop-blur-[6px] min-[1001px]:absolute min-[1001px]:right-12 min-[1001px]:bottom-12 min-[1001px]:w-[460px]"><div className="px-[22px] py-5"><h3 className="text-[17px] font-semibold text-lima">{p.historia}</h3><p className="mt-2.5 text-xs leading-[1.55] text-blanco/80">{p.texto}</p></div><img src="/maqueta/335980bc8f-cantera.jpg" alt="" loading="lazy" className="w-[min(32%,170px)] shrink-0 object-cover min-[1001px]:w-[170px]" /></article>
  </div>
}
