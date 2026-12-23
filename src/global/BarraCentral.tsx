// src/global/BarraCentral.tsx
import { useEffect, useRef, useState } from 'react'

export type SuperficieEje = 'blanco' | 'claro' | 'oscuro' | 'lima' | 'neutral'
const colores = {
  blanco: { superficie: 'fill-blanco', trazo: '#818d83', activo: 'fill-oscuro stroke-oscuro' },
  claro: { superficie: 'fill-fondo-claro', trazo: '#818d83', activo: 'fill-oscuro stroke-oscuro' },
  neutral: { superficie: 'fill-[#f9f9f9]', trazo: '#818d83', activo: 'fill-oscuro stroke-oscuro' },
  oscuro: { superficie: 'fill-oscuro', trazo: '#a7b7b2', activo: 'fill-lima stroke-lima' },
  lima: { superficie: 'fill-lima', trazo: '#4d591f', activo: 'fill-oscuro stroke-oscuro' },
}

export default function BarraCentral({ lateral = false, superficie = 'blanco', portada = false, solucion = false }: { lateral?: boolean; superficie?: SuperficieEje; portada?: boolean; solucion?: boolean }) {
  const barra = useRef<SVGSVGElement>(null)
  const [progreso, setProgreso] = useState(-1)
  const [alto, setAlto] = useState(0)
  const minimo = portada ? 901 : lateral || solucion ? 721 : 801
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
  const color = colores[superficie]
  const largo = Math.min(200, Math.max(56, alto * .28))
  return <svg ref={barra} aria-hidden="true" className={`pointer-events-none absolute inset-y-0 z-1 hidden h-full w-3 overflow-visible ${minimo === 901 ? 'min-[901px]:block' : minimo === 721 ? 'min-[721px]:block' : 'min-[801px]:block'} ${lateral ? 'left-0' : 'left-1/2 -translate-x-1/2'}`}>
    <line x1="6" x2="6" y1="0" y2="100%" stroke={color.trazo} strokeWidth="2" strokeLinecap="round" strokeDasharray=".1 4.9" />
    {progreso >= 0 && progreso <= 1 && <rect x="4" y={progreso * alto - largo} rx="2" width="4" height={largo} className={superficie === 'oscuro' ? 'fill-lima' : 'fill-oscuro'} />}
    {[0, 50, 100].map((pos, i) => <circle key={pos} cx="6" cy={`${pos}%`} r="3.5" stroke={color.trazo} className={`transition-colors ${progreso >= [.04, .5, .96][i] ? color.activo : color.superficie}`} />)}
  </svg>
}
