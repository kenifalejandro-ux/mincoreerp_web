// src/secciones/operaciones/Portada.tsx
// Portada de Operaciones: titular a la izquierda y «Consola de Operaciones» inclinada a la derecha.
import { Link } from 'react-router'
import t from '../../contenido/Operaciones'
import { portada } from '../../contenido/OperacionesSecciones'
import rutas from '../../contenido/rutas'
import BotonDemo from '../../global/BotonDemo'
import Icono from '../../global/Icono'
import Etiqueta from '../Etiqueta'
import { IconoOps, RutaConsola } from './dibujos'

const mono = 'font-mono'
const tarjeta = 'rounded-[10px] border border-white/12 bg-white/[.035]'

function Consola() {
  const c = portada.consola
  return (
    <div className="relative z-1 w-[min(100%,680px)] rounded-[25px] border border-white/17 bg-[linear-gradient(145deg,rgb(31_49_49/.92),rgb(12_24_26/.94))] p-[19px] shadow-[0_32px_100px_rgb(0_0_0/.38),inset_0_1px_rgb(255_255_255/.12)] max-[700px]:min-h-[355px] max-[700px]:rounded-[17px] max-[700px]:p-[11px] min-[1280px]:[transform:rotateY(-7deg)_rotateX(2deg)]">
      <div className="flex items-center justify-between gap-[15px] border-b border-white/12 px-[3px] pt-px pb-[13px]">
        <div className="flex items-center gap-[9px] text-xs font-bold"><IconoOps tipo="rejilla" className="size-[18px] text-lima" />Consola de Operaciones</div>
        <span className={`flex items-center gap-[7px] ${mono} text-[9px] tracking-[.06em] text-[#d7e1d6] uppercase max-[700px]:text-right`}><i className="size-1.5 rounded-full bg-lima shadow-[0_0_12px_#ddf500]" />{c.etiqueta}</span>
      </div>
      <div className="my-3 grid grid-cols-3 gap-2">
        {c.cifras.map((k, i) => (
          <div key={k.texto} className={`grid gap-[5px] px-[11px] py-2.5 max-[700px]:px-1.5 max-[700px]:py-2 ${tarjeta} ${i ? '' : 'border-lima/28 bg-lima/7'}`}>
            <span className={`${mono} text-[10px] text-[#b6c4bb]`}>{k.texto}</span>
            <strong className={`text-[clamp(19px,2vw,29px)] leading-none tracking-[-.06em] ${i ? '' : 'text-lima'}`}>{k.valor} <small className={`${mono} text-[9px] font-normal tracking-normal text-[#b6c4bb] max-[700px]:text-[8px]`}>{k.unidad}</small></strong>
          </div>
        ))}
      </div>
      <div className="relative min-h-[clamp(185px,19vw,255px)] overflow-hidden rounded-2xl border border-white/9 bg-[radial-gradient(ellipse_at_50%_45%,rgb(120_150_110/.12),transparent_60%),linear-gradient(145deg,rgb(255_255_255/.035),transparent)]">
        <RutaConsola className="absolute inset-0 size-full overflow-visible" />
        <div className="absolute top-[13px] left-[13px] z-1 grid gap-1 rounded-[5px] bg-oscuro/84 px-[7px] py-[5px]">
          <span className={`${mono} text-[8px] tracking-[.1em] text-[#bfccc2]`}>{c.ruta.etiqueta}</span>
          <strong className="text-[13px]">{c.ruta.titulo}</strong>
        </div>
        <span className={`absolute right-2.5 bottom-2.5 rounded-[4px] border border-lima/35 bg-oscuro px-2 py-[5px] ${mono} text-[9px] text-lima`}>{c.ruta.estado}</span>
      </div>
      <div className="mt-2.5 flex items-center gap-2.5 rounded-lg border border-white/12 px-[11px] py-[9px] text-[11px] max-[700px]:gap-[5px] max-[700px]:px-1.5">
        <IconoOps tipo="combustible" className="size-[18px] text-lima" />
        <span className="flex-1 text-[#b6c4bb]">{c.despacho.texto} <strong className="ml-1 text-white">{c.despacho.vale}</strong></span>
        <b className="whitespace-nowrap text-white">{c.despacho.cantidad}</b>
        <span className={`${mono} text-[9px] text-lima`}>{c.despacho.estado}</span>
      </div>
      <div className={`mt-[13px] flex items-center justify-between gap-3 border-t border-white/10 px-[3px] pt-[11px] ${mono} text-[8px] tracking-[.07em] text-[#b6c4bb] uppercase max-[700px]:text-[7px]`}>
        <span><strong className="font-medium text-lima">{c.pie[0]}</strong>{c.pie[1]}</span><span>{c.pie[2]}</span>
      </div>
    </div>
  )
}

export default function Portada() {
  const { hero } = t
  return (
    <section aria-labelledby="hero-titulo" className="relative isolate flex min-h-[850px] items-center overflow-hidden bg-oscuro px-margen pt-[130px] pb-[65px] text-white before:absolute before:inset-0 before:-z-2 before:bg-[radial-gradient(ellipse_at_73%_45%,rgb(61_86_72/.38),transparent_36%),radial-gradient(ellipse_at_15%_10%,rgb(53_69_59/.24),transparent_32%),linear-gradient(120deg,#0d1719_0%,#101e20_52%,#142326_100%)] before:content-[''] after:absolute after:inset-0 after:-z-1 after:bg-[linear-gradient(rgb(255_255_255/.07)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.07)_1px,transparent_1px)] after:bg-size-[72px_72px] after:opacity-[.22] after:mask-[linear-gradient(90deg,transparent,#000_48%,#000)] after:content-[''] max-[980px]:min-h-0 min-[701px]:pt-[155px] min-[701px]:pb-[85px] min-[981px]:pt-[170px] min-[981px]:pb-[110px]">
      <div className="mx-auto grid w-[min(100%,1460px)] items-center gap-[clamp(35px,6vw,100px)] min-[981px]:grid-cols-2 min-[1280px]:grid-cols-[minmax(400px,.92fr)_minmax(520px,1.08fr)]">
        <div className="relative z-2 max-w-[700px]">
          <Etiqueta tono="oscuro">{hero.etiqueta}</Etiqueta>
          <h1 id="hero-titulo" className="mt-[27px] text-[clamp(52px,15vw,76px)] leading-[.88] font-medium tracking-[-.085em] min-[701px]:text-[clamp(58px,7.3vw,104px)]"><em className="text-lima not-italic">{hero.titulo}</em></h1>
          <p className="mt-[23px] max-w-[550px] text-[15px] leading-[1.7] text-white/70 min-[701px]:mt-[30px] min-[701px]:text-[clamp(16px,1.35vw,19px)]">{hero.descripcion}</p>
          <div className="mt-[34px] flex flex-col items-start gap-5 min-[701px]:flex-row min-[701px]:items-center min-[701px]:gap-7">
            <BotonDemo texto={portada.acciones.principal} url={`${rutas.Operaciones}#contacto`} />
            <Link to={`${rutas.Operaciones}#capas`} className="inline-flex items-center gap-[9px] text-[13px] font-bold">{portada.acciones.secundaria}<Icono tipo="diagonal" clase="size-[15px] text-lima" /></Link>
          </div>
          <div className={`mt-[37px] flex items-center gap-2.5 ${mono} text-[10px] tracking-[.08em] text-white/45 uppercase before:h-px before:w-7 before:bg-lima before:content-[''] min-[701px]:mt-[60px]`}>{portada.nota}</div>
        </div>
        <div className="relative grid min-h-[385px] place-items-center [perspective:1200px] min-[701px]:min-h-[480px] min-[1280px]:min-h-[570px]">
          <Consola />
        </div>
      </div>
    </section>
  )
}
