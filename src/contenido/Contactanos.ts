// src/contenido/Contactanos.ts
import rutas from './rutas'
export const enlacesAcerca = [{ texto: 'Acerca de Mincore', url: rutas.AcercaDeMincore }, { texto: 'Contáctanos', url: rutas.Contactanos }]
export default {
  hero: { etiqueta: 'Contáctanos', titulo: 'Hablemos de ', acento: 'su operación.', descripcion: 'Solicite una cotización, agende una reunión o pida una demostración. Le respondemos en el día.' },
  ruta: 'Acerca de / Contáctanos',
  intro: { etiqueta: 'Escríbanos', titulo: 'Cotizaciones, reuniones y demostraciones.', entrada: 'Cuéntenos el tipo de operación, el número de unidades y lo que necesita ordenar. Con eso preparamos una propuesta acorde a su empresa.' },
  datos: [{ titulo: 'Correo', valor: 'kenif.alejandro@mincoreerp.com.pe', url: 'mailto:kenif.alejandro@mincoreerp.com.pe' }, { titulo: 'Celular', valor: '933 838 793', url: 'tel:+51933838793' }, { titulo: 'Ubicación', valor: 'Lima, Perú' }],
  formulario: {
    etiqueta: 'Formulario de contacto',
    nombre: 'Nombre', apellido: 'Apellido', correo: 'Correo', celular: 'Celular', empresa: 'Empresa', cargo: 'Cargo',
    operacion: 'Tipo de operación', operaciones: ['Minería no metálica', 'Transporte de carga', 'Constructora', 'Otra'],
    motivo: '¿Qué necesita?', motivos: ['Cotización', 'Agendar una reunión', 'Demostración del sistema', 'Otro'],
    mensaje: 'Mensaje', enviar: 'Enviar', nota: 'Esta es una maqueta: el formulario todavía no envía mensajes. Se conecta al hacer el sitio final.',
  },
}
