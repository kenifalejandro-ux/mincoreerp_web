// src/router.tsx
import type { RouteObject } from 'react-router'
import rutas from './contenido/rutas'
import Marco from './global/Marco'

export const routes: RouteObject[] = [{ Component: Marco, children: [
  { path: rutas.Inicio, lazy: async () => ({ Component: (await import('./paginas/Inicio')).default }) },
  { path: rutas.Contactanos, lazy: async () => ({ Component: (await import('./paginas/Contactanos')).default }) },
  { path: rutas.AcercaDeMincore, lazy: async () => ({ Component: (await import('./paginas/AcercaDeMincore')).default }) },
  { path: rutas.Noticias, lazy: async () => ({ Component: (await import('./paginas/Noticias')).default }) },
  { path: rutas.ControlCombustible, lazy: async () => ({ Component: (await import('./paginas/GuiaNoticia')).default }) },
  { path: rutas.Urea, lazy: async () => ({ Component: (await import('./paginas/GuiaNoticia')).default }) },
  { path: rutas.TrabajoSinSenal, lazy: async () => ({ Component: (await import('./paginas/GuiaNoticia')).default }) },
  { path: rutas.MantenimientoGuia, lazy: async () => ({ Component: (await import('./paginas/GuiaNoticia')).default }) },
  { path: rutas.ChecklistIperc, lazy: async () => ({ Component: (await import('./paginas/GuiaNoticia')).default }) },
  { path: rutas.Documentos, lazy: async () => ({ Component: (await import('./paginas/GuiaNoticia')).default }) },
  { path: rutas.LogisticaGuia, lazy: async () => ({ Component: (await import('./paginas/GuiaNoticia')).default }) },
  { path: rutas.EstudiosDeCaso, lazy: async () => ({ Component: (await import('./paginas/EstudiosDeCaso')).default }) },
  { path: rutas.Cushuro, lazy: async () => ({ Component: (await import('./paginas/Cushuro')).default }) },
  { path: rutas.SoporteEmpresarial, lazy: async () => ({ Component: (await import('./paginas/SoporteEmpresarial')).default }) },
  { path: rutas.SoporteErp, lazy: async () => ({ Component: (await import('./paginas/SoporteErp')).default }) },
  { path: rutas.AlojamientoNube, lazy: async () => ({ Component: (await import('./paginas/AlojamientoNube')).default }) },
  { path: rutas.CentroDeSoporte, lazy: async () => ({ Component: (await import('./paginas/CentroDeSoporte')).default }) },
  { path: rutas.LogisticaAlmacen, lazy: async () => ({ Component: (await import('./paginas/LogisticaAlmacen')).default }) },
  { path: rutas.Mantenimiento, lazy: async () => ({ Component: (await import('./paginas/Mantenimiento')).default }) },
  { path: rutas.Operaciones, lazy: async () => ({ Component: (await import('./paginas/Operaciones')).default }) },
  { path: rutas.Proveedores, lazy: async () => ({ Component: (await import('./paginas/Proveedores')).default }) },
  { path: rutas.Ssoma, lazy: async () => ({ Component: (await import('./paginas/Ssoma')).default }) },
  { path: rutas.TransporteDeCarga, lazy: async () => ({ Component: (await import('./paginas/TransporteDeCarga')).default }) },
  { path: rutas.MineriaNoMetalica, lazy: async () => ({ Component: (await import('./paginas/MineriaNoMetalica')).default }) },
  { path: rutas.Pymes, lazy: async () => ({ Component: (await import('./paginas/Pymes')).default }) },
  { path: rutas.MantenimientoPreventivo, lazy: async () => ({ Component: (await import('./paginas/MantenimientoPreventivo')).default }) },
  { path: rutas.OrdenesDeTrabajo, lazy: async () => ({ Component: (await import('./paginas/OrdenesDeTrabajo')).default }) },
  { path: '*', lazy: async () => ({ Component: (await import('./paginas/NoEncontrada')).default }) },
] }]
export default routes
