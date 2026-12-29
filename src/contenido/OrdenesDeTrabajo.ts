// src/contenido/OrdenesDeTrabajo.ts
import rutas from "./rutas";

export const estados = ["Abierta", "En progreso", "Completada", "Cancelada"] as const;
export const demo = {
  ejemplos: { nombre: "Tu nombre", correo: "nombre@empresa.com", empresa: "Nombre de tu empresa" },
  nombre: "Nombre y apellido",
  correo: "Correo corporativo",
  empresa: "Empresa",
  motivo: "Me interesa",
  elegir: "Selecciona una opción",
  opciones: [
    "Asignación y seguimiento",
    "Costos y repuestos",
    "Checklists y conformidad",
    "Todo el flujo de OT",
  ],
  enviar: "Solicitar una demostración",
  nota: "Usamos tus datos solo para responder tu solicitud.",
};
export const tablero = {
  titulo: "Ficha de trabajo",
  ejemplo: "Vista de ejemplo",
  avance: "Avance de tareas",
  hechas: "hechas",
  origen: "ORIGEN DE LA OT",
  etiqueta: "05 / Panel de órdenes",
  seccion: "Del tablero",
  segundaLinea: "al detalle.",
  entrada:
    "Consulta cuántas órdenes siguen abiertas, cuáles son urgentes y cuántas se completaron este mes, según la hora de Lima. Filtra por estado, equipo o mecánico.",
  columnas: ["Orden", "Equipo", "Estado", "Prioridad", "Mecánico"],
  opciones: ["Todos los estados", "Todos los equipos", "Todos los mecánicos"],
  limpiar: "Limpiar filtros",
  sinAsignar: "Sin asignar",
  ninguna: "No hay órdenes con esos filtros.",
  cerrar: "Cerrar",
  nota: "Selecciona una orden para ver sus tareas, horas, repuestos, documentos e historial. Los datos no se guardan.",
  contadores: ["Sin cerrar", "Urgentes sin cerrar", "Completadas en el mes"],
};
export type Orden = {
  id: string;
  titulo: string;
  equipo: string;
  estado: (typeof estados)[number];
  prioridad: string;
  tipo: string;
  mecanico?: string;
  origen: string;
  tareas: { texto: string; completa: boolean }[];
  noOpera?: boolean;
  horas?: string;
  servicio?: string;
  documentos?: string[];
  repuestos?: string[];
  fecha?: Date;
  cierre?: string;
  historial: string[];
};
export const ordenes: Orden[] = [
  {
    id: "OT-1048",
    titulo: "Fuga en línea hidráulica",
    equipo: "Excavadora EX-008",
    estado: "Abierta",
    prioridad: "Urgente",
    tipo: "Correctivo",
    origen: "Checklist de preuso · hallazgo crítico",
    tareas: [
      { texto: "Localizar el punto de fuga", completa: false },
      { texto: "Revisar conexiones y mangueras", completa: false },
    ],
    historial: ["Orden generada desde un hallazgo crítico."],
    noOpera: true,
  },
  {
    id: "OT-1047",
    titulo: "Revisión de frenos",
    equipo: "Volquete T-014",
    estado: "En progreso",
    prioridad: "Urgente",
    tipo: "Correctivo",
    mecanico: "María Salas",
    origen: "Aviso de operador",
    tareas: [
      { texto: "Inspeccionar el circuito", completa: true },
      { texto: "Verificar presión y respuesta", completa: false },
    ],
    historial: [
      "Trabajo iniciado por el taller.",
      "Orden asignada a María Salas.",
      "Orden abierta.",
    ],
    noOpera: true,
    horas: "María Salas · 1,5 h registradas",
    documentos: ["Foto de inspección de frenos"],
  },
  {
    id: "OT-1046",
    titulo: "Servicio programado MP2",
    equipo: "Volquete T-014",
    estado: "Abierta",
    prioridad: "Media",
    tipo: "Preventivo",
    mecanico: "José Ramos",
    origen: "Plan de mantenimiento preventivo",
    tareas: [
      { texto: "Inspeccionar niveles de fluidos", completa: false },
      { texto: "Cambiar filtro de aceite", completa: false },
    ],
    historial: ["Orden asignada a José Ramos.", "Orden generada al programar el servicio."],
  },
  {
    id: "OT-1045",
    titulo: "Ajuste de rodillos",
    equipo: "Faja · Horno 4",
    estado: "Abierta",
    prioridad: "Alta",
    tipo: "Correctivo",
    mecanico: "María Salas",
    origen: "Registro manual con unidad en texto libre",
    tareas: [
      { texto: "Verificar alineación de los rodillos", completa: false },
      { texto: "Ajustar la tensión de la faja", completa: false },
    ],
    historial: ["Orden asignada a María Salas.", "Orden abierta."],
  },
  {
    id: "OT-1042",
    titulo: "Cambio de manguera hidráulica",
    equipo: "Excavadora EX-008",
    estado: "Completada",
    prioridad: "Alta",
    tipo: "Correctivo",
    mecanico: "Rosa Vega",
    origen: "Registro manual",
    tareas: [
      { texto: "Cambiar la manguera", completa: true },
      { texto: "Probar el circuito bajo carga", completa: true },
    ],
    historial: [
      "Conformidad registrada por supervisión.",
      "Orden completada.",
      "Trabajo iniciado.",
      "Orden abierta.",
    ],
    horas: "Rosa Vega · 3 h · S/ 240",
    servicio: "Prueba de presión externa · S/ 350",
    repuestos: ["Manguera hidráulica · 1 unidad · S/ 260"],
    documentos: ["Informe de prueba hidráulica"],
    cierre: "No se detectaron fugas en la prueba final. La orden quedó aprobada por supervisión.",
    fecha: new Date(),
  },
  {
    id: "OT-1039",
    titulo: "Inspección de luces",
    equipo: "Volquete T-014",
    estado: "Cancelada",
    prioridad: "Baja",
    tipo: "Correctivo",
    origen: "Registro manual",
    tareas: [{ texto: "Revisar el circuito de luces", completa: false }],
    historial: ["Orden cancelada: el trabajo se atendió en otra OT.", "Orden abierta."],
  },
];
export default {
  hero: {
    etiqueta: "MINCORE ERP / MANTENIMIENTO DE ACTIVOS",
    titulo: "Órdenes de ",
    acento: "trabajo.",
    descripcion:
      "Registra lo que pasa en campo, asigna el trabajo y sigue las tareas, los repuestos y los costos hasta el cierre.",
  },
  ruta: "Soluciones / Órdenes de trabajo",
  explorar: "Explorar el panel",
  demo: "Solicitar demo",
  introduccion: {
    etiqueta: "Mincore ERP / Mantenimiento de activos",
    titulo: "De la falla al cierre, en un solo registro.",
    entrada:
      "Una orden de trabajo (OT) deja claro qué hay que hacer, quién lo atiende, cuánto cuesta y cómo queda el equipo. Mincore ERP reúne todo en la misma orden, desde el primer aviso hasta la revisión final, si tu empresa la requiere.",
  },
  navegacion: {
    nombre: "En esta solución",
    grupo: "Soluciones",
    pagina: "Mantenimiento preventivo",
    enlaces: [
      { texto: "Cómo funciona", url: "#como-funciona" },
      { texto: "Planes MP", url: "#niveles" },
      { texto: "Panel", url: "#tablero" },
      { texto: "Órdenes de trabajo", url: "#programacion" },
      { texto: "Repuestos", url: "#repuestos" },
      { texto: "Indicadores", url: "#indicadores" },
      { texto: "Preguntas", url: "#faq" },
    ],
  },
  franja: {
    titulo: "Del hallazgo al cierre",
    pares: [
      ["01 / Registra", "Crea la OT incluso sin señal"],
      ["02 / Ejecuta", "Asigna y sigue las tareas"],
      ["03 / Cierra", "Conserva costos y evidencias"],
    ],
  },
  control: {
    accion: "Explora el panel de órdenes",
    sigla: "OT",
    etiqueta: "Centro de control del mantenimiento",
    titulo: "Del hallazgo en campo al cierre en taller.",
    numero: "4",
    pie: "estados de una orden",
  },
  intro: "Gestión de órdenes de trabajo",
  beneficios: {
    etiqueta: "01 / Del aviso a la acción",
    titulo: "Lo pendiente queda a la vista.",
    puntos: [
      [
        "Un registro por trabajo",
        "Reemplaza el papel, los mensajes y los avisos de memoria por una orden con historial.",
      ],
      [
        "Urgencias y responsables claros",
        "Ve qué sigue abierto, identifica lo urgente y revisa la carga del taller antes de asignar.",
      ],
      [
        "Un cierre que puedes comprobar",
        "Quedan las tareas, los costos y las evidencias. Si activas la conformidad, otra persona revisa el trabajo antes de liberar la unidad.",
      ],
    ],
    foto: "01 / Operación de campo",
    pie: "El trabajo empieza en el equipo.",
    alt: "Mecánico con una tableta frente al compartimento hidráulico de una excavadora",
  },
  datos: {
    etiqueta: "02 / Datos de la orden",
    titulo: "Qué pasó.",
    segundaLinea: "Qué hay que hacer.",
    entrada:
      "Elige una unidad registrada, identifícala con texto libre o usa ambos. Solo necesitas uno de los dos para identificar el equipo o lugar del trabajo.",
    ejemplo:
      "Por ejemplo: «Faja transportadora, horno 4» o «Campamento», incluso sin un maestro de unidades.",
    campos: [
      ["Identificación", "Unidad, título y descripción del trabajo."],
      ["Clasificación", "Correctivo o preventivo. Prioridad baja, media, alta o urgente."],
      ["Programación", "Mecánico asignado, fecha programada, hora de inicio y fecha de cierre."],
      ["Ejecución", "Hasta 50 tareas, horas de taller, servicios externos y repuestos."],
      [
        "Evidencia y cierre",
        "Fotos o informes, observaciones, marca «Unidad no opera» y vínculos con el checklist de origen o una evaluación de riesgos (IPERC), cuando existan.",
      ],
    ],
  },
  origen: {
    etiqueta: "03 / Origen de la OT",
    titulo: "Tres formas de",
    segundaLinea: "abrir una orden.",
    entrada:
      "Sea un aviso del equipo, un hallazgo en una inspección o un servicio programado, el trabajo se sigue desde la misma lista de órdenes.",
    formas: [
      {
        etiqueta: "01 / MANUAL",
        titulo: "Desde campo o taller",
        entrada:
          "Registra el trabajo y sus tareas desde el lugar donde ocurre. Puedes crearlo sin señal y dejarlo sin asignar.",
      },
      {
        etiqueta: "02 / CHECKLIST",
        titulo: "Desde una falla crítica",
        entrada:
          "El checklist genera una OT con la unidad y el origen. Si el punto no es crítico, deja una observación y no abre una orden.",
      },
      {
        etiqueta: "03 / PLANES MP",
        titulo: "Desde un servicio preventivo",
        entrada:
          "Al programar un servicio desde Mantenimiento preventivo, se crea una OT con las tareas del nivel que corresponda: MP1, MP2 o MP3.",
      },
    ],
    aviso:
      "Un hallazgo repetido no duplica la OT. Si la misma falla ya tiene una orden abierta para la unidad, el sistema anota el nuevo hallazgo ahí. Si la unidad ya no puede salir, marca «No opera» y la prioridad solo puede subir. La creación automática se puede desactivar desde Mantenimiento.",
  },
  ciclo: {
    etiqueta: "04 / Ciclo de vida",
    titulo: "Cada estado",
    segundaLinea: "tiene su momento.",
    entrada:
      "No se puede retroceder ni pasar de «Abierta» a «Completada» sin iniciar el trabajo. Si dos personas intentan cambiar el estado a la vez, solo se guarda un cambio y la otra recibe un aviso.",
    flujo: "Flujo de una orden",
    rango: "01 — 04",
    pasos: [
      ["Abierta", "La orden está registrada. Puedes asignarla y agregar tareas."],
      ["En progreso", "El trabajo empezó y la hora de inicio queda registrada."],
      ["Completada", "Se registran la fecha y las observaciones de cierre."],
      [
        "Cancelada",
        "Se puede cancelar desde «Abierta» o «En progreso». No se descuentan repuestos.",
      ],
    ],
  },
  asignacion: {
    etiqueta: "06 / Crear y asignar",
    titulo: "Reparte el trabajo",
    segundaLinea: "viendo la carga.",
    pasos: [
      [
        "Crea la orden",
        "Identifica el equipo o lugar, elige el tipo y la prioridad, y carga las tareas iniciales. La OT puede quedar sin asignar.",
      ],
      [
        "Asigna a un mecánico activo",
        "La lista muestra cuántas órdenes abiertas tiene cada persona con el perfil Mecánico, para repartir la carga.",
      ],
      [
        "Registra la ejecución y el cierre",
        "Marca tareas hechas o pendientes. Con señal puedes agregar o quitar tareas, hasta 50 en total. Al cerrar, revisa los costos y deja las observaciones finales.",
      ],
    ],
    carga: "Asignar mecánico",
    orden: "OT #1048 · EX-008 · Fuga en línea hidráulica",
    buscar: "Buscar mecánico...",
    columnas: ["Mecánico", "Trabajando en", "Carga"],
    libre: "Sin órdenes abiertas",
    cancelar: "Cancelar",
    asignar: "Asignar a",
    ejemplo: "Datos de ejemplo",
    personas: [
      ["MS", "María Salas"],
      ["JR", "José Ramos"],
      ["RV", "Rosa Vega"],
    ],
    nota: "Carga de taller en este ejemplo. Solo aparecen personas activas con el perfil Mecánico.",
    singular: "abierta",
    plural: "abiertas",
  },
  repuestos: {
    etiqueta: "07 / Repuestos y Almacén",
    titulo: "Lo que usaste",
    segundaLinea: "queda registrado.",
    entrada:
      "Con Almacén, eliges repuestos del catálogo y ves su stock y precio. Sin Almacén, puedes registrar los repuestos como texto libre.",
    detalle:
      "Cada línea conserva el precio del día del cierre. Si cancelas la orden, las líneas se anulan y el stock no cambia.",
    titulo2: "Repuestos de las órdenes",
    columnas: ["Orden", "Repuesto", "Cantidad", "Estado"],
    lineas: [
      ["#1042", "Manguera hidráulica", "1", "Descontado", ""],
      ["#1046", "Filtro de aceite", "2", "Pendiente", ""],
      ["#1045", "Rodillo de faja", "4", "Sin stock", "si"],
    ],
    completar: "Al completar la orden",
    almacen: "Con Almacén",
    casos: [
      ["Stock suficiente", "Se descuenta del inventario la cantidad usada en la OT."],
      ["Stock insuficiente", "La línea se marca «Sin stock». La orden puede completarse igual."],
    ],
  },
  costos: {
    etiqueta: "08 / Costos e indicadores",
    titulo: "Cuánto tomó.",
    segundaLinea: "Cuánto costó.",
    entrada:
      "Registra horas de taller con mecánico, fecha y duración, y servicios externos con proveedor y monto. La mano de obra se calcula con la tarifa por hora de tu empresa.",
    detalle:
      "¿Llegó tarde la factura? Puedes registrar horas y servicios externos después del cierre. Las órdenes cerradas alimentan los indicadores de costo y tiempo.",
    resumen: "Resumen de costos",
    ejemplo: "Ejemplo / OT-1042",
    total: "COSTO TOTAL",
    importe: "S/ 850",
    partidas: [
      ["Mano de obra 3 h × S/ 80", "S/ 240"],
      ["Servicio externo", "S/ 350"],
      ["Repuestos", "S/ 260"],
    ],
  },
  permisos: {
    etiqueta: "09 / Conformidad y permisos",
    titulo: "Terminar y aprobar",
    segundaLinea: "no son lo mismo.",
    entrada:
      "La conformidad está apagada por defecto. Cuando se activa, la unidad no queda libre hasta que una persona autorizada aprueba el trabajo terminado. Nunca puede ser el mecánico de esa orden.",
    flujo: [
      "Trabajo completado → Revisión → Unidad liberada",
      "Si la persona autorizada no da su conformidad, la unidad sigue sin liberarse.",
    ],
    roles: "Quién puede hacer qué",
    lista: [
      ["Administrador", "Crea, edita, cambia el estado y asigna. Es el único que puede eliminar."],
      ["Operador", "Crea, edita, cambia el estado y asigna."],
      ["Mecánico", "Ejecuta las tareas asignadas y anota horas y repuestos."],
      ["Lectura", "Solo consulta, no modifica."],
      [
        "Conformidad",
        "Permiso adicional para revisar y aprobar una OT completada por otro mecánico.",
      ],
    ],
    nota: "Según sus permisos, una persona puede ver solo las órdenes que creó, las que tiene asignadas o las de sus unidades.",
  },
  campo: {
    etiqueta: "10 / Trabajo en campo",
    titulo: "Crea órdenes",
    segundaLinea: "sin conexión.",
    entrada: "Puedes crear una OT con sus tareas iniciales aunque no tengas señal.",
    conexion: [
      "Lo demás requiere conexión.",
      "Editar una orden, cambiar su estado, asignar o reasignar, agregar o quitar tareas, registrar horas o repuestos y dar conformidad.",
    ],
    modulos: "Cómo se conecta con otros módulos",
    lista: [
      [
        "Preventivo y Checklists",
        "Un servicio programado o una falla crítica pueden generar la OT.",
      ],
      [
        "Flota y Mantenimiento",
        "Aportan las unidades registradas. Si no están habilitados, usa texto libre.",
      ],
      ["Almacén", "Aporta el catálogo, los precios y el descuento de stock."],
      [
        "IPERC y Documentos",
        "Vincula una evaluación de riesgos y adjunta archivos como evidencia.",
      ],
      ["Indicadores", "Toma los costos y tiempos de las órdenes cerradas."],
    ],
  },
  faq: {
    etiqueta: "PREGUNTAS FRECUENTES",
    titulo: "Antes de abrir",
    segundaLinea: "tu próxima OT.",
    preguntas: [
      {
        pregunta: "¿Cuántas tareas y líneas puedo registrar?",
        respuesta:
          "Hasta 50 tareas por orden y hasta 100 líneas de costo o de repuestos, según el registro. Las horas de trabajo registradas deben ser pasadas, nunca futuras.",
      },
      {
        pregunta: "¿Qué pasa si alcanzo el límite de mi plan?",
        respuesta:
          "El límite depende del plan de la empresa. Al alcanzarlo, ya no se pueden crear órdenes manuales. Las órdenes automáticas por fallas críticas siguen creándose.",
      },
      {
        pregunta: "¿Tiene que aprobarse siempre el cierre?",
        respuesta:
          "No. La conformidad es opcional y está desactivada por defecto. Si la habilitas, la unidad no se libera hasta que alguien autorizado y distinto del mecánico apruebe el trabajo.",
      },
      {
        pregunta: "¿El historial guarda versiones de la descripción?",
        respuesta:
          "El detalle muestra el historial de cambios de la orden. El historial de versiones de la descripción todavía no está disponible.",
      },
      {
        pregunta: "¿Puedo cambiar el estado o reasignar sin señal?",
        respuesta:
          "No. Sin conexión puedes crear la orden e incluir sus tareas iniciales. Cambiar el estado, asignar, reasignar o editar una orden existente requiere señal.",
      },
    ],
  },
  cierre: {
    etiqueta: "MINCORE ERP / ÓRDENES DE TRABAJO",
    titulo: "Que ningún trabajo quede sin seguimiento.",
    entrada:
      "Conoce cómo se registra, se asigna y se cierra una orden de trabajo con el equipo de Mincore ERP.",
    acciones: [{ texto: "Solicitar una demostración", url: rutas.Contactanos }],
  },
};
export const detalle = {
  marca: "Mincore ERP · Mantenimiento",
  titulo: "Órdenes de trabajo",
  datos: "Datos de ejemplo",
  grafico: "Órdenes por estado",
  criterio: "Según equipo y mecánico",
  singular: "orden encontrada",
  plural: "órdenes encontradas",
  ejemplo: "EJEMPLO",
  noOpera: "No opera",
  origen: "Origen",
  cierre: "Cierre",
  tareas: "Tareas",
  hecha: "Hecha",
  pendiente: "Pendiente",
  horas: "Horas y servicios externos",
  sinHoras: "Sin registros.",
  repuestos: "Repuestos",
  sinRepuestos: "Sin repuestos registrados.",
  documentos: "Documentos",
  sinDocumentos: "Sin documentos adjuntos.",
  historial: "Historial",
  de: "de",
  urgente: "Urgente",
};
