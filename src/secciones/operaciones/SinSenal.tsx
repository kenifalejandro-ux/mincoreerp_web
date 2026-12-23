// src/secciones/operaciones/SinSenal.tsx
// «La ruta no se detiene por falta de señal»: pantalla de celular ilustrativa y flujo de sincronización.
import { Link } from 'react-router'
import { sinSenal as s } from '../../contenido/OperacionesSecciones'
import rutas from '../../contenido/rutas'
import Icono from '../../global/Icono'
import Etiqueta from '../Etiqueta'

const mono = 'font-mono'

function Celular() {
  return (
    <div className="relative isolate grid justify-items-center overflow-hidden bg-oscuro px-[18px] pt-11 pb-6 text-white before:absolute before:inset-0 before:-z-1 before:bg-[radial-gradient(ellipse_at_53%_46%,#365044,transparent_65%),repeating-linear-gradient(140deg,rgb(220_235_221/.11)_0_1px,transparent_1px_22px)] before:content-['']">
      <span className={`absolute top-[15px] left-4 ${mono} text-[9px] tracking-[.09em] text-[#c5d2c8]`}>{s.etiquetaEscena}</span>
      <figure className="m-0 w-[min(100%,245px)] rounded-[23px] border border-[#738575] bg-[#0c1619] p-2 shadow-[18px_24px_50px_rgb(0_0_0/.36)]">
        <figcaption className="grid gap-[3px] px-3 pt-[13px] pb-2.5">
          <span className={`${mono} text-[9px] text-[#bfd0c4]`}>{s.app}</span>
          <strong className="text-[25px] tracking-[-.06em]">{s.pantalla}</strong>
          <small className={`${mono} text-[9px] text-[#bfd0c4]`}>{s.viaje}</small>
        </figcaption>
        <div className="grid gap-[9px] rounded-t-md rounded-b-[15px] bg-[#f7f8f3] p-3 text-xs text-oscuro">
          <p className={`mt-0 w-max bg-[#f8e9ce] px-[5px] py-[3px] ${mono} text-[9px] leading-normal text-[#694214]`}>{s.senal}</p>
          <strong>{s.ruta}</strong>
          <ol aria-label="Marcas ilustrativas" className="grid">
            {s.marcas.map(([hora, texto]) => (
              <li key={hora} className="grid grid-cols-[38px_1fr] items-center gap-[7px] border-t border-[#d8e0d7] py-[7px]">
                <span className={`${mono} text-[10px] text-[#46524a]`}>{hora}</span><strong className="text-[11px]">{texto}</strong>
              </li>
            ))}
          </ol>
          <p className={`mt-0 pt-1 ${mono} text-[10px] leading-[1.4] text-[#526038]`}>{s.pendientes}</p>
        </div>
      </figure>
      <p className={`mt-[17px] ${mono} text-[9px] text-[#d0ddd3]`}>{s.nota}</p>
    </div>
  )
}

export default function SinSenal() {
  return (
    <section id="sin-senal" aria-labelledby="sin-senal-titulo" className="scroll-mt-24 bg-[#e8eddf] px-margen py-[clamp(48px,7vw,100px)]">
      <div className="mx-auto grid max-w-[1320px] items-center gap-[clamp(28px,7vw,105px)] min-[701px]:grid-cols-[1.08fr_.92fr]">
        <div className="max-[700px]:order-2"><Celular /></div>
        <div className="max-[700px]:order-1">
          <Etiqueta>{s.etiqueta}</Etiqueta>
          <h2 id="sin-senal-titulo" className="mt-4 max-w-[850px] text-[clamp(37px,11vw,55px)] leading-[.98] font-semibold tracking-[-.07em] min-[701px]:text-[clamp(38px,5.4vw,70px)]">{s.titulo} <em className="text-[#7e8b16] not-italic">{s.acento}</em></h2>
          <p className="mt-[19px] max-w-[465px] text-[clamp(14px,1.45vw,17px)] leading-[1.68] text-[#505e54]">{s.entrada}</p>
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
