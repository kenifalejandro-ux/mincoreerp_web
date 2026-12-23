// src/contenido/SoporteErp.ts
import { soporte, type Servicio } from './servicios'
export const escena = { centro: ['Tu ERP', 'Mincore', 'Tu equipo'], nodos: ['Soporte diario', 'Urgencias 24/7', 'Mejoras', 'Capacitación'], titulo: 'Soporte conectado a tu operación' }
export const aviso = { titulo: 'Reporte de una incidencia desde el celular', descripcion: 'Reporte de una incidencia por WhatsApp con captura y respuesta del equipo de soporte', soporte: 'Soporte Mincore', problema: ['No carga el módulo', 'de combustible'], captura: 'captura', respuesta: ['Recibido. Lo estamos', 'revisando.'], equipo: 'Equipo de soporte', sinConexion: 'Sin señal: se envía al volver' }
export default {
  hero: { etiqueta: 'Servicios · Soporte ERP', titulo: 'Tu ERP, siempre', acento: 'en funcionamiento.', descripcion: 'Acompañamos a tu empresa cuando ya usa Mincore: soporte diario, urgencias y mejoras continuas del sistema.' },
  ruta: 'Servicios / Soporte ERP', demo: 'Consultar soporte',
  encabezado: { titulo: 'Soporte para tu ERP.', accion: 'Escribir por WhatsApp', url: soporte.whatsapp },
  prueba: { etiqueta: 'Cómo atendemos', elementos: [{ titulo: 'Diario', descripcion: 'Lunes a viernes, 9:00 a. m. a 5:00 p. m.' }, { titulo: 'Urgencias', descripcion: 'WhatsApp 24/7 para caídas y averías' }, { titulo: 'Mejoras', descripcion: 'Avisadas por llamada y por escrito' }] },
  detalle: { etiqueta: 'Servicios · Soporte ERP', titulo: 'Tu ERP, siempre disponible para tu equipo.', entrada: 'Cuando el sistema se detiene o alguien necesita ayuda, el trabajo se frena. Tu equipo tiene soporte diario, urgencias por WhatsApp y mejoras continuas.' },
  general: { etiqueta: '01 / Descripción general', titulo: 'Soporte para el sistema que ya usas.', entrada: 'Atendemos consultas, incidencias y solicitudes de mejora de tu equipo. El soporte se contrata aparte de la implementación.', tarjetas: [
    { titulo: 'Consultas del día a día', descripcion: 'Dudas de uso y de registro, de lunes a viernes en horario de oficina.' }, { titulo: 'Urgencias 24/7', descripcion: 'Si el sistema cae o hay una avería, repórtala por WhatsApp a cualquier hora.' }, { titulo: 'Mejoras continuas', descripcion: 'Actualizaciones y nuevas funciones, con aviso previo.' },
  ] },
  caracteristicas: [
    { etiqueta: '02 / Urgencias', titulo: 'Caídas, averías e incidencias, a cualquier hora.', entrada: 'Repórtalas por WhatsApp con una captura y la hora del problema. En los módulos que lo permiten, tu personal sigue registrando sin señal y los datos se envían al volver la conexión.' },
    { etiqueta: '03 / Actualizaciones y mejoras', titulo: 'Cada cambio, avisado y documentado.', entrada: 'Te avisamos por llamada y dejamos el registro por escrito en WhatsApp o correo: qué cambió, cuándo y qué debe revisar tu equipo.' },
    { etiqueta: '04 / Capacitación continua', titulo: 'Capacitamos a quien ingresa y a cada novedad.', entrada: 'Formamos a personal nuevo y explicamos las funciones que se agregan al sistema, para que nadie quede atrás con los cambios.' },
  ],
  faq: { etiqueta: '05 / Preguntas frecuentes', titulo: 'Lo que más preguntan.', preguntas: [
    { pregunta: '¿Qué pasa si no hay señal en campo?', respuesta: 'Tu personal entra con su DNI y su clave desde su celular. Tras el primer ingreso con red, puede seguir trabajando sin señal. Si pasan 7 días sin conectarse, debe volver a entrar con red una vez.' },
    { pregunta: '¿El soporte está incluido en la implementación?', respuesta: 'No. El soporte es un servicio aparte de la implementación.' },
    { pregunta: '¿Cuándo atienden urgencias?', respuesta: 'Las 24 horas, por WhatsApp, para caídas, averías e incidencias. Las consultas comunes, de lunes a viernes de 9:00 a. m. a 5:00 p. m.' },
    { pregunta: '¿Cómo me entero de una mejora?', respuesta: 'Te llamamos y dejamos evidencia escrita por WhatsApp o correo.' },
  ] },
  contacto: { etiqueta: '¿Ya usas Mincore?', titulo: 'Escríbenos por WhatsApp.', entrada: 'Reporta una incidencia o consulta, y te ayudamos.' },
  cierre: { etiqueta: 'Servicios · Soporte ERP', titulo: 'Tu sistema, con alguien que responde.', entrada: 'Soporte diario, urgencias por WhatsApp y mejoras continuas para tu equipo.', acciones: [{ texto: 'Escribir por WhatsApp', url: soporte.whatsapp }] },
} satisfies Servicio
