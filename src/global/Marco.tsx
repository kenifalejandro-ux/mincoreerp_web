// src/global/Marco.tsx
import { useLayoutEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import rutas from '../contenido/rutas'
import Cabecera from './Cabecera'
import CabeceraCentroSoporte from './CabeceraCentroSoporte'
import Pie from './Pie'
import Seo from '../seo/Seo'

export default function Marco() {
  const { pathname, hash } = useLocation()
  useLayoutEffect(() => {
    if (hash && document.getElementById(hash.slice(1))) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])
  const centroSoporte = pathname.replace(/\/$/, '').toLowerCase() === rutas.CentroDeSoporte
  return <div className="relative min-h-dvh bg-blanco font-sans text-oscuro antialiased">
    <Seo />
    {pathname.replace(/\/$/, '').toLowerCase() === rutas.Pymes && <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-lima focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-oscuro">Saltar al contenido</a>}
    {centroSoporte ? <CabeceraCentroSoporte /> : <Cabecera key={pathname} />}
    <main id="contenido" tabIndex={-1} className="outline-none"><Outlet /></main>
    {!centroSoporte && <Pie />}
  </div>
}
