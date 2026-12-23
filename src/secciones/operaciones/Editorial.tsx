// src/secciones/operaciones/Editorial.tsx
// Introducción «Lo que pasa en campo queda registrado» con el diagrama de flujo y el índice de módulos.
import { Link } from 'react-router'
import { editorial as e } from '../../contenido/OperacionesSecciones'
import rutas from '../../contenido/rutas'
import Icono from '../../global/Icono'
import Etiqueta from '../Etiqueta'
import { DiagramaFlujo } from './dibujos'

const mono = 'font-mono'

export default function Editorial() {
  const base = rutas.Operaciones
  return (
    <section id="capas" aria-labelledby="sistema-titulo" className="scroll-mt-24 bg-white px-margen pt-[clamp(60px,8vw,124px)] pb-[clamp(24px,4vw,58px)]">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid items-center gap-[clamp(24px,6vw,92px)] min-[701px]:grid-cols-[1fr_.95fr]">
          <div>
            <Etiqueta>{e.etiqueta}</Etiqueta>
            <h2 id="sistema-titulo" className="mt-5 text-[clamp(45px,6.2vw,92px)] leading-[.95] font-bold tracking-[-.082em]">
              {e.titulo} <em className="text-[#616e1a] not-italic">{e.acento}</em>
            </h2>
            <p className="mt-[19px] max-w-[465px] text-[clamp(14px,1.45vw,17px)] leading-[1.68] text-[#505e54]">{e.entrada}</p>
            <Link to={`${base}#unidades`} className="mt-6 inline-flex items-center gap-3.5 border-b border-current pb-1.5 text-[13px] font-extrabold hover:text-[#5c6b1a]">
              {e.enlace}<Icono tipo="derecha" clase="size-[15px]" />
            </Link>
          </div>
          <figure className="m-0 min-w-0 bg-lima p-[clamp(14px,2.15vw,31px)] text-oscuro">
            <figcaption className="grid gap-[3px]">
              <span className={`${mono} text-[10px] leading-[1.6] tracking-[.06em]`}>{e.figura.etiqueta}</span>
              <strong className="text-[clamp(18px,2.3vw,32px)] tracking-[-.055em]">{e.figura.titulo}</strong>
            </figcaption>
            <DiagramaFlujo className="my-1 block h-auto w-full" />
            <p className={`mt-0 border-t border-oscuro/32 pt-2 ${mono} text-[10px] leading-[1.6] tracking-[.06em]`}>{e.figura.nota}</p>
          </figure>
        </div>
        <ul aria-label="Módulos de Operaciones" className="mt-[clamp(28px,5vw,72px)] grid grid-cols-2 border-y border-[#d4dcd4] min-[701px]:grid-cols-4">
          {e.indice.map((i, n) => (
            <li key={i.ancla} className={`${n % 2 ? 'border-l' : ''} ${n > 1 ? 'border-t' : ''} border-[#d4dcd4] min-[701px]:border-t-0 ${n ? 'min-[701px]:border-l' : 'min-[701px]:border-l-0'}`}>
              <Link to={`${base}#${i.ancla}`} className="flex min-h-[51px] items-center gap-2 px-2.5 py-[13px] text-xs font-extrabold transition-colors hover:bg-[#f7f8f3] min-[981px]:text-[13px]">
                <span className={`${mono} text-[10px] font-normal text-[#596752]`}>{i.numero}</span>{i.texto}<Icono tipo="derecha" clase="ml-auto size-[13px]" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
