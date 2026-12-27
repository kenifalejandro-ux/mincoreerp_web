// La barra de scroll «overlay» del ERP: fina, invisible en reposo y lima solo mientras se hace scroll.
// Marca `scrolling-activo` en lo que se está desplazando (los estilos están en styles/globals.css).
// El scroll no burbujea: se escucha en captura sobre el document, para que valga en cualquier contenedor.
import { useEffect } from 'react'

const CLASE = 'scrolling-activo'
const MS_BARRA_VISIBLE = 800

export function useBarraLima() {
  useEffect(() => {
    const timers = new Map<Element, number>()
    const alScrollear = (e: Event) => {
      const el = e.target instanceof Element ? e.target : document.documentElement
      el.classList.add(CLASE)
      window.clearTimeout(timers.get(el))
      timers.set(el, window.setTimeout(() => { el.classList.remove(CLASE); timers.delete(el) }, MS_BARRA_VISIBLE))
    }
    document.addEventListener('scroll', alScrollear, true)
    return () => {
      document.removeEventListener('scroll', alScrollear, true)
      timers.forEach((id, el) => { window.clearTimeout(id); el.classList.remove(CLASE) })
    }
  }, [])
}
