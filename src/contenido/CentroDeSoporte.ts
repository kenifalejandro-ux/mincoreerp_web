// src/contenido/CentroDeSoporte.ts
import { soporte } from './servicios'
export default {
  hero: { etiqueta: 'Centro de soporte', titulo: 'Estamos aquí', acento: 'para ayudarte.', descripcion: 'Accede a guías y soporte para Mincore ERP.' },
  login: 'Iniciar sesión',
  ayuda: { titulo: '¿Buscas guías de usuario?', entrada: 'Manuales y videos cortos dentro de tu ERP, en el botón Ayuda.', tarjetas: [
    { titulo: 'Entra a tu ERP', descripcion: 'Con tu DNI y tu clave, desde computadora o celular.' }, { titulo: 'Pulsa el botón Ayuda', descripcion: 'Se abre la guía de la pantalla en la que estás.' },
  ] },
  contacto: { titulo: 'Contactar con soporte', entrada: 'Elige el canal según tu caso.', tarjetas: [
    { titulo: 'Urgencias', canal: 'WhatsApp 933 838 792', horario: ', 24/7. Caídas, averías e incidencias.', url: soporte.whatsapp },
    { titulo: 'Llamada', canal: '933 838 792', horario: '. Consultas de lunes a viernes, de 9:00 a. m. a 5:00 p. m.', url: soporte.numero },
    { titulo: 'Correo', canal: 'soporte@mincoreerp.com.pe', horario: '. Consultas y solicitudes de mejora.', url: soporte.correo },
  ] },
  nuevo: { titulo: '¿Usuario nuevo?', entrada: 'Consulta primero con el administrador del ERP en tu empresa. Él puede ayudarte con tu acceso y tus permisos.' },
}
