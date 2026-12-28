// src/seo/cabeza.ts — arma las etiquetas del <head> de una ruta (servidor y cliente usan lo mismo).
import { IMAGEN_SOCIAL, IMAGEN_SOCIAL_ALT, NOMBRE, SITE_URL } from './sitio'
import { paginaDe, norm, todas } from './paginas'
import rutas from '../contenido/rutas'

export type Meta = { title: string; description: string; canonical: string; robots: string; image: string; jsonld: object[] }

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function metaDe(ruta: string): Meta {
  const p = paginaDe(ruta)
  const r = norm(ruta)
  const url = SITE_URL + (r === '/' ? '/' : r + '/') // el hosting estático sirve /ruta/ (carpeta con index.html)
  const org = { '@context': 'https://schema.org', '@type': 'Organization', name: NOMBRE, url: SITE_URL + '/', logo: SITE_URL + '/logo-512.png' }
  const web = { '@context': 'https://schema.org', '@type': 'WebSite', name: NOMBRE, url: SITE_URL + '/', inLanguage: 'es-PE' }
  const jsonld: object[] = r === '/' ? [org, web] : []
  if (r !== '/' && p.indexar !== false) {
    const partes = r.split('/').filter(Boolean)
    const items = [{ '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL + '/' }]
    let acc = ''
    partes.forEach((seg, i) => {
      acc += '/' + seg
      const q = todas().find(([k]) => k === acc)
      if (q || i === partes.length - 1) items.push({ '@type': 'ListItem', position: items.length + 1, name: q ? q[1].title.split(' · ')[0] : seg.replace(/-/g, ' '), item: SITE_URL + acc + '/' })
    })
    jsonld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items })
  }
  return { title: p.title, description: p.description, canonical: url, robots: p.indexar === false ? 'noindex, follow' : 'index, follow', image: SITE_URL + IMAGEN_SOCIAL, jsonld }
}

export function etiquetas(m: Meta): string {
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta name="robots" content="${m.robots}" />`,
    `<link rel="canonical" href="${m.canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${NOMBRE}" />`,
    `<meta property="og:locale" content="es_PE" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${m.canonical}" />`,
    `<meta property="og:image" content="${m.image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(IMAGEN_SOCIAL_ALT)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...m.jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`),
  ].join('\n    ')
}

export const rutasIndexables = () => todas().map(([r, p]) => ({ ruta: r, prioridad: p.prioridad })).sort((a, b) => a.ruta.localeCompare(b.ruta))
void rutas
