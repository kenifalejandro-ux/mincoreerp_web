// src/seo/sitio.ts — datos del sitio. El dominio se cambia con VITE_SITE_URL (sin barra final).
export const SITE_URL = ((import.meta.env?.VITE_SITE_URL as string | undefined) ?? 'https://www.mincoreerp.com.pe').replace(/\/$/, '')
export const NOMBRE = 'Mincore ERP'
export const IDIOMA = 'es-PE'
export const IMAGEN_SOCIAL = '/og-mincore.png' // pendiente: subir la imagen real a /public
