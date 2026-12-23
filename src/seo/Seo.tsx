// src/seo/Seo.tsx — actualiza <head> al navegar en el cliente (la primera carga ya viene prerrenderizada).
import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { metaDe } from './cabeza'

function poner(sel: string, attr: string, valor: string, crear: () => HTMLElement) {
  let el = document.head.querySelector<HTMLElement>(sel)
  if (!el) { el = crear(); document.head.appendChild(el) }
  el.setAttribute(attr, valor)
}

export default function Seo() {
  const { pathname } = useLocation()
  useEffect(() => {
    const m = metaDe(pathname)
    document.title = m.title
    const meta = (n: string, k: 'name' | 'property', v: string) => poner(`meta[${k}="${n}"]`, 'content', v, () => { const e = document.createElement('meta'); e.setAttribute(k, n); return e })
    meta('description', 'name', m.description)
    meta('robots', 'name', m.robots)
    meta('og:title', 'property', m.title)
    meta('og:description', 'property', m.description)
    meta('og:url', 'property', m.canonical)
    poner('link[rel="canonical"]', 'href', m.canonical, () => { const e = document.createElement('link'); e.setAttribute('rel', 'canonical'); return e })
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((e) => e.remove())
    m.jsonld.forEach((j) => { const s = document.createElement('script'); s.type = 'application/ld+json'; s.text = JSON.stringify(j); document.head.appendChild(s) })
  }, [pathname])
  return null
}
