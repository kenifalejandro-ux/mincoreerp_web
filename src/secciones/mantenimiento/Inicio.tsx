// src/secciones/mantenimiento/Inicio.tsx
// Primeras dos secciones: «Qué resuelve» y «Para qué tipo de empresas».
import { empresas as e, resuelve as r } from '../../contenido/MantenimientoSecciones'
import Icono from '../../global/Icono'
import Lectura from '../ecosistema/Lectura'
import Registro from '../ecosistema/Registro'
import Etiqueta from '../Etiqueta'

const mono = 'font-mono'
const iconos = [
  <><path d="M9 49h67l-5 9H16zM23 49l6-19h24l10 19M31 30l-3-11h28l10 11M54 30l18-12 8 6-17 18M18 58a7 7 0 1 0 14 0m28 0a7 7 0 1 0 14 0" /><path className="accent" d="M31 20h22M75 19l8 5" /></>,
  <><path d="M8 22h55v30H8zM63 33h17l12 13v6H63zM71 34v12h17M18 52a7 7 0 1 0 14 0m42 0a7 7 0 1 0 14 0M14 29h42" /><path className="accent" d="M69 38h10l8 8H69zM15 28h40" /></>,
  <><path d="M19 55h62M26 55V18h48v37M34 28h32M34 37h32M34 46h18M17 18h66M50 11v7M44 11h12" /><path className="accent" d="M58 46l8-8 7 7-8 8zM61 43l-7-7" /></>,
]

export function Resuelve() {
  const migas = (
    <nav className={`mb-[22px] flex items-center gap-[11px] ${mono} text-[10px] leading-[1.45] font-medium tracking-[.07em] text-oscuro uppercase`}>
      <span className="text-[#66716a]">Nuestros productos</span><Icono tipo="chevron" clase="size-3 text-[#89918b]" /><span className="text-[#66716a]">Mincore ERP</span><Icono tipo="chevron" clase="size-3 text-[#89918b]" /><strong className="font-medium">Mantenimiento</strong>
    </nav>
  )
  return (
    <Lectura id="que-resuelve" arriba previo={migas} etiqueta={r.etiqueta} titulo={r.titulo} acento={r.acento}>
      <div className="mb-[clamp(24px,3vw,42px)] max-w-[575px] text-[clamp(14px,1.2vw,17px)] leading-[1.75] text-[#4d5c55]">
        {r.parrafos.map((p, i) => <p key={i} className={i ? 'mt-3' : ''}>{p}</p>)}
      </div>
      <Registro columnas={r.columnas} problemas={r.problemas} />
    </Lectura>
  )
}

export function Empresas() {
  return (
    <section id="empresas" aria-labelledby="empresas-titulo" className="scroll-mt-24 bg-[#132022] px-margen py-[clamp(64px,7vw,108px)] text-white">
      <div className="mx-auto max-w-[1320px]">
        <Etiqueta tono="oscuro">{e.etiqueta}</Etiqueta>
        <h2 id="empresas-titulo" className="mt-3.5 max-w-[825px] text-[clamp(36px,4.2vw,62px)] leading-[1.02] font-bold tracking-[-.064em] text-balance">{e.titulo} <em className="text-lima not-italic">{e.acento}</em></h2>
        <p className="mt-5 max-w-[610px] text-base leading-[1.7] text-[#c5cfca]">{e.entrada}</p>
        <div className="mt-[clamp(28px,4vw,58px)] grid border-y border-white/20 min-[621px]:grid-cols-3">
          {e.items.map((it, i) => (
            <article key={it.tema} className="py-[23px] max-[620px]:border-t max-[620px]:border-white/20 max-[620px]:first:border-t-0 min-[621px]:border-l min-[621px]:border-white/20 min-[621px]:pl-[clamp(16px,3vw,42px)] min-[621px]:first:border-l-0 min-[621px]:first:pl-0 min-[621px]:pr-[clamp(16px,3vw,42px)] min-[621px]:last:pr-0">
              <div className={`flex items-start justify-between gap-2.5 ${mono} text-xs leading-normal text-lima`}><span>{it.tema}</span><svg viewBox="0 0 100 70" aria-hidden="true" className="h-14 w-[clamp(56px,6.4vw,92px)] flex-none fill-none stroke-[#aab5aa] stroke-[1.45] [stroke-linecap:round] [stroke-linejoin:round] [&_.accent]:stroke-lima [&_.accent]:stroke-2">{iconos[i]}</svg></div>
              <h3 className="mt-[13px] text-[clamp(20px,2vw,27px)] leading-[1.15] font-extrabold tracking-[-.04em]">{it.titulo}</h3>
              <p className="my-3 text-sm leading-[1.65] text-[#c5cfca]">{it.texto}</p>
              <span className={`${mono} text-xs leading-normal text-[#a9b8b1]`}>{it.detalle}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
