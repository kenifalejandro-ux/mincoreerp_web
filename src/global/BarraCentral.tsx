// src/global/BarraCentral.tsx
import { useEffect, useRef, useState } from 'react'

export type SuperficieEje = 'blanco' | 'claro' | 'oscuro' | 'lima' | 'neutral'
// Eje único de la web: línea punteada y un tramo sólido que avanza con el scroll. Sin adornos.
const trazos: Record<SuperficieEje, string> = { blanco: '#818d83', claro: '#818d83', neutral: '#818d83', oscuro: '#a7b7b2', lima: '#4d591f' }

export default function BarraCentral({ lateral = false, superficie = 'blanco', portada = false, solucion = false, recorrido = false }: { lateral?: boolean; superficie?: SuperficieEje; portada?: boolean; solucion?: boolean; recorrido?: boolean }) {
  const barra = useRef<SVGSVGElement>(null)
  const [progreso, setProgreso] = useState(-1)
  const [alto, setAlto] = useState(0)
  const minimo = recorrido ? 0 : portada ? 901 : lateral || solucion ? 721 : 801
  useEffect(() => {
    const panel = barra.current?.parentElement
    if (!panel) return
    const media = matchMedia(`(min-width: ${minimo}px) and (prefers-reduced-motion: no-preference)`)
    let cuadro: number | undefined
    const pintar = () => {
      cuadro = undefined
      if (!media.matches) { setProgreso(-1); return }
      const { top, height } = panel.getBoundingClientRect()
      if (height) {
        setAlto(height)
        setProgreso((window.innerHeight * .57 - top) / height)
      }
    }
    const actualizar = () => { cuadro ??= requestAnimationFrame(pintar) }
    const resize = new ResizeObserver(actualizar)
    resize.observe(panel)
    window.addEventListener('scroll', actualizar, { passive: true })
    window.addEventListener('resize', actualizar)
    media.addEventListener('change', actualizar)
    actualizar()
    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', actualizar)
      window.removeEventListener('resize', actualizar)
      media.removeEventListener('change', actualizar)
      if (cuadro !== undefined) cancelAnimationFrame(cuadro)
    }
  }, [minimo])
  const largo = Math.min(200, Math.max(56, alto * .28))
  // El tramo sólido se recorta a la sección: nunca sobresale hacia la de arriba ni la de abajo.
  const inicio = Math.max(0, progreso * alto - largo)
  const fin = Math.min(alto, progreso * alto)
  const visible = recorrido ? 'block' : minimo === 901 ? 'hidden min-[901px]:block' : minimo === 721 ? 'hidden min-[721px]:block' : 'hidden min-[801px]:block'
  const posicion = recorrido ? 'left-[13px] min-[701px]:left-1/2 min-[701px]:-translate-x-1/2' : lateral ? 'left-0' : 'left-1/2 -translate-x-1/2'
  return <svg ref={barra} aria-hidden="true" className={`pointer-events-none absolute inset-y-0 z-1 h-full w-3 ${visible} ${posicion}`}>
    <line x1="6" x2="6" y1="0" y2="100%" stroke={trazos[superficie]} strokeWidth="2" strokeLinecap="round" strokeDasharray=".1 4.9" />
    {fin > inicio && <rect x="4" y={inicio} rx="2" width="4" height={fin - inicio} className={superficie === 'oscuro' ? 'fill-lima' : 'fill-oscuro'} />}
  </svg>
}
