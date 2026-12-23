// src/global/Icono.tsx
const trazos = {
  abajo: 'm6 9 6 6 6-6', derecha: 'M5 12h14m-6-6 6 6-6 6', lupa: 'M21 21l-4.4-4.4M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
  menu: 'M4 6h16M4 12h16M4 18h16', cerrar: 'm6 6 12 12M18 6 6 18', mas: 'M5 12h14M12 5v14', menos: 'M5 12h14',
  calidad: 'm5 12 4 4L19 6', innovacion: 'm13 2-9 12h7l-1 8 10-12h-7l1-8Z', integridad: 'M12 22s7-3.5 7-10V5l-7-3-7 3v7c0 6.5 7 10 7 10Z',
  flota: 'M3 6h11v11H3zM14 10h4l3 4v3h-7M9 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm11 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  herramienta: 'M14 6a5 5 0 0 0-6 6l-5 5a2.1 2.1 0 0 0 3 3l5-5a5 5 0 0 0 6-6l-3 3-3-3Z',
  documento: 'M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM14 3v5h5',
  caja: 'm12 3 9 5-9 5-9-5 9-5ZM3 8v9l9 5 9-5V8M12 13v9M7 5.8l9 5',
  nube: 'M7 18a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 9.5a4 4 0 0 1 .5 8.5H7m5-7v6m-2.5-2.5L12 17l2.5-2.5',
  pulso: 'M3 12h4l3-7 4 14 3-7h4', wifi: 'M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19h.01',
  diana: 'M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM12 2v3m0 14v3M2 12h3m14 0h3',
  corazon: 'M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11Z',
  diagonal: 'M6 18 18 6M8 6h10v10',
  chevron: 'M9 5l7 7-7 7',
  gota: 'M12 3c4 5 7 8.5 7 12a7 7 0 0 1-14 0c0-3.5 3-7 7-12Z',
  escudo: 'M12 3l7 3v6c0 5-3.2 7.8-7 9-3.8-1.2-7-4-7-9V6l7-3Z',
  grafico: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  check: 'M5 13l4 4L19 7',
  destellos: 'M10 4l1.8 5.2L17 11l-5.2 1.8L10 18l-1.8-5.2L3 11l5.2-1.8zM18 3v4M16 5h4M18 16v4M16 18h4',
}
export default function Icono({ tipo, clase = 'size-4' }: { tipo: keyof typeof trazos; clase?: string }) {
  return <svg className={clase} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={trazos[tipo]} /></svg>
}
