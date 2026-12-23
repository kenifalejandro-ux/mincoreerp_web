// src/entry-server.tsx — render a HTML para el prerender (no se sube al hosting).
import { renderToString } from 'react-dom/server'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router'
import { routes } from './router'
import { metaDe, etiquetas, rutasIndexables } from './seo/cabeza'

export async function render(ruta: string) {
  const handler = createStaticHandler(routes)
  const contexto = await handler.query(new Request('http://localhost' + ruta))
  if (contexto instanceof Response) throw new Error('Redirección inesperada en ' + ruta)
  const router = createStaticRouter(handler.dataRoutes, contexto)
  const html = renderToString(<StaticRouterProvider router={router} context={contexto} hydrate={false} />)
  return { html, status: contexto.statusCode, cabeza: etiquetas(metaDe(ruta)) }
}
export { rutasIndexables }
