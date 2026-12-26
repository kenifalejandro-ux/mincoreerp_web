// src/contenido/AlojamientoNube.ts
import type { Servicio } from './servicios'
export const escena = { marca: 'Mincore ERP', nodos: ['Oficina', 'Campo', 'Base de datos', 'Archivos'], conexion: 'Conexión cifrada', titulo: 'Tu ERP conectado desde la nube' }
export default {
  hero: { etiqueta: 'Servicios · Alojamiento en la nube', titulo: 'Tu ERP en la nube,', acento: 'sin servidores propios.', descripcion: 'Nos encargamos del alojamiento de Mincore. Tu equipo solo necesita un navegador y conexión a internet.' },
  ruta: 'Servicios / Alojamiento en la nube', demo: 'Consultar alojamiento',
  encabezado: { titulo: 'Alojamiento de Mincore ERP.', accion: 'Solicitar demo', url: '#cierre' },
  prueba: { etiqueta: 'Lo que incluye', elementos: [{ titulo: 'Sin servidores', descripcion: 'Nada que comprar ni mantener' }, { titulo: 'Acceso', descripcion: 'Desde computadora y celular' }, { titulo: 'Archivos', descripcion: 'Fotos y documentos guardados aparte de la aplicación' }] },
  detalle: { etiqueta: 'Servicios · Alojamiento en la nube', titulo: 'Tu ERP en la nube, sin preocuparte por servidores.', entrada: 'Comprar, instalar y mantener un servidor consume tiempo y dinero. Nosotros alojamos y gestionamos Mincore, para que tu equipo se concentre en la operación.' },
  general: { etiqueta: '01 / Descripción general', titulo: 'Alojamiento y gestión de Mincore ERP.', entrada: 'Gestionamos lo necesario para que tu ERP funcione: la aplicación, la base de datos y el almacenamiento de tus archivos.', tarjetas: [
    { titulo: 'Todo en un solo lugar', descripcion: 'La aplicación, la base de datos y los archivos, a cargo de Mincore.' }, { titulo: 'Acceso protegido', descripcion: 'La conexión viaja cifrada y cada persona entra con su propia clave.' }, { titulo: 'Un punto de contacto', descripcion: 'Ante un problema, hablas con nosotros.' },
  ] },
  caracteristicas: [{ etiqueta: '02 / Características principales', titulo: 'Ventajas del alojamiento en la nube.', tarjetas: [
    { titulo: 'Acceso desde oficina y campo', descripcion: 'En computadora o celular. Checklist, combustible, IPERC y órdenes de trabajo también se registran sin señal.' },
    { titulo: 'Actualizaciones sin instalar nada', descripcion: 'Mincore publica las mejoras y te avisa.' },
    { titulo: 'Seguridad de tu información', descripcion: 'Cada empresa ve solo sus datos, y los archivos se guardan aparte del servidor de la aplicación.' },
    { titulo: 'Crece contigo', descripcion: 'Sumas usuarios y módulos sin cambiar de equipos.' },
    { titulo: 'Sin inversión en servidores', descripcion: 'Evitas comprar, instalar y mantener hardware.' },
  ] }],
  faq: { etiqueta: '03 / Preguntas frecuentes', titulo: 'Antes de contratar.', preguntas: [
    { pregunta: '¿Qué es el alojamiento en la nube?', respuesta: 'El ERP funciona en servidores conectados a internet, no en una máquina de tu empresa.' },
    { pregunta: '¿Tengo que instalar algo?', respuesta: 'No. Se abre en el navegador y en el celular puede añadirse a la pantalla de inicio.' },
    { pregunta: '¿Quién actualiza el sistema?', respuesta: 'Mincore. Te avisamos de las mejoras.' },
    { pregunta: '¿Mis datos están seguros?', respuesta: 'La conexión viaja cifrada, cada persona tiene su acceso y cada empresa ve solo lo suyo.' },
    { pregunta: '¿Incluye el alojamiento en el precio?', respuesta: '[Por confirmar]' },
  ] },
  contacto: { etiqueta: 'Conversemos', titulo: 'Pide una demostración.', entrada: 'Te mostramos Mincore con un caso de tu operación.' },
  cierre: { etiqueta: 'Servicios · Alojamiento en la nube', titulo: 'Tu ERP en la nube, listo para usarlo.', entrada: 'Mira cómo funciona Mincore con un caso de tu operación.', acciones: [{ texto: 'Solicitar una demo', url: 'mailto:consultas@mincoreerp.com.pe?subject=Alojamiento%20en%20la%20nube' }] },
} satisfies Servicio
