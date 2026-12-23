// scripts/prerender.mjs — escribe dist/<ruta>/index.html con el HTML completo, sitemap.xml y robots.txt.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const raiz = path.resolve(import.meta.dirname, '..')
const dist = path.join(raiz, 'dist')
const ssr = path.join(raiz, 'dist-ssr')
const SITE = (process.env.VITE_SITE_URL || 'https://www.mincoreerp.com.pe').replace(/\/$/, '')
const plantilla = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const entrada = fs.readdirSync(ssr).find((f) => /^entry-server\.(m?js)$/.test(f))
const { render, rutasIndexables } = await import(pathToFileURL(path.join(ssr, entrada)).href)

// Quita lo que inyecta Figma / el index base y lo reemplaza por la cabeza de cada ruta.
const limpiar = (h) => h
  .replace(/<title>[\s\S]*?<\/title>\s*/g, '')
  .replace(/<meta (name="description"|name="robots"|property="og:[a-z:]+"|name="twitter:[a-z:]+")[^>]*>\s*/g, '')
  .replace(/<link rel="canonical"[^>]*>\s*/g, '')
const base = limpiar(plantilla)

function pagina(r) {
  return render(r).then(({ html, status, cabeza }) => {
    // React 19 antepone <link rel="preload"> al HTML: van al <head>, no dentro de #root.
    const precargas = []
    const cuerpo = html.replace(/<link rel="preload"[^>]*\/?>/g, (m) => { precargas.push(m); return '' })
    return {
      status,
      doc: base.replace('</head>', `    ${cabeza}\n    ${precargas.join('\n    ')}\n  </head>`).replace('<div id="root"></div>', `<div id="root">${cuerpo}</div>`),
    }
  })
}

const rutas = rutasIndexables()
for (const { ruta } of rutas) {
  const { status, doc } = await pagina(ruta)
  if (status !== 200) throw new Error(`${ruta} devolvió ${status}`)
  const destino = ruta === '/' ? path.join(dist, 'index.html') : path.join(dist, ruta, 'index.html')
  fs.mkdirSync(path.dirname(destino), { recursive: true })
  fs.writeFileSync(destino, doc)
}
const nf = await pagina('/pagina-que-no-existe')
fs.writeFileSync(path.join(dist, '404.html'), nf.doc)

const hoy = new Date().toISOString().slice(0, 10)
const urls = rutas.map(({ ruta, prioridad }) => `  <url><loc>${SITE}${ruta === '/' ? '/' : ruta + '/'}</loc><lastmod>${hoy}</lastmod><priority>${prioridad.toFixed(1)}</priority></url>`).join('\n')
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
console.log(`prerender: ${rutas.length} páginas + 404 + sitemap.xml + robots.txt (${SITE})`)
