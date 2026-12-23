// src/contenido/Inicio.ts
import rutas from './rutas'
export const beneficiosPortada = { etiqueta: 'Diseñado para operar', elementos: [{ titulo: 'Offline', descripcion: 'Captura en campo sin señal' }, { titulo: 'Cloud', descripcion: 'Información disponible 24/7' }, { titulo: 'Modular', descripcion: 'Crece al ritmo de tu operación' }] }
export default {
  hero: { etiqueta: 'Software de gestión empresarial', titulo: 'Control total.', acento: 'Desde el terreno.', descripcion: 'Conecta flota, mantenimiento, combustible y compras en una plataforma creada para la realidad de tu operación..' },
  explorar: 'Explorar plataforma',
  intro: { etiqueta: 'La Operación, conectada', titulo: 'Menos reacción. Más control', entrada: 'Cuando la información vive en hojas, chats y papeles, el costo aparece en la operación. Mincore ERP conecta a tu equipo y a tus proveedores en un flujo de trabajo único, para que la información fluya y las decisiones se tomen a tiempo.' },
  introDetalle: 'Mincore integra los procesos críticos en un flujo claro. Tu equipo registra una vez; la gerencia ve el panorama completo y actúa a tiempo.', introEnlace: 'Conoce cómo funciona',
  introTitulo: ['Menos reacción.', 'Más control'],
  tablero: { vivo: 'LIVE', etiqueta: 'Centro de control', titulo: 'Todo lo que ocurre en campo, visible en una sola pantalla.', numero: '24/7', indicador: 'Visibilidad operativa', empresa: 'Tu empresa', principal: 'Control de viajes · Todas las sedes', vistas: ['Resumen', 'Detalle'], periodos: ['24 h', '7 días', '30 días'], ampliar: 'Pantalla completa', salir: 'Salir',
    cifras: [{ titulo: 'Viajes activos', valor: '4' }, { titulo: 'Programados', valor: '2' }, { titulo: 'Alertas críticas', valor: '3' }, { titulo: 'Por revisar', valor: '12' }], panel: 'Vista en vivo', flota: 'Flota en operación', destino: 'Destino', origen: 'Origen', activo: 'En ruta', detalle: 'Viajes cerrados · últimos 30 días (horas)' },
  modulos: { etiqueta: 'UN SISTEMA. TODA LA OPERACIÓN.', titulo: 'Diseñado desde el núcleo minero.', entrada: 'Soluciones de software empresarial inteligentes para cada equipo.', tarjetas: [
    { titulo: 'Operaciones', descripcion: 'Unidades, viajes y conductores, con el avance de cada frente en tiempo real.', detalle: 'Combustible: cada litro registrado y cada desvío visible.', enlace: { texto: 'Ir', url: rutas.Operaciones } },
    { titulo: 'Mantenimiento', descripcion: 'Checklists, órdenes de trabajo y preventivos por horas de operación, con indicadores de disponibilidad.', detalle: 'Anticípate a la parada, no reacciones a ella.', enlace: { texto: 'Ir', url: rutas.Mantenimiento } },
    { titulo: 'Proveedores', descripcion: 'Registro de proveedores, compras, recepciones e historial de precios comparable.', detalle: 'Decide con trazabilidad y datos comparables.', enlace: { texto: 'Ir', url: rutas.Proveedores } },
    { titulo: 'SSOMA', descripcion: 'Matriz IPERC: peligros, riesgos y controles, cada uno con su responsable y seguimiento.', detalle: 'Cada peligro con su control y su responsable.', enlace: { texto: 'Ir', url: rutas.Ssoma } },
    { titulo: 'Logística y almacén', descripcion: 'Órdenes de compra, repuestos, artículos y EPP con stock, recepción y trazabilidad.', detalle: 'Cada compra con su orden, su recepción y su factura.', enlace: { texto: 'Ir', url: rutas.LogisticaAlmacen } },
  ] },
  carrusel: { titulo: ['Diseñado desde', 'el', 'núcleo minero.'], anterior: 'Anterior', siguiente: 'Siguiente', region: 'Módulos de Mincore', ver: 'Ver' },
  panorama: { etiqueta: 'PLATAFORMA SEGURA Y ESCALABLE', titulo: 'Un único sistema, diseñado para minería y transporte.', historia: 'Nacido en la operación', texto: 'Mincore se construye pensando en quienes trabajan en cantera, planta y carretera: simple en el campo, sólido para la empresa.', tarjetas: [
    { titulo: 'Operación en tiempo real', descripcion: 'Unidades, viajes y combustible conectados en una sola pantalla, con alertas de desvío al instante.', url: rutas.Operaciones, enlace: 'Ver Operaciones' },
    { titulo: 'Mantenimiento que se anticipa', descripcion: 'Checklists, órdenes de trabajo y preventivos por horas de operación, con indicadores de disponibilidad.', url: rutas.Mantenimiento, enlace: 'Ver Mantenimiento' },
  ] },
  campo: { etiqueta: 'DEL CAMPO A LA DECISIÓN', titulo: 'Cada dato entra una vez. El valor se multiplica.', entrada: 'Un checklist puede generar una orden. Una carga puede activar una alerta. Un dato de campo puede cambiar una decisión gerencial.', tarjetas: [
    { titulo: 'Registra', descripcion: 'Desde el celular, incluso sin señal.' }, { titulo: 'Conecta', descripcion: 'La información fluye entre módulos.' }, { titulo: 'Decide', descripcion: 'Indicadores claros, en tiempo real.' },
  ] },
  campoTitulo: ['Cada dato entra una vez.', 'El valor se multiplica.'],
  checklist: { titulo: 'Checklist pre-uso', unidad: 'Unidad VT-018', progreso: '8 de 11 puntos completados', puntos: ['Nivel de aceite', 'Sistema de frenos', 'Estado de neumáticos'], continuar: 'Continuar revisión', sincronizado: 'Sincronizado', cuando: 'Hace 2 min' },
  ventajas: { titulo: 'Empresas de todos los tamaños operan con claridad desde el primer día.', entrada: 'Vamos a redefinir cómo trabaja tu operación. Fácil de implementar, de usar y de escalar: Mincore simplifica la gestión para minería, canteras y transporte.', tarjetas: [
    { titulo: 'Un sistema, control total', descripcion: '¿Hojas, chats y papeles a la vez? Mincore reúne flota, combustible, mantenimiento y compras en una sola plataforma, con la misma información para todo tu equipo.' },
    { titulo: 'Funciona sin señal', descripcion: 'Captura en campo, aunque no haya cobertura. Tu gente registra desde el terreno y la información se sincroniza sola cuando vuelve la conexión.' },
    { titulo: 'Modular y a tu medida', descripcion: 'Activa solo lo que necesitas. Cada módulo es independiente y se enciende por empresa y por perfil, para crecer al ritmo de tu operación.' },
    { titulo: 'Hecho para minería y transporte', descripcion: 'Pensado desde la realidad del terreno. Viajes, tanques, unidades y turnos tal como se trabajan en cantera, planta y carretera.' },
    { titulo: 'Soporte que acompaña', descripcion: 'Una persona real, en cada etapa. Te ayudamos a implantar, capacitar a tu equipo y ajustar el sistema mientras tu operación evoluciona.' },
  ] },
  ventajaDetalle: 'Un software flexible y completo que reemplaza varios sistemas sueltos por una plataforma única, que funciona incluso donde no hay señal.',
  controlTitulo: ['Simple para el', 'campo.', 'Sólido para la', 'empresa.'],
  control: { etiqueta: 'CONTROL SIN FRICCIÓN', titulo: 'Simple para el campo. Sólido para la empresa.', entrada: 'Una plataforma que tu equipo puede adoptar y tu empresa puede auditar. Cada usuario ve lo que necesita y cada acción deja una huella.', tarjetas: [
    { titulo: 'Datos aislados por empresa', descripcion: 'Tu información vive en un entorno propio y protegido.' },
    { titulo: 'Perfiles y permisos por rol', descripcion: 'Cada persona accede solo a las funciones que necesita.' },
    { titulo: 'Trabajo online y offline', descripcion: 'La operación continúa en los puntos más remotos.' },
    { titulo: 'Respaldo y trazabilidad', descripcion: 'Cada movimiento queda registrado y disponible para auditoría.' },
  ] },
  adnTitulo: ['Hecho para quienes', 'mueven material.'],
  pestanasProducto: { titulo: ['Todo lo que necesitas para', 'crecer', 'en un único sistema empresarial.'], etiqueta: 'Productos Mincore', marca: 'mincore', erp: 'ERP', analytics: 'Analytics', detalleAnalytics: 'Comparte indicadores y alertas con tu equipo y tu gerencia, sobre la misma información de tu ERP, sin copiar datos de un lado a otro.' },
  pantallaProducto: {
    menu: ['Resumen', 'Flota', 'Combustible', 'Mantenimiento', 'Órdenes de trabajo', 'Compras', 'SSOMA'],
    erp: { titulo: 'Resumen de operación', vivo: 'En vivo', tanquetas: 'Tanquetas', total: '750 / 1,960 gal', tanques: [
      { nombre: 'TQT-001', valor: '280 gal', porcentaje: 100 }, { nombre: 'TQT-002', valor: '280 gal', porcentaje: 100 }, { nombre: 'TQT-003', valor: '190 gal', porcentaje: 68 },
    ], nota: '+ 4 vacías · libre 1,210 gal', eventos: 'Últimos eventos', lista: [
      { titulo: 'Recepción de cisterna', texto: '1000 gal · Tanque cancha' }, { titulo: 'Llegada a destino', texto: 'Unidad 014' }, { titulo: 'Detenida por avería', texto: 'Unidad 021' }, { titulo: 'Orden de trabajo abierta', texto: 'Unidad 009 · Preventivo' },
    ], consumo: 'Consumo por unidad', periodo: 'Últimos 7 días' },
    analytics: { titulo: 'Indicadores de mantenimiento', periodo: 'Últimas 7 semanas', disponibilidad: 'Disponibilidad por semana', meta: 'Meta 95%', semanas: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7'],
      indicadores: [
        { titulo: 'Disponibilidad', valor: '96.1%', nota: 'Meta 95%' }, { titulo: 'Tiempo de reparación', valor: '5.7 h', nota: 'Meta 6 h' }, { titulo: 'Entre fallas', valor: '212 h', nota: 'Meta 200 h' }, { titulo: 'Fallas', valor: '14', nota: '3 críticas' },
      ],
      fallas: 'Fallas por sistema', sistemas: [
        { nombre: 'Motor', valor: '5', porcentaje: 80 }, { nombre: 'Frenos', valor: '4', porcentaje: 56 }, { nombre: 'Eléctrico', valor: '3', porcentaje: 40 }, { nombre: 'Hidráulico', valor: '2', porcentaje: 24 },
      ],
      horas: 'Horas perdidas por área', areas: [
        { nombre: 'Taller', valor: '38 h', porcentaje: 70 }, { nombre: 'Cantera', valor: '25 h', porcentaje: 46 }, { nombre: 'Transporte', valor: '16 h', porcentaje: 30 },
      ], nota: 'Carga de trabajo: 12 órdenes abiertas',
    },
  },
  producto: { titulo: 'Todo lo que necesitas para crecer, en un único sistema empresarial.', erp: 'Mincore ERP', analytics: 'Mincore Analytics', descripcionErp: 'Optimiza la operación de tu empresa minera, de canteras o de transporte con Mincore ERP: una plataforma unificada para flota, combustible, mantenimiento, compras y seguridad, que funciona en el terreno y reúne toda la información en un solo lugar.', descripcionAnalytics: 'Toma decisiones con los datos de tu propia operación. Mincore Analytics reúne los indicadores de combustible, flota y mantenimiento en tableros claros y listos para presentar.', caracteristicas: 'Características principales', listaErp: ['Gestión de flota, viajes y unidades', 'Control de combustible por tanque y unidad', 'Mantenimiento con órdenes de trabajo', 'Compras, proveedores y almacén', 'Captura en campo, aunque no haya señal'], listaAnalytics: ['Disponibilidad, consumo y fallas en un vistazo', 'Alertas ante desvíos, en tiempo real', 'Metas y tendencias por periodo', 'Vistas e informes según el perfil'], mas: 'Más información' },
  adn: { etiqueta: 'ADN MINERO', titulo: 'Hecho para quienes mueven material.', entrada: 'No adaptamos un ERP genérico. Modelamos la operación real de minería no metálica, canteras, plantas y transporte pesado.', tarjetas: [
    { titulo: 'Minería y transporte', descripcion: 'Minería no metálica: calizas, cal, yeso y arcillas, del frente de extracción a la planta. Transporte de carga de materia prima desde las canteras, con control de viajes, conductores, combustible y mantenimiento.' },
    { titulo: 'Canteras y agregados', descripcion: 'Extracción, chancado y despacho de agregados, con el registro de cada carga, cada unidad y cada turno.' },
  ] },
  faqTitulo: ['Antes de dar', 'el', 'siguiente', 'paso.'],
  faq: { etiqueta: 'PREGUNTAS FRECUENTES', titulo: 'Antes de dar el siguiente paso.', preguntas: [
    { pregunta: '¿Mincore reemplaza todos mis sistemas actuales?', respuesta: 'No tiene que hacerlo de golpe. La implantación es modular: empiezas por el proceso que hoy genera más dolor y luego sumas el resto.' },
    { pregunta: '¿Funciona en campo cuando no hay señal?', respuesta: 'Sí. El celular registra sin señal y sincroniza cuando vuelve la conexión.' },
    { pregunta: '¿Cuánto demora la implementación?', respuesta: 'Depende de cuántos módulos activas y de cuántos datos hay que migrar. Lo definimos en una primera reunión.' },
    { pregunta: '¿Cómo protegen la información de mi empresa?', respuesta: 'Cada empresa tiene sus datos aislados, con permisos por rol y registro de cada acción.' },
  ] },
  cierre: { etiqueta: 'TU SIGUIENTE TURNO EMPIEZA AQUÍ', titulo: 'Convierte tu operación en una ventaja.', entrada: 'Agenda una conversación de 30 minutos. Te mostraremos cómo Mincore se adapta a tus procesos, sin presentaciones genéricas.', acciones: [{ texto: 'Solicitar demo', url: rutas.Contactanos }] },
  demo: { nombre: 'Nombre y apellido', correo: 'Correo corporativo', empresa: 'Empresa', ejemplos: { nombre: 'Tu nombre', correo: 'nombre@empresa.com', empresa: 'Nombre de tu empresa' }, motivo: 'Principal desafío', elegir: 'Selecciona una opción', opciones: ['Control de flota y viajes', 'Combustible', 'Mantenimiento', 'Proveedores y compras', 'SSOMA', 'Otro'], enviar: 'Solicitar demo', nota: 'Sin compromiso. Responderemos en menos de un día hábil.' },
}
