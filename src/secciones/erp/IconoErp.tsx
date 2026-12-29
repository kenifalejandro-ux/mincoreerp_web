// src/secciones/erp/IconoErp.tsx
// Íconos de línea de las pantallas del ERP (los mismos trazos que usa el sistema real).
const trazos = {
  menu: 'M4 6h16M4 12h16M4 18h16', cerrar: 'm6 6 12 12M18 6 6 18', atras: 'M19 12H5m7-7-7 7 7 7', derecha: 'm9 6 6 6-6 6', izquierda: 'm15 6-6 6 6 6', flecha: 'M5 12h14m-7-7 7 7-7 7',
  check: 'm5 12.5 4.5 4.5L19 7.5', mas: 'M12 5v14M5 12h14', lupa: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm9 2-4-4',
  usuario: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9v-1.5A4.5 4.5 0 0 1 9.5 15h5a4.5 4.5 0 0 1 4.5 4.5V21',
  personas: 'M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20v-1A4 4 0 0 1 6.5 15h5a4 4 0 0 1 4 4v1M16 4.8a3.5 3.5 0 0 1 0 6.5M18.5 15.2a4 4 0 0 1 3 3.8v1',
  salir: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4m7 14 5-5-5-5m5 5H9',
  camion: 'M14 17V6a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h2m4 0h6m4 0h2a1 1 0 0 0 1-1v-3.6a1 1 0 0 0-.2-.6l-3.5-4.4a1 1 0 0 0-.8-.4H14M7 19.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  volquete: 'M2 6h11l2 8H4L2 6Zm13 2h3.5l3.5 4v4h-2M4 14v2m5 2h6M6.5 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm11 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  ruta: 'M6 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM18 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM8 19h7.5a3.5 3.5 0 0 0 0-7h-7a3.5 3.5 0 0 1 0-7H16',
  surtidor: 'M3 21h12M4 9h10M14 21V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v16m10-8h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0V9.8a2 2 0 0 0-.6-1.4L18 5',
  gota: 'M12 3c4 5 6.5 8.3 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 11.3 8 8 12 3Z',
  checklist: 'M9 4H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2M10 2.5h4a1 1 0 0 1 1 1v2H9v-2a1 1 0 0 1 1-1ZM9 14l2 2 4-4.5',
  llave: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8Z',
  escudo: 'M12 3 5 5.7v5.8c0 4.7 3 7.7 7 9.5 4-1.8 7-4.8 7-9.5V5.7L12 3Zm0 5v4m0 3.5h.01',
  casco: 'M3 17h18M5 17v-2a7 7 0 0 1 14 0v2M10 8.3V5h4v3.3M10 5v6m4-6v6', huella: 'M12 11v3a9 9 0 0 1-1.5 5M8 18a9 9 0 0 0 1-4v-2.5a3 3 0 0 1 6 0V14c0 2-.3 4-1 6M5 15.5c.4-1 .5-2 .5-4A6.5 6.5 0 0 1 17 7m1.3 3.5c.2 1 .2 3.5-.1 6',
  calendario: 'M8 3v4m8-4v4M4 10h16M6 5h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z',
  caja: 'm12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9 8-4.5M12 12v9m0-9L4 7.5m4-2.2 8 4.5',
  alerta: 'M10.3 4 2.7 17a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 4a2 2 0 0 0-3.4 0ZM12 9v4m0 3.5h.01',
  sinSenal: 'M3 3l18 18M8.5 16a5 5 0 0 1 7 0M5 12.5a10 10 0 0 1 4.7-2.7m4.3 0a10 10 0 0 1 5 2.7M2 9a15 15 0 0 1 4.5-2.9M10.5 5A15 15 0 0 1 22 9M12 19.5h.01',
  senal: 'M8.5 16a5 5 0 0 1 7 0M5 12.5a10 10 0 0 1 14 0M2 9a15 15 0 0 1 20 0M12 19.5h.01',
  nube: 'M7 18.5a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 10a4.3 4.3 0 0 1 .5 8.5H7Zm2.5-5 2 2 3.5-4', camara: 'M14.5 4h-5L7.5 7H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1h-3.5l-2-3ZM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z',
  edificio: 'M5 21V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v17m0-12h3a1 1 0 0 1 1 1v11M3 21h18M8.5 7h3m-3 4h3m-3 4h3', medidor: 'm12 14 4-4M4 19a10 10 0 1 1 16 0', reloj: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-14v5l3 2',
  documento: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Zm0 0v5h5M9 13h6m-6 4h4', grafico: 'M4 20h16M7 16v-5m5 5V6m5 10v-3', tv: 'M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm4 16h8',
  panel: 'M4 4h6v7H4V4Zm10 0h6v4h-6V4ZM4 15h6v5H4v-5Zm10-3h6v8h-6v-8Z', campana: 'M18 9a6 6 0 1 0-12 0c0 6-2.5 7.5-2.5 7.5h17S18 15 18 9Zm-4.3 11a2 2 0 0 1-3.4 0', pin: 'M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  luna: 'M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z',
}
export type TipoIconoErp = keyof typeof trazos

export default function IconoErp({ tipo, clase = 'size-4' }: { tipo: TipoIconoErp; clase?: string }) {
  return <svg className={`shrink-0 ${clase}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={trazos[tipo]} /></svg>
}
