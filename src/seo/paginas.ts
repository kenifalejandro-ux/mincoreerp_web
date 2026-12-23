// src/seo/paginas.ts — título (≤60) y descripción (120–160) por ruta. Única fuente para <head>, sitemap y JSON-LD.
import rutas from '../contenido/rutas'

export type Pagina = { title: string; description: string; prioridad: number; indexar?: boolean }

const P: Record<string, Pagina> = {
  [rutas.Inicio]: { title: 'Mincore ERP · Control total desde el terreno', description: 'Conecta flota, mantenimiento, combustible y compras en una plataforma creada para la realidad de tu operación minera y de transporte.', prioridad: 1 },
  [rutas.Operaciones]: { title: 'Operaciones: viajes, combustible y urea · Mincore ERP', description: 'Controla unidades, viajes, combustible y urea en un mismo historial. Reemplaza cuadernos de vales, planillas dispersas y llamadas.', prioridad: .9 },
  [rutas.Mantenimiento]: { title: 'Gestión de mantenimiento de flota · Mincore ERP', description: 'Estado de cada unidad, checklists, órdenes de trabajo y mantenimiento preventivo. Consulta disponibilidad, cumplimiento y costos registrados.', prioridad: .9 },
  [rutas.Proveedores]: { title: 'Gestión de proveedores · Mincore ERP', description: 'Organiza, valida y da seguimiento a proveedores de repuestos, combustible, lubricantes y servicios desde una gestión centralizada.', prioridad: .9 },
  [rutas.Ssoma]: { title: 'SSOMA: seguridad del personal en mina · Mincore ERP', description: 'Controles de seguridad desde el celular, continuidad sin señal y trazabilidad de los registros de cada tarea en tu operación.', prioridad: .9 },
  [rutas.LogisticaAlmacen]: { title: 'Logística y almacén: repuestos y materiales · Mincore ERP', description: 'Catálogo, existencias, movimientos y Kardex: sabe qué tienes, dónde está, qué salió, quién lo recibió y cuánto costó.', prioridad: .9 },
  [rutas.MineriaNoMetalica]: { title: 'ERP para minería no metálica · Mincore ERP', description: 'Conecta flota, mantenimiento de planta, combustible, documentos y cumplimiento SSOMA en un mismo sistema pensado para cantera.', prioridad: .8 },
  [rutas.TransporteDeCarga]: { title: 'Software para transporte de carga · Mincore ERP', description: 'Programa viajes, sigue tus unidades y controla combustible, urea, mantenimiento y documentos desde una sola plataforma.', prioridad: .8 },
  [rutas.Pymes]: { title: 'ERP para pymes con operación en campo · Mincore ERP', description: 'Digitaliza los procesos que mueven tu negocio. Conecta Operaciones, Proveedores, Mantenimiento y SSOMA desde una sola plataforma.', prioridad: .8 },
  [rutas.MantenimientoPreventivo]: { title: 'Mantenimiento preventivo de flota · Mincore ERP', description: 'Calcula cuándo toca el siguiente servicio de cada equipo, qué nivel de MP corresponde y qué tareas y repuestos preparar para el taller.', prioridad: .8 },
  [rutas.OrdenesDeTrabajo]: { title: 'Órdenes de trabajo de mantenimiento · Mincore ERP', description: 'Registra lo que pasa en campo, asigna el trabajo y sigue tareas, repuestos y costos hasta el cierre de cada orden de trabajo.', prioridad: .8 },
  [rutas.SoporteEmpresarial]: { title: 'Soporte empresarial: del papel al ERP · Mincore', description: 'Te acompañamos desde el primer día: pasamos tu registro manual y tus Excel a Mincore y capacitamos a tu equipo para usarlo.', prioridad: .7 },
  [rutas.SoporteErp]: { title: 'Soporte ERP: ayuda diaria y urgencias · Mincore', description: 'Acompañamos a tu empresa cuando ya usa Mincore: soporte diario, urgencias por WhatsApp y mejoras continuas del sistema.', prioridad: .7 },
  [rutas.AlojamientoNube]: { title: 'ERP en la nube, sin servidores propios · Mincore', description: 'Nos encargamos del alojamiento de Mincore. Tu equipo solo necesita un navegador y conexión a internet para operar.', prioridad: .7 },
  [rutas.CentroDeSoporte]: { title: 'Centro de soporte · Mincore ERP', description: 'Manuales y videos cortos dentro de tu ERP, en el botón Ayuda. Consulta primero con el administrador del ERP de tu empresa.', prioridad: .5 },
  [rutas.EstudiosDeCaso]: { title: 'Estudios de caso · Empresas que operan con Mincore', description: 'Control de combustible y urea de 44 unidades, con web propia y ERP. Conoce cómo operan las empresas que ya usan Mincore.', prioridad: .6 },
  [rutas.Cushuro]: { title: 'Caso Cushuro: control de combustible en campo · Mincore', description: 'Calera de cal viva con 10 hornos y despacho a mina. Web y ERP para su operación diaria, con datos de uso desde noviembre de 2026.', prioridad: .6 },
  [rutas.Noticias]: { title: 'Guías para operar mejor · Mincore ERP', description: 'Artículos prácticos sobre combustible, urea, mantenimiento y trabajo en campo para operaciones mineras y de transporte.', prioridad: .6 },
  [rutas.ControlCombustible]: { title: 'Control de combustible: cargado vs. consumido · Mincore', description: 'Registro ordenado de cada carga, despacho y consumo de la flota, para que lo comprado, despachado y consumido coincida.', prioridad: .5 },
  [rutas.Urea]: { title: 'Gestión de urea industrial: stock y despachos · Mincore', description: 'Cómo controlar el stock de urea y cada entrega a la flota para que la operación no se detenga por falta de producto.', prioridad: .5 },
  [rutas.TrabajoSinSenal]: { title: 'Operación en campo sin conectividad · Mincore', description: 'Qué ocurre cuando la operación no tiene red, cómo se pierden los datos y cómo el registro puede seguir sin detenerse.', prioridad: .5 },
  [rutas.MantenimientoGuia]: { title: 'Gestión del mantenimiento: de la OT al preventivo · Mincore', description: 'Cómo pasar de un mantenimiento reactivo a uno planificado, con historial por unidad y control de costos.', prioridad: .5 },
  [rutas.ChecklistIperc]: { title: 'Checklist e IPERC trazables en la operación · Mincore', description: 'Por qué el checklist de la unidad y la evaluación de riesgos deben poder mostrarse en cualquier momento, y qué cambia al digitalizarlos.', prioridad: .5 },
  [rutas.Documentos]: { title: 'Control documentario de flota: vencimientos · Mincore', description: 'Cómo un documento vencido puede detener una unidad y generar multas, y cómo las alertas tempranas evitan esa pérdida.', prioridad: .5 },
  [rutas.LogisticaGuia]: { title: 'Logística y almacén: trazabilidad de repuestos · Mincore', description: 'Cómo los repuestos y consumibles se pierden, se compran dos veces o se usan sin registro, y cómo recuperar el control del almacén.', prioridad: .5 },
  [rutas.AcercaDeMincore]: { title: 'Acerca de Mincore · ERP con ADN minero no metálico', description: 'Un ERP para pequeñas y medianas empresas con ADN minero no metálico, nacido para digitalizar la operación sin complicaciones ni costos altos.', prioridad: .6 },
  [rutas.Contactanos]: { title: 'Contáctanos · Cotización y demostración · Mincore ERP', description: 'Solicita una cotización, agenda una reunión o pide una demostración de Mincore ERP. Respondemos en el día.', prioridad: .7 },
}

export const NO_ENCONTRADA: Pagina = { title: 'Página no encontrada · Mincore ERP', description: 'La página que buscas no existe o cambió de dirección. Vuelve al inicio de Mincore ERP.', prioridad: 0, indexar: false }

export const norm = (p: string) => (p.length > 1 ? p.replace(/\/$/, '') : p).toLowerCase()
export const paginaDe = (ruta: string): Pagina => P[norm(ruta)] ?? NO_ENCONTRADA
export const todas = () => Object.entries(P)
