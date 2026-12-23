import { useEffect, useRef } from 'react'

export const aparicion = 'motion-safe:data-[aparicion=pendiente]:translate-y-7 motion-safe:data-[aparicion=pendiente]:opacity-0 motion-safe:transition-[opacity,transform,translate] motion-safe:duration-700 motion-safe:ease-[ease] motion-safe:delay-[var(--demora,0ms)]'

export default function useAparicion() {
  const pagina = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!pagina.current || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const elementos = pagina.current.querySelectorAll<HTMLElement>('[data-aparicion]')
    const observer = new IntersectionObserver(entradas => {
      for (const entrada of entradas) {
        if (!entrada.isIntersecting) continue
        const elemento = entrada.target as HTMLElement
        elemento.dataset.aparicion = 'visible'
        observer.unobserve(elemento)
      }
    }, { threshold: .12 })
    elementos.forEach((elemento, i) => {
      elemento.dataset.aparicion = 'pendiente'
      elemento.style.setProperty('--demora', `${(i % 4) * 80}ms`)
      observer.observe(elemento)
    })
    return () => {
      observer.disconnect()
      elementos.forEach(elemento => {
        elemento.dataset.aparicion = ''
        elemento.style.removeProperty('--demora')
      })
    }
  }, [])
  return pagina
}
