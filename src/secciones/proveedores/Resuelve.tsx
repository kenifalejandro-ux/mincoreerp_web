// src/secciones/proveedores/Resuelve.tsx
// «Una fuente común para todos tus proveedores»: tabla de problemas y aporte, y categorías de suministro.
import { resuelve as r, categorias as c } from '../../contenido/ProveedoresSecciones'
import Lectura, { Riel, Titulo, rejilla } from '../ecosistema/Lectura'
import Registro from '../ecosistema/Registro'

const mono = 'font-mono'

export function Resuelve() {
  return (
    <Lectura id="que-resuelve" arriba etiqueta={r.etiqueta} titulo={r.titulo} acento={r.acento}>
      <div className="mb-[clamp(24px,3vw,42px)] max-w-[575px] text-[clamp(14px,1.2vw,17px)] leading-[1.75] text-[#4d5c55] min-[900px]:pt-0">
        {r.parrafos.map((p, i) => (
          <p key={i} className={i ? 'mt-3' : ''}>{p.map((x, j) => (typeof x === 'string' ? x : <strong key={j} className="text-oscuro">{x[0]}</strong>))}</p>
        ))}
      </div>
      <Registro columnas={r.columnas} problemas={r.problemas} />
    </Lectura>
  )
}

const iconos = [
  <><path d="M15 53h68M24 47l11-24h24l13 24M35 23l-5-10h35l-5 10M17 53a7 7 0 1 0 14 0m39 0a7 7 0 1 0 14 0" /><path className="accent" d="M39 30h18M44 38h20" /></>,
  <><path d="M14 20h49v34H14zM63 30h12l12 12v12H63M23 54a7 7 0 1 0 14 0m36 0a7 7 0 1 0 14 0" /><path className="accent" d="M22 29h32M22 37h24M70 34v9h12" /></>,
  <><path d="M50 10 78 20v18c0 13-11 22-28 29C33 60 22 51 22 38V20z" /><path className="accent" d="M37 37l9 9 18-20" /></>,
  <><path d="M12 56h76M20 56V35l16-12 16 12v21M52 56V29l15-12 14 12v27" /><path className="accent" d="M28 43h16M60 39h14M60 47h14" /></>,
  <><path d="M18 56V17h64v39M28 27h14v12H28zM56 27h18v5H56zM56 37h18v5H56zM28 47h46" /><path className="accent" d="M39 56V47m22 9v-9" /></>,
]

export function Categorias() {
  return (
    <section id="empresas" aria-labelledby="categorias-titulo" className="scroll-mt-24 bg-[#132022] px-margen py-[clamp(64px,7vw,108px)] text-white">
      <div className={`mx-auto max-w-[1320px] ${rejilla} max-[899px]:grid max-[899px]:gap-6`}>
        <div className="min-w-0 min-[900px]:sticky min-[900px]:top-[152px]">
          <Titulo id="categorias-titulo" etiqueta={c.etiqueta} titulo={c.titulo} oscuro />
          <p className="mt-5 max-w-[410px] text-base leading-[1.7] text-[#c5cfca]">{c.entrada}</p>
        </div>
        <Riel oscuro />
        <div className="grid min-w-0 gap-px border border-[#52625e] bg-[#52625e] min-[621px]:grid-cols-2">
          {c.items.map((it, i) => (
            <article key={it.tema} className={`bg-[#172628] p-[clamp(18px,2.2vw,28px)] ${i === 4 ? 'min-[621px]:col-span-full' : ''}`}>
              <div className={`flex items-start justify-between gap-2.5 ${mono} text-xs leading-normal text-lima`}>
                <span>{it.tema}</span>
                <svg viewBox="0 0 100 70" aria-hidden="true" className="h-[42px] w-[52px] flex-none fill-none stroke-[#aab5aa] stroke-[1.45] [stroke-linecap:round] [stroke-linejoin:round] [&_.accent]:stroke-lima [&_.accent]:stroke-2">{iconos[i]}</svg>
              </div>
              <h3 className="mt-[13px] text-[clamp(19px,1.75vw,25px)] leading-[1.15] font-extrabold tracking-[-.04em]">{it.titulo}</h3>
              <p className="my-3 text-sm leading-[1.65] text-[#c5cfca]">{it.texto}</p>
              <span className={`${mono} text-xs leading-normal text-[#a9b8b1]`}>{it.detalle}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
