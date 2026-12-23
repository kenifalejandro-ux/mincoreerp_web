// src/contenido/global.ts
import rutas from './rutas'

export const nombres = {
  Inicio: 'Mincore ERP', MineriaNoMetalica: 'Minería no metálica', TransporteDeCarga: 'Transporte de carga',
  Pymes: 'Empresas pequeñas y medianas', MantenimientoPreventivo: 'Mantenimiento preventivo', OrdenesDeTrabajo: 'Órdenes de trabajo',
  LogisticaAlmacen: 'Logística y almacén', Mantenimiento: 'Mantenimiento', Operaciones: 'Operaciones', Proveedores: 'Proveedores', Ssoma: 'SSOMA',
  SoporteEmpresarial: 'Soporte empresarial', SoporteErp: 'Soporte ERP', AlojamientoNube: 'Alojamiento en la nube', CentroDeSoporte: 'Centro de soporte',
  Noticias: 'Noticias', EstudiosDeCaso: 'Estudios de caso', Cushuro: 'Cushuro', AcercaDeMincore: 'Acerca de Mincore', Contactanos: 'Contáctanos',
  ChecklistIperc: 'Checklist IPERC', ControlCombustible: 'Control de combustible', Documentos: 'Control de documentos', LogisticaGuia: 'Logística y almacén',
  MantenimientoGuia: 'Mantenimiento', TrabajoSinSenal: 'Trabajo sin señal', Urea: 'Gestión de urea industrial',
} satisfies Record<keyof typeof rutas, string>
export type Pagina = keyof typeof nombres
export type Opcion = { nombre: string; paginas: Pagina[] } | Pagina | null
export const pestanas: { titulo: string; opciones: Opcion[] }[] = [
  { titulo: 'Soluciones', opciones: [
    { nombre: 'Por industria', paginas: ['MineriaNoMetalica', 'TransporteDeCarga'] },
    { nombre: 'Por tamaño de empresa', paginas: ['Pymes'] },
    { nombre: 'Mantenimiento de activos', paginas: ['MantenimientoPreventivo', 'OrdenesDeTrabajo'] },
  ] },
  { titulo: 'Nuestros productos', opciones: [
    { nombre: 'Mincore ERP', paginas: ['LogisticaAlmacen', 'Mantenimiento', 'Operaciones', 'Proveedores', 'Ssoma'] }, null,
  ] },
  { titulo: 'Servicios', opciones: ['SoporteEmpresarial', 'SoporteErp', 'AlojamientoNube', 'CentroDeSoporte'] },
  { titulo: 'Recursos', opciones: ['Noticias', 'EstudiosDeCaso'] },
  { titulo: 'Acerca de', opciones: ['AcercaDeMincore', 'Contactanos'] },
]
export const cabecera = {
  marca: 'mincore', erp: 'ERP', demo: 'Solicitar demo', principal: 'Principal', abrir: 'Abrir menú', cerrar: 'Cerrar menú',
  buscar: 'Buscar', cerrarBusqueda: 'Cerrar búsqueda', tituloBusqueda: 'Buscar en Mincore ERP', sinResultados: 'No se encontraron secciones.',
  analytics: 'Analytics Mincore', pronto: 'Próximamente', subnav: 'En esta sección',
}
export const pie = {
  frase: 'Digitalizamos las operaciones de minería no metálica e integramos sus áreas en un mismo ERP, con extensiones a otros sectores.',
  soluciones: 'Soluciones', plataforma: 'Plataforma', producto: 'mincoreERP', faq: 'Preguntas frecuentes', contacto: 'Contacto',
  correo: 'kenif.alejandro@mincoreerp.com.pe', celular: '933 838 793', ubicacion: 'Lima, Perú',
  derechos: '© 2026 Mincore S.A.C. Todos los derechos reservados.', privacidad: 'Política de privacidad', condiciones: 'Condiciones de uso', lugar: 'Hecho en Lima, Perú',
  facebook: 'Facebook', linkedin: 'LinkedIn',
}
