// src/main.tsx — hidrata el HTML prerrenderizado; si no hay HTML previo (dev), monta normal.
import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { createBrowserRouter, matchRoutes } from 'react-router'
import App from './App'
import { routes } from './router'
// Fuentes servidas desde el propio dominio (font-display: swap).
import '@fontsource/manrope/latin-400.css'
import '@fontsource/manrope/latin-500.css'
import '@fontsource/manrope/latin-600.css'
import '@fontsource/manrope/latin-700.css'
import '@fontsource/manrope/latin-800.css'
import '@fontsource/manrope/latin-ext-400.css'
import '@fontsource/manrope/latin-ext-500.css'
import '@fontsource/manrope/latin-ext-600.css'
import '@fontsource/manrope/latin-ext-700.css'
import '@fontsource/manrope/latin-ext-800.css'
import '@fontsource/dm-mono/latin-400.css'
import '@fontsource/dm-mono/latin-500.css'
import '@fontsource/dm-mono/latin-ext-400.css'
import '@fontsource/dm-mono/latin-ext-500.css'
import './styles/globals.css'

async function cargarRutaActual() {
  // Las rutas son lazy: hay que resolverlas antes de hidratar para que coincida con el HTML del servidor.
  const coincidencias = matchRoutes(routes, window.location.pathname) ?? []
  await Promise.all(coincidencias.map(async ({ route }) => {
    if (route.lazy) {
      const lazy = route.lazy as () => Promise<Record<string, unknown>>
      Object.assign(route, await lazy(), { lazy: undefined })
    }
  }))
}

const raiz = document.getElementById('root')!
const montar = () => <React.StrictMode><App router={createBrowserRouter(routes)} /></React.StrictMode>
// El router se crea DESPUÉS de resolver las rutas lazy, para que la primera pasada coincida con el HTML del servidor.
if (raiz.hasChildNodes()) cargarRutaActual().then(() => hydrateRoot(raiz, montar()))
else createRoot(raiz).render(montar())
