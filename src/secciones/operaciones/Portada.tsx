// src/secciones/operaciones/Portada.tsx
// Portada de Operaciones: titular a la izquierda y «Consola de Operaciones» inclinada a la derecha.
import { Link } from 'react-router'
import t from '../../contenido/Operaciones'
import { portada } from '../../contenido/OperacionesSecciones'
import rutas from '../../contenido/rutas'
import BotonDemo from '../../global/BotonDemo'
import Icono from '../../global/Icono'
import Etiqueta from '../Etiqueta'
import IconoErp from '../erp/IconoErp'
import { Estado, Rotulo, Tarjeta } from '../erp/piezas'
import Ventana, { type OpcionMenu } from '../erp/Ventana'
import { RutaConsola } from './dibujos'

const mono = 'font-mono'

function Consola() {
  const c = portada.consola
  return (
    <div className="relative z-1 w-[min(100%,680px)] min-[1280px]:[transform:rotateY(-7deg)_rotateX(2deg)]">
      <Ventana tema="oscuro" aviso={c.etiqueta} menu={c.menu as OpcionMenu[]} activa={1}>
        <strong className="mb-3 block text-[17px] leading-tight">{c.titulo}</strong>
        <div className="grid grid-cols-3 gap-2">
          {c.cifras.map((k) => <Tarjeta key={k.texto} clase="p-2.5"><span className="block text-[11px] leading-tight text-e-tenue">{k.texto}</span><strong className="mt-1 block text-[clamp(20px,2vw,26px)] leading-none">{k.valor} <small className="text-[10px] font-medium text-e-tenue max-[420px]:block">{k.unidad}</small></strong></Tarjeta>)}
        </div>
        <div className="relative my-2 min-h-[clamp(185px,17vw,235px)] overflow-hidden rounded-xl border border-e-linea bg-e-hondo">
          <RutaConsola className="absolute inset-0 size-full overflow-visible" />
          <div className="absolute top-2.5 left-2.5 z-1 rounded-lg bg-e-fondo/85 px-2.5 py-1.5"><Rotulo>{c.ruta.etiqueta}</Rotulo><strong className="block text-[13px]">{c.ruta.titulo}</strong></div>
          <span className="absolute right-2.5 bottom-2.5"><Estado tono="lima">{c.ruta.estado}</Estado></span>
        </div>
        <Tarjeta clase="flex flex-wrap items-center gap-x-2.5 gap-y-1 px-3 py-2 text-[11px]"><IconoErp tipo="surtidor" clase="size-4 text-erp" /><span className="flex-1 text-e-tenue">{c.despacho.texto} <strong className="ml-1 whitespace-nowrap text-e-texto">{c.despacho.vale}</strong></span><b className="whitespace-nowrap">{c.despacho.cantidad}</b><Estado tono="ok">{c.despacho.estado}</Estado></Tarjeta>
        <div className="mt-3 flex flex-wrap justify-between gap-x-3 gap-y-1 border-t border-e-linea pt-2.5 text-[10px] text-e-tenue"><span><strong className="text-erp">{c.pie[0]}</strong>{c.pie[1]}</span><span>{c.pie[2]}</span></div>
      </Ventana>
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
          <h1 id="hero-titulo" className="tipo-h1 mt-[27px]"><em className="text-lima not-italic">{hero.titulo}</em></h1>
          <p className="tipo-p mt-[23px] max-w-[550px] text-white/70 min-[701px]:mt-[30px]">{hero.descripcion}</p>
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
