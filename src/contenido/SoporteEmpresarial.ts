// src/contenido/SoporteEmpresarial.ts
import type { Servicio } from './servicios'
export const escena = { entrada: ['Cuadernos', 'Excel', 'Papeles'], salida: ['Combustible', 'Mantenimiento', 'SSOMA'], antes: 'HOY', despues: 'CON MINCORE', titulo: 'Del registro manual a un solo sistema' }
export const registro = { titulo: 'Del cuaderno al formulario en el celular', descripcion: 'Un registro escrito a mano que pasa a formularios de Mincore en el celular', antes: 'Registro a mano', despues: 'Formularios Mincore', formularios: ['Combustible', 'Checklist', 'Orden de trabajo', 'Documentos'] }
export default {
  hero: { etiqueta: 'Servicios · Soporte empresarial', titulo: 'Del papel al ERP', acento: 'sin parar tu operación.', descripcion: 'Te acompañamos desde el primer día: pasamos tu registro manual y tus Excel a Mincore, y capacitamos a tu equipo para usarlo.' },
  ruta: 'Servicios / Soporte empresarial', demo: 'Solicitar implementación',
  encabezado: { titulo: 'Tu puerta de entrada a Mincore.', accion: 'Solicitar implementación', url: '#cierre' },
  nota: 'Atención remota. Solo vamos a tu empresa si lo solicitas expresamente.',
  prueba: { etiqueta: 'Así trabajamos', elementos: [{ titulo: 'Remoto', descripcion: 'Acompañamiento por llamada, WhatsApp y correo' }, { titulo: 'Horario', descripcion: 'Lunes a viernes, 9:00 a. m. a 5:00 p. m.' }, { titulo: 'Datos', descripcion: 'Migración hecha junto con tu equipo' }] },
  detalle: { etiqueta: 'Servicios · Soporte empresarial', titulo: 'Pasa de cuadernos y Excel a un solo sistema.', entrada: 'Cuando la información vive en papeles y hojas sueltas, las tareas manuales se acumulan. Te acompañamos para que tu operación pase a Mincore sin frenar el trabajo diario.' },
  general: { etiqueta: '01 / Descripción general', titulo: 'Tu puerta de entrada a Mincore.', entrada: 'Soporte empresarial es el acompañamiento para pasar tu operación de papel y Excel a Mincore: implementación, migración de tus datos y formación inicial de tu personal.', tarjetas: [
    { titulo: 'Acompañamiento directo', descripcion: 'Una persona de Mincore sigue tu proceso de principio a fin.' }, { titulo: 'Tus datos, contigo', descripcion: 'Migramos tu información junto con tu equipo y revisamos cada registro.' }, { titulo: 'Implementación por etapas', descripcion: 'Activamos primero lo que tu operación necesita y sumas módulos después.' },
  ] },
  caracteristicas: [
    { etiqueta: '02 / Del registro manual al digital', titulo: 'Deja el Excel y el cuaderno.', entrada: 'Identificamos qué registras hoy a mano (combustible, checklists, órdenes de trabajo, documentos) y lo llevamos a formularios de Mincore, con el mismo orden que ya usas.' },
    { etiqueta: '03 / Migración de datos', titulo: 'Tus datos, migrados con cuidado.', entrada: 'Pasamos tus listas de equipos, personal, unidades y registros históricos. Tú confirmas la información y nosotros la cargamos y la revisamos contigo.', tarjetas: [{ titulo: 'Relevamiento', descripcion: 'Revisamos qué información tienes y en qué formato.' }, { titulo: 'Carga', descripcion: 'Cargamos los datos en Mincore y validamos los totales.' }, { titulo: 'Confirmación', descripcion: 'Tu equipo revisa una muestra antes de dar por cerrada la carga.' }] },
    { etiqueta: '04 / Capacitación y arranque', titulo: 'Tu equipo listo para usarlo.', entrada: 'Capacitamos a administradores y usuarios en su puesto de trabajo y acompañamos los primeros días de operación en remoto.', tarjetas: [{ titulo: 'Administradores', descripcion: 'Configuran empresa, perfiles y permisos.' }, { titulo: 'Usuarios de campo', descripcion: 'Aprenden a registrar desde el celular, también sin señal.' }, { titulo: 'Primeros días', descripcion: 'Seguimiento remoto para resolver dudas sobre la marcha.' }] },
  ],
  faq: { etiqueta: '05 / Preguntas frecuentes', titulo: 'Antes de empezar.', preguntas: [
    { pregunta: '¿Cuánto dura la implementación?', respuesta: 'Depende del tamaño de tu operación y de la cantidad de datos a migrar. Lo acordamos al inicio, con un plan por etapas.' },
    { pregunta: '¿Hay visitas presenciales?', respuesta: 'No por defecto. Todo es remoto, salvo que tu empresa lo solicite expresamente.' },
    { pregunta: '¿El soporte está incluido?', respuesta: 'No. El soporte del sistema es un servicio aparte de la implementación.' },
    { pregunta: '¿Integran sistemas de terceros?', respuesta: 'No. Esta implementación no incluye integración con otros sistemas.' },
    { pregunta: '¿En qué horario atienden?', respuesta: 'Lunes a viernes, de 9:00 a. m. a 5:00 p. m.' },
  ] },
  contacto: { etiqueta: 'Conversemos', titulo: 'Empecemos por tu operación.', entrada: 'Cuéntanos cómo trabajas hoy y te decimos por dónde empezar.' },
  cierre: { etiqueta: 'Servicios · Soporte empresarial', titulo: 'Empieza tu paso del papel al ERP.', entrada: 'Cuéntanos cómo trabajas hoy y te decimos por dónde empezar.', acciones: [{ texto: 'Solicitar implementación', url: 'mailto:consultas@mincoreerp.com.pe?subject=Soporte%20empresarial' }] },
} satisfies Servicio
