// src/contenido/Noticias.ts
import rutas from './rutas'
export const enlacesRecursos = [{ texto: 'Noticias', url: rutas.Noticias }, { texto: 'Estudios de caso', url: rutas.EstudiosDeCaso }]
export const noticia = { ruta: 'Recursos / Noticias', seccion: 'Noticias', etiqueta: 'Noticia', autor: 'Mincore ERP', leer: 'Leer la guía', volver: 'Volver a Noticias', demo: 'Solicitar demostración', urlDemo: 'mailto:consultas@mincoreerp.com.pe?subject=Demo%20Mincore%20ERP', que: '¿Qué es?', antecedentes: 'Antecedentes', fuente: 'Fuente por verificar', problematica: 'Problemática', solucion: 'Solución', beneficios: 'Beneficios', practicas: 'Buenas prácticas', faq: 'Preguntas frecuentes' }
export default {
  hero: { etiqueta: 'Recursos · Noticias', titulo: 'Guías para operar ', acento: 'mejor.', descripcion: 'Artículos prácticos sobre combustible, urea, mantenimiento y trabajo en campo.' },
  lista: { etiqueta: 'Guías', titulo: 'Lo que sirve en la operación.', entrada: 'Las guías se actualizan cada 3 o 4 meses.' },
}
