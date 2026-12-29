// src/secciones/operaciones/SinSenal.tsx
// «La ruta no se detiene por falta de señal»: pantalla de celular ilustrativa y flujo de sincronización.
import { Link } from 'react-router'
import { sinSenal as s } from '../../contenido/OperacionesSecciones'
import rutas from '../../contenido/rutas'
import Icono from '../../global/Icono'
import Etiqueta from '../Etiqueta'
import Celular from '../erp/Celular'
import IconoErp, { type TipoIconoErp } from '../erp/IconoErp'
import { CabeceraApp, PieMovil } from '../erp/movil'
import { Aviso, Barra, Estado, Rotulo, Tarjeta } from '../erp/piezas'

const mono = 'font-mono'

function MiViaje() {
  const v = s.viaje
  return (
    <div className="relative isolate grid justify-items-center overflow-hidden rounded-2xl bg-oscuro px-[18px] pt-12 pb-6 text-white before:absolute before:inset-0 before:-z-1 before:bg-[radial-gradient(ellipse_at_53%_46%,#334155,transparent_65%),repeating-linear-gradient(140deg,rgb(148_163_184/.1)_0_1px,transparent_1px_22px)] before:content-['']">
      <span className={`absolute top-[15px] left-4 ${mono} text-[10px] tracking-[.09em] text-[#94a3b8]`}>{s.etiquetaEscena}</span>
      <figure className="m-0 w-full">
        <Celular tema="oscuro" hora="10:15" sinSenal>
          <CabeceraApp />
          <div className="grid gap-2 p-2.5">
            <div className="grid grid-cols-2 gap-1 rounded-xl bg-e-papel p-1 text-center text-[11px] font-bold">{s.pestanas.map((p, i) => <span key={p} className={`rounded-lg py-1.5 ${i ? 'text-e-tenue' : 'bg-erp text-erp-tinta'}`}>{p}</span>)}</div>
            <Aviso icono="sinSenal">{s.senal}</Aviso>
            <p className="rounded-xl border border-erp/30 bg-erp/10 px-2.5 py-2 text-[11px] leading-snug"><b className="text-erp">{s.ahora[0]}</b><b>{s.ahora[1]}</b><span className="text-e-tenue">{s.ahora[2]}</span></p>
            <Tarjeta>
              <div className="flex items-center gap-2"><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-erp text-erp-tinta"><IconoErp tipo="volquete" /></span><div className="min-w-0 flex-1"><strong className="block text-xs">{v.conductor}</strong><small className="block text-[10px] text-e-tenue">{v.unidad}</small></div><Estado tono="ok">{v.estado}</Estado></div>
              <div className="mt-3 mb-2 flex justify-between text-[11px] font-semibold"><span>{v.desde}</span><span className="flex items-center gap-1"><IconoErp tipo="pin" clase="size-3 text-erp" />{v.hasta}</span></div>
              <Barra valor={v.avance} />
              <div className="mt-1.5 flex justify-between text-[10px] text-e-tenue"><span>{v.salio}</span><span>{v.llega}</span></div>
            </Tarjeta>
            <div className="grid grid-cols-3 gap-1.5">{s.cifras.map(([icono, k, n]) => <Tarjeta key={k} clase="p-2"><IconoErp tipo={icono as TipoIconoErp} clase={`size-3.5 ${icono === 'gota' ? 'text-[#38bdf8]' : 'text-erp'}`} /><span className="mt-1 block text-[9px] leading-tight text-e-tenue">{k}</span><strong className="block text-[11px] leading-tight">{n}</strong></Tarjeta>)}</div>
            <Tarjeta clase="px-3 pt-2.5">
              <Rotulo>{s.movimientos}</Rotulo>
              <ol aria-label="Marcas ilustrativas">{s.marcas.map(([hora, texto]) => <li key={hora} className="flex items-center gap-2 border-e-linea py-1.5 text-[11px] not-last:border-b"><IconoErp tipo="nube" clase="size-3.5 text-e-alerta" /><strong className="flex-1 font-semibold">{texto}</strong><span className="text-e-tenue tabular-nums">{hora}</span></li>)}</ol>
              <p className="border-t border-e-linea py-2 text-[10px] font-semibold text-e-alerta">{s.pendientes}</p>
            </Tarjeta>
          </div>
          <PieMovil>{s.boton}</PieMovil>
        </Celular>
        <figcaption className="mt-[17px] text-center text-[11px] text-[#94a3b8]">{s.nota}</figcaption>
      </figure>
    </div>
  )
}

export default function SinSenal() {
  return (
    <section id="sin-senal" aria-labelledby="sin-senal-titulo" className="scroll-mt-24 bg-[#e8eddf] px-margen py-[clamp(48px,7vw,100px)]">
      <div className="mx-auto grid max-w-[1320px] items-center gap-[clamp(28px,7vw,105px)] min-[701px]:grid-cols-[1.08fr_.92fr]">
        <div className="max-[700px]:order-2"><MiViaje /></div>
        <div className="max-[700px]:order-1">
          <Etiqueta>{s.etiqueta}</Etiqueta>
          <h2 id="sin-senal-titulo" className="tipo-h2 mt-4 max-w-[850px]">{s.titulo} <em className="text-[#7e8b16] not-italic">{s.acento}</em></h2>
          <p className="tipo-p-chico mt-[19px] max-w-[465px] text-[#505e54]">{s.entrada}</p>
          <ol aria-label="Flujo de sincronización" className="mt-[18px]">
            {s.flujo.map((p, i) => (
              <li key={p} className="flex items-baseline gap-[13px] border-b border-[#cbd5c8] py-2.5 text-sm font-bold">
                <span className={`${mono} text-[10px] font-normal text-[#4c5c4f]`}>{String(i + 1).padStart(2, '0')}</span>{p}
              </li>
            ))}
          </ol>
          <Link to={`${rutas.Operaciones}#jornada`} className="mt-6 inline-flex items-center gap-3.5 border-b border-current pb-1.5 text-[13px] font-extrabold hover:text-[#5c6b1a]">{s.enlace}<Icono tipo="derecha" clase="size-[15px]" /></Link>
        </div>
      </div>
    </section>
  )
}
