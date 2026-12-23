import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import t from '../contenido/Inicio'
import Icono from '../global/Icono'

const fotos = [
  'bg-[url(/maqueta/335980bc8f-cantera.jpg)] bg-[position:30%_50%]',
  'bg-[url(/maqueta/335980bc8f-cantera.jpg)] bg-[position:80%_40%]',
  'bg-[url(/maqueta/f5ccbd3758-mincore-mine-hero.png)] bg-[position:20%_50%]',
  'bg-[url(/maqueta/335980bc8f-cantera.jpg)] bg-[position:55%_70%]',
  'bg-[url(/maqueta/f5ccbd3758-mincore-mine-hero.png)] bg-[position:85%_55%]',
]
const iconos = ['flota', 'herramienta', 'documento', 'integridad', 'caja'] as const

export default function CarruselModulos() {
  const pista = useRef<HTMLDivElement>(null)
  const puntero = useRef<{ id: number; x: number; inicio: number; movido: boolean } | null>(null)
  const [avance, setAvance] = useState(0)
  const [arrastre, setArrastre] = useState(false)
  function medir() {
    const el = pista.current
    if (el) setAvance(Math.max(0, Math.min(1, el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth))))
  }
  useEffect(() => {
    const el = pista.current
    if (!el) return
    const resize = new ResizeObserver(medir)
    resize.observe(el)
    return () => resize.disconnect()
  }, [])
  function desplazar(sentido: number) {
    const el = pista.current
    const tarjeta = el?.firstElementChild
    if (el && tarjeta) el.scrollBy({ left: sentido * (tarjeta.getBoundingClientRect().width + 16), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  function soltar() { puntero.current = null; setArrastre(false) }
  const flecha = 'absolute top-[45%] z-3 grid size-[52px] cursor-pointer place-items-center rounded-full border border-oscuro/15 bg-blanco text-oscuro hover:bg-lima disabled:pointer-events-none disabled:opacity-0'
  return <div id="modulos-carrusel" className="relative mt-11">
    <button type="button" aria-label={t.carrusel.anterior} disabled={avance < .005} onClick={() => desplazar(-1)} className={`${flecha} -left-2 min-[621px]:-left-[18px]`}><Icono tipo="derecha" clase="size-[22px] rotate-180" /></button>
    <div ref={pista} tabIndex={0} aria-label={t.carrusel.region} role="region" onScroll={medir}
      onPointerDown={e => {
        if (e.pointerType === 'mouse' && e.button === 0) puntero.current = { id: e.pointerId, x: e.clientX, inicio: e.currentTarget.scrollLeft, movido: false }
      }}
      onPointerMove={e => {
        const p = puntero.current
        if (!p || p.id !== e.pointerId || !e.buttons) return
        const delta = e.clientX - p.x
        if (!p.movido && Math.abs(delta) > 5) {
          p.movido = true
          e.currentTarget.setPointerCapture(e.pointerId)
          setArrastre(true)
        }
        if (p.movido) e.currentTarget.scrollLeft = p.inicio - delta
      }}
      onLostPointerCapture={soltar} onPointerUp={soltar} onPointerCancel={soltar}
      className={`flex min-w-0 gap-4 overflow-x-auto [scrollbar-width:none] ${arrastre ? 'cursor-grabbing select-none' : 'cursor-grab snap-x snap-mandatory'}`}>
      {t.modulos.tarjetas.map(({ titulo, descripcion, detalle, enlace }, i) => <article key={titulo} className="flex min-h-[520px] shrink-0 basis-[85%] snap-start flex-col overflow-hidden bg-oscuro text-blanco min-[621px]:min-h-[560px] min-[621px]:basis-[calc((100%-16px)/2)] min-[1001px]:basis-[calc((100%-48px)/4)]">
        <h3 className="mx-[clamp(16px,2.5vw,36px)] mt-9 flex items-center gap-3 border-b-2 border-dotted border-blanco/35 pb-[22px] text-[22px] leading-[1.2] font-semibold tracking-[-.01em]"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-lima text-oscuro"><Icono tipo={iconos[i]} clase="size-5" /></span>{titulo}</h3>
        <p className="mx-[clamp(16px,2.5vw,36px)] mt-[22px] text-sm leading-[1.6] font-medium text-blanco/72">{descripcion}</p>
        <p className="mx-[clamp(16px,2.5vw,36px)] mt-[18px] mb-5 flex gap-2.5 text-xs leading-normal font-medium"><Icono tipo="calidad" clase="size-5 shrink-0 p-1 text-lima" />{detalle}</p>
        <div className={`relative mt-auto h-[250px] bg-cover ${fotos[i]}`}><Link aria-label={`${t.carrusel.ver} ${titulo}`} to={enlace.url} draggable={false} className="absolute right-4 bottom-4 grid size-12 place-items-center rounded-full bg-blanco text-[15px] font-bold text-oscuro hover:bg-lima">{enlace.texto}</Link></div>
      </article>)}
    </div>
    <button type="button" aria-label={t.carrusel.siguiente} disabled={avance > .995} onClick={() => desplazar(1)} className={`${flecha} -right-2 min-[621px]:-right-[18px]`}><Icono tipo="derecha" clase="size-[22px]" /></button>
    <div aria-hidden="true" className="relative mt-9 h-[3px] bg-lima"><span className="absolute inset-y-0 w-10 bg-oscuro motion-safe:transition-[left]" style={{ left: `calc((100% - 40px) * ${avance})` }} /></div>
  </div>
}
