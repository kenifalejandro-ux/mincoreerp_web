// src/contenido/servicios.ts
export const soporte = { whatsapp: 'https://wa.me/51933838792', correo: 'mailto:soporte@mincoreerp.com.pe', numero: 'tel:+51933838792', descripcion: 'Descripción general', caracteristicas: 'Características principales', faq: 'Preguntas frecuentes', ver: 'Ver detalle' }
export const formularioVisualServicio = { marca: 'Mincore ERP', seccion: 'Servicios' }
export const contactosServicio = [{ texto: 'WhatsApp 933 838 792', url: soporte.whatsapp }, { texto: 'soporte@mincoreerp.com.pe', url: soporte.correo }]
export type Servicio = {
  hero: { etiqueta: string; titulo: string; acento: string; descripcion: string }; ruta: string; demo: string;
  prueba: { etiqueta: string; elementos: { titulo: string; descripcion: string }[] };
  detalle: { etiqueta: string; titulo: string; entrada: string };
  general: { etiqueta: string; titulo: string; entrada: string; tarjetas: { titulo: string; descripcion: string }[] };
  encabezado: { titulo: string; accion: string; url: string };
  nota?: string;
  caracteristicas: { etiqueta: string; titulo: string; entrada?: string; tarjetas?: { titulo: string; descripcion: string }[] }[];
  faq: { etiqueta: string; titulo: string; preguntas: { pregunta: string; respuesta: string }[] };
  contacto: { etiqueta: string; titulo: string; entrada: string };
  cierre: { etiqueta: string; titulo: string; entrada: string; acciones: { texto: string; url: string }[] };
}
