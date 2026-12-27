// Barra de scroll superpuesta de la página, como en el ERP: invisible en reposo y lima mientras se hace scroll.
// El ERP desplaza paneles internos y le basta con CSS; aquí se desplaza el documento, y Chrome reserva una franja
// para su barra. Por eso se oculta la nativa y se dibuja esta encima. En pantallas táctiles queda la del sistema.
import { useEffect, useRef, type PointerEvent } from 'react'
import { useBarraLima } from '../hooks/useBarraLima'

const MS_VISIBLE = 800
const MARGEN = 2
const MINIMO = 28

export default function BarraScroll() {
  const trazo = useRef<HTMLDivElement>(null)
  const arrastre = useRef<{ y: number; scroll: number } | null>(null)
  useBarraLima()

  const medidas = () => {
    const { scrollHeight, clientHeight } = document.documentElement
    const alto = Math.max(MINIMO, (clientHeight / scrollHeight) * (clientHeight - MARGEN * 2))
    return { recorrido: scrollHeight - clientHeight, pista: clientHeight - MARGEN * 2 - alto, alto }
  }

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const raiz = document.documentElement
    const el = trazo.current!
    let espera = 0
    const alScrollear = () => {
      const { recorrido, pista, alto } = medidas()
      if (recorrido <= 0) return
      el.style.height = `${alto}px`
      el.style.transform = `translateY(${(window.scrollY / recorrido) * pista}px)`
      el.dataset.visible = ''
      window.clearTimeout(espera)
      espera = window.setTimeout(() => { if (!arrastre.current) delete el.dataset.visible }, MS_VISIBLE)
    }
    raiz.classList.add('barra-propia')
    window.addEventListener('scroll', alScrollear, { passive: true })
    return () => {
      window.removeEventListener('scroll', alScrollear)
      window.clearTimeout(espera)
      raiz.classList.remove('barra-propia')
    }
  }, [])

  const tomar = (e: PointerEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    arrastre.current = { y: e.clientY, scroll: window.scrollY }
  }
  const mover = (e: PointerEvent) => {
    if (!arrastre.current) return
    const { recorrido, pista } = medidas()
    window.scrollTo({ top: arrastre.current.scroll + ((e.clientY - arrastre.current.y) / pista) * recorrido, behavior: 'instant' })
  }
  const soltar = () => {
    arrastre.current = null
    window.dispatchEvent(new Event('scroll'))
  }

  return <div ref={trazo} aria-hidden="true" onPointerDown={tomar} onPointerMove={mover} onPointerUp={soltar} onPointerCancel={soltar}
    className="fixed top-0.5 right-0 z-[100] flex w-3 justify-end pr-0.5 opacity-0 transition-opacity duration-300 hover:opacity-100 data-visible:opacity-100 pointer-coarse:hidden">
    <i className="h-full w-[3px] rounded-full bg-[#badc1e]" />
  </div>
}
