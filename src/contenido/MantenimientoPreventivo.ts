// src/contenido/MantenimientoPreventivo.ts
import rutas from "./rutas";

export const simulador = {
  atraso: "h de atraso",
  ahora: "Toca el servicio en esta lectura",
  titulo: "Volquete T-014 · MP2",
  etiqueta: "SIMULADOR",
  regla: "Último servicio + intervalo",
  intervalo: "4,200 + 250 h",
  proximo: "Próximo MP",
  meta: "4,450 h",
  lectura: "Lectura actual",
  unidad: "h",
  rango: [4200, 4540],
  faltan: "h para el servicio",
  superado: "Vencido",
  cerca: "Próximo",
  aldia: "Al día",
  nota: "Datos ilustrativos. La fecha estimada usa 10 horas diarias o 150 km diarios según la medida del equipo; no es una proyección de uso real de la empresa.",
};
export const demo = {
  ejemplos: { nombre: "Tu nombre", correo: "nombre@empresa.com", empresa: "Nombre de tu empresa" },
  nombre: "Nombre y apellido",
  correo: "Correo corporativo",
  empresa: "Empresa",
  motivo: "Tipo de flota",
  elegir: "Selecciona una opción",
  opciones: ["Volquetes y tráileres", "Excavadoras y maquinaria", "Flota mixta", "Otro"],
  enviar: "Solicitar una demostración",
  nota: "Formulario de maqueta: no envía información hasta conectarlo con tu CRM o correo comercial.",
  feedback:
    "Datos de prueba validados. Conecta este formulario con tu CRM para recibir solicitudes.",
};
export default {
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
    titulo: "Mantenimiento por lectura",
    pares: [
      ["Horómetro", "Servicio según horas de uso"],
      ["Odómetro", "Servicio según kilómetros"],
      ["MP1 · MP2 · MP3", "Ciclos y tareas acumulativas"],
    ],
  },
  control: {
    accion: "Conoce el proceso",
    sigla: "MP",
    etiqueta: "Centro de control del mantenimiento",
    titulo: "De la lectura del equipo al siguiente servicio.",
    numero: "200",
    pie: "planes por empresa",
  },
  beneficios: [
    {
      etiqueta: "01 / ANTICIPACIÓN",
      titulo: "El sistema calcula cuándo toca",
      entrada:
        "Lee el último servicio, la lectura actual y el intervalo del plan para identificar el siguiente MP y cuánto falta.",
    },
    {
      etiqueta: "02 / PREPARACIÓN",
      titulo: "El taller sabe qué debe hacer",
      entrada:
        "Cada nivel reúne sus tareas y, cuando existe Almacén, los repuestos y el kit configurado para ese servicio.",
    },
    {
      etiqueta: "03 / TRAZABILIDAD",
      titulo: "El servicio deja historial",
      entrada:
        "Al registrar el trabajo y la nueva lectura, el ciclo avanza y el equipo vuelve a evaluarse para su próximo mantenimiento.",
    },
  ],
  campo: "Servicio preventivo en campo · Equipo en cantera",
  altCampo: "Técnico revisando con una tableta el motor de una excavadora en cantera",
  altPlan: "Técnico revisando el motor de un camión pesado en un entorno minero",
  foto: "/maqueta/37cf707951-incrustada.webp",
  piePlan: ["Mantenimiento en campo y taller", "Un plan para cada tipo de equipo."],
  limite:
    "Puedes crear hasta 200 planes por empresa: por ejemplo, uno para volquetes, otro para excavadoras y otro para tráileres.",
  niveles: ["NIVEL 01", "NIVEL 02", "NIVEL 03"],
  secuencia: "EJEMPLO DE SECUENCIA CONFIGURABLE MP1 → MP2 → MP1 → MP3",
  calculo: {
    etiqueta: "03 · Cálculo por lectura",
    titulo: "Sabe cuánto falta.",
    segundaLinea: "Y qué nivel sigue.",
    entrada:
      "Para cada equipo, el sistema toma el último servicio registrado, su lectura y la posición en el ciclo. Después compara la próxima lectura programada con el medidor actual.",
    estados: [
      ["Vencido", "La lectura actual ya pasó la lectura en la que correspondía el servicio."],
      ["Próximo", "Falta menos que el margen de aviso configurado en el plan."],
      ["Al día", "Falta más que el margen de aviso definido."],
      [
        "Sin datos",
        "No hay un servicio previo registrado o la unidad y el plan usan medidas distintas.",
      ],
    ],
    nota: "Importante: el medidor no retrocede. Si todavía no hay historial, primero debes cargar el último servicio y su lectura para que el preventivo pueda calcular el siguiente.",
  },
  panel: {
    etiqueta: "04 · Centro de control",
    titulo: "La flota,",
    segundaLinea: "en una sola vista.",
    entrada:
      "Detecta qué unidad requiere atención y pasa del resumen a su lectura, calendario o historial. El filtro por tipo de equipo actualiza los contadores del panel.",
  },
  pasos: [
    [
      "Elige fecha y disponibilidad",
      "Programa desde un día libre, desde «Por programar» o mediante «Programar MP».",
    ],
    [
      "Define los datos de ejecución",
      "La orden lleva fecha, hora, lugar, duración y un mecánico asignado. Solo puede asignarse una persona activa con perfil Mecánico.",
    ],
    [
      "Registra el servicio terminado",
      "Al cerrar la orden, pasa a «Servicios por registrar». Con la lectura del trabajo realizado, el equipo vuelve a evaluarse y avanza al siguiente nivel del ciclo.",
    ],
  ],
  condicion:
    "Condición de uso: la programación requiere el módulo de Órdenes de Trabajo. Sin él, el calendario sigue visible y el servicio se registra cuando se realiza, pero no puede programarse desde el preventivo. Un equipo no puede tener dos servicios programados abiertos al mismo tiempo.",
  orden: {
    titulo: ["ORDEN DE TRABAJO PREVENTIVA", "MP2 · T-014"],
    tipo: "PREVENTIVO",
    datos: [
      ["Fecha", "Por programar"],
      ["Responsable", "Mecánico asignado"],
      ["Lugar", "Taller / zona"],
      ["Duración", "Según planificación"],
    ],
    tareas: [
      "Tareas configuradas para MP1",
      "Tareas adicionales de MP2",
      "Repuestos sugeridos del ciclo, si hay Almacén",
    ],
    nota: "Vista ilustrativa de una orden. Los datos de fecha, mecánico, lugar y duración se completan al programar.",
    validaciones:
      "Validaciones al registrar: no se repite el mismo MP con la misma lectura; el nivel debe pertenecer al ciclo del plan; si el envío se repite por una mala conexión, el servicio no se duplica.",
  },
  kit: {
    detalle:
      "Antes del próximo servicio, el sistema puede indicar qué repuestos faltan. Si un repuesto dejó de estar en el catálogo, también cuenta como faltante. La alerta se puede activar o desactivar desde la regla correspondiente.",
    aviso:
      "Sin Almacén, los kits que hayas configurado se conservan, pero no se genera la alerta de disponibilidad. La alerta no reemplaza la revisión del responsable de mantenimiento.",
    titulo: "Kit sugerido · MP2",
    stock: "STOCK REFERENCIAL",
    partes: [
      { nombre: "Filtro de aceite", estado: "Disponible", porcentaje: 82 },
      { nombre: "Filtro de combustible", estado: "Disponible", porcentaje: 48 },
      { nombre: "Elemento separador", estado: "Por revisar", porcentaje: 12 },
      { nombre: "Grasa multipropósito", estado: "Disponible", porcentaje: 65 },
    ],
    pie: "La tabla es una representación visual, no un inventario real. El kit, códigos, cantidades, stock y precios dependen de la configuración y del catálogo de la empresa.",
  },
  indicadores: {
    etiqueta: "07 · Resultado y gestión",
    titulo: "Mide el mantenimiento.",
    segundaLinea: "Decide con contexto.",
    vistas: ["01 Cumplimiento preventivo", "02 Costos y presupuesto"],
    rendimiento: { etiqueta: "Rendimiento de flota", titulo: "Compara cada semana con la meta." },
    ajustar: "Ajustar meta de ejemplo",
    nota: "Disponibilidad, MTTR (tiempo medio de reparación), MTBF (tiempo medio entre fallas) y correctivo frente a preventivo: cada indicador se presenta solo si la empresa tiene habilitado el módulo del que procede la información.",
    descripcion:
      "Compara siete semanas de cumplimiento del preventivo contra tu meta. Disponibilidad, MTTR y MTBF requieren sus módulos y datos. El historial diario guarda una lectura por unidad y día, sin rellenar días anteriores.",
  },
  reglas: {
    etiqueta: "08 · Ajusta el control a tu operación",
    titulo: "Reglas claras.",
    segundaLinea: "Metas editables.",
    entrada:
      "La empresa puede adaptar las reglas del flujo preventivo, establecer metas y organizar sus áreas de trabajo, por ejemplo Cantera, Planta o Taller.",
    opciones: [
      "Crear OT desde un hallazgo",
      "Bloquear sin IPERC",
      "Alerta de repuestos",
      "Exigir conformidad",
    ],
    pie: "Representación visual de las cuatro reglas. «Exigir conformidad» está apagada por defecto; los interruptores no cambian la configuración real del ERP.",
    metas: "Metas predeterminadas",
    objetivos: [
      ["DISPONIBILIDAD", "90%"],
      ["PREVENTIVO", "90%"],
      ["MTTR", "24 h"],
      ["MTBF", "300 h"],
    ],
    ajuste: "Meta ajustable",
  },
  reflexion: {
    etiqueta: "09 · Una mejora continua con criterio",
    titulo: "No basta con saber",
    segundaLinea: "cuándo toca.",
    entrada:
      "La lectura del horómetro o del odómetro también permite revisar si el plan definido sigue representando el ritmo real de cada equipo.",
    detalle:
      "Después de cada servicio, queda el registro de lo que se hizo y de la lectura alcanzada. Con esa historia, el responsable puede contrastar lo planificado con lo ejecutado y decidir si debe ajustar intervalos, tareas o repuestos del plan.",
    decision: "El sistema ordena la información. El equipo de mantenimiento interpreta y decide.",
    nota: "Por ahora, el preventivo se calcula por equipo registrado en el maestro, no por componente individual como una faja transportadora o una chancadora.",
  },

  hero: {
    etiqueta: "MANTENIMIENTO PREVENTIVO · MINERÍA NO METÁLICA",
    titulo: "Sabe qué toca. ",
    acento: "Antes de la falla.",
    descripcion:
      "Mincore ERP calcula cuándo le toca el siguiente servicio a cada equipo, qué nivel de MP corresponde y qué tareas y repuestos deben estar listos para el taller.",
  },
  ruta: "Soluciones / Mantenimiento preventivo",
  explorar: "Conocer cómo funciona",
  demo: "Solicitar demo",
  introduccion: {
    etiqueta: "Mantenimiento preventivo · planificación por equipo",
    titulo: "Anticipa el servicio. No esperes la avería.",
    entrada:
      "Cada volquete, excavadora, tráiler o camioneta trabaja a un ritmo distinto. Mincore ERP te muestra qué servicio le toca a cada unidad, cuándo debe realizarse y qué incluye.",
    notas: [
      "El preventivo se calcula por horómetro u odómetro, respeta el ciclo MP1, MP2 y MP3, y conserva el historial de lecturas y servicios. Así el taller planifica con información del equipo, no con fechas genéricas.",
    ],
  },
  bloques: [
    {
      id: "planes",
      enlace: "Planes MP",
      etiqueta: "01 · Configura el plan",
      titulo: "El mismo criterio.",
      segundaLinea: "Distintos equipos.",
      entrada:
        "Define un plan por tipo de equipo y adapta la frecuencia a la forma en que trabaja cada unidad.",
      tarjetas: [
        {
          titulo: "Medida e intervalo",
          descripcion:
            "Horómetro en horas u odómetro en kilómetros. Define cada cuánto corresponde el servicio.",
        },
        {
          titulo: "Aviso anticipado",
          descripcion: "Establece con cuánta anticipación el estado pasa a «Próximo».",
        },
        {
          titulo: "Ciclo y tareas",
          descripcion: "Configura la secuencia de MP y las tareas que corresponden a cada nivel.",
        },
        {
          titulo: "Repuestos sugeridos",
          descripcion:
            "Asocia repuestos y, si la empresa utiliza Almacén, un kit con código y cantidades.",
        },
      ],
    },
    {
      id: "niveles",
      enlace: "MP1, MP2 y MP3",
      etiqueta: "02 · Estructura del mantenimiento",
      titulo: "MP1, MP2 y MP3.",
      segundaLinea: "Un ciclo acumulativo.",
      entrada:
        "Los niveles no son listas aisladas. Cada servicio incorpora las tareas y los repuestos de los niveles anteriores. La empresa define qué incluye cada uno y en qué orden se repiten.",
      tarjetas: [
        {
          titulo: "Servicio base",
          etiqueta: "MP1",
          descripcion:
            "Incluye las tareas y los repuestos que la empresa asigna al primer nivel del plan.",
        },
        {
          titulo: "MP1 + MP2",
          etiqueta: "MP2",
          descripcion:
            "Incluye todo lo configurado en MP1 más las tareas y repuestos específicos de MP2.",
        },
        {
          titulo: "MP1 + MP2 + MP3",
          etiqueta: "MP3",
          descripcion:
            "Reúne los contenidos de MP1 y MP2 más las tareas y repuestos propios del nivel MP3.",
        },
      ],
    },
    {
      id: "programacion",
      enlace: "Órdenes de trabajo",
      etiqueta: "05 · De la planificación a la ejecución",
      titulo: "Programas el servicio.",
      segundaLinea: "Se crea la orden.",
      entrada:
        "Al programar un MP, Mincore crea una orden de trabajo preventiva con el nombre del nivel y la placa de la unidad. La orden incluye las tareas acumuladas hasta ese nivel.",
    },
    {
      id: "repuestos",
      enlace: "Repuestos",
      etiqueta: "06 · Preparación del servicio",
      titulo: "Que no falte",
      segundaLinea: "el repuesto clave.",
      entrada:
        "Si la empresa utiliza el módulo de Almacén, el servicio incorpora el kit de repuestos de los niveles MP1 hasta el MP que corresponda, con existencias y precios actuales.",
    },
  ] as const,
  faq: {
    etiqueta: "PREGUNTAS FRECUENTES",
    titulo: "Antes de programar",
    segundaLinea: "el próximo MP.",
    entrada:
      "El preventivo se aplica a cada unidad registrada en el maestro de equipos. No es todavía un plan de mantenimiento por componente.",
    preguntas: [
      {
        pregunta: "¿Qué ocurre si todavía no registré el último servicio?",
        respuesta:
          "La unidad queda en estado «Sin datos». Para iniciar el cálculo, debes registrar el último servicio realizado y su lectura. También aparecerá «Sin datos» si el plan y el equipo usan medidas distintas, por ejemplo horas frente a kilómetros.",
      },
      {
        pregunta: "¿La fecha estimada es una fecha confirmada?",
        respuesta:
          "No. Si no existe una proyección de uso real, se estima con una referencia de 10 horas diarias o 150 km diarios. La estimación mejora cuando se registran lecturas reales; no debe presentarse como una fecha comprometida.",
      },
      {
        pregunta: "¿Puedo programar una OT sin el módulo de Órdenes de Trabajo?",
        respuesta:
          "No. Sin ese módulo puedes consultar el calendario y registrar el servicio cuando se haya realizado, pero no programar desde el preventivo ni crear la orden de trabajo preventiva.",
      },
      {
        pregunta: "¿MP2 y MP3 incluyen los niveles anteriores?",
        respuesta:
          "Sí. MP2 incluye las tareas y repuestos de MP1. MP3 incluye lo correspondiente a MP1 y MP2, además de sus propios elementos. La secuencia de niveles se configura por plan.",
      },
      {
        pregunta: "¿El sistema alerta si falta un repuesto?",
        respuesta:
          "La alerta requiere el módulo de Almacén. Cuando está disponible, el sistema revisa el kit de los niveles que componen el servicio e indica faltantes, incluso si un repuesto ya no existe en el catálogo. La regla de alerta puede desactivarse.",
      },
      {
        pregunta: "¿Qué indicadores aparecen en el módulo?",
        respuesta:
          "El cumplimiento del preventivo se muestra con su tendencia semanal. Disponibilidad, MTTR, MTBF y el comparativo correctivo-preventivo aparecen según los módulos y datos disponibles en la empresa. Los costos y el historial diario también dependen de sus fuentes respectivas.",
      },
    ],
  },
  cierre: {
    etiqueta: "EMPIEZA POR TU FLOTA",
    titulo: "Que cada equipo llegue a su servicio a tiempo.",
    entrada:
      "Carga tus unidades, define un plan por tipo de equipo y registra el último servicio de cada una. Desde ahí, Mincore ERP puede calcular qué viene y ayudarte a organizar el mantenimiento.",
    acciones: [{ texto: "Solicitar una demostración", url: rutas.Contactanos }],
  },
};

export const planes = {
  Volquetes: { interval: 250, warning: 75, unit: "h", daily: 10 },
  Excavadoras: { interval: 500, warning: 100, unit: "h", daily: 10 },
  Tráileres: { interval: 10000, warning: 1500, unit: "km", daily: 150 },
};
export const flota: {
  id: string;
  kind: keyof typeof planes;
  last: number | null;
  current: number;
  level: string;
  booked?: number;
}[] = [
  { id: "EX-008", kind: "Excavadoras", last: 6100, current: 6632, level: "MP3" },
  { id: "T-014", kind: "Volquetes", last: 4200, current: 4390, level: "MP2" },
  { id: "TR-006", kind: "Tráileres", last: 80000, current: 89080, level: "MP1", booked: 4 },
  { id: "EX-012", kind: "Excavadoras", last: 7300, current: 7705, level: "MP2", booked: 7 },
  { id: "T-019", kind: "Volquetes", last: 4800, current: 4920, level: "MP1" },
  { id: "T-021", kind: "Volquetes", last: 3100, current: 3205, level: "MP3" },
  { id: "T-024", kind: "Volquetes", last: 5400, current: 5480, level: "MP2" },
  { id: "T-027", kind: "Volquetes", last: 3900, current: 3940, level: "MP1" },
  { id: "EX-015", kind: "Excavadoras", last: 5100, current: 5280, level: "MP1" },
  { id: "EX-017", kind: "Excavadoras", last: 9200, current: 9450, level: "MP3" },
  { id: "TR-009", kind: "Tráileres", last: 42000, current: 48600, level: "MP2" },
  { id: "TR-011", kind: "Tráileres", last: 93000, current: 98500, level: "MP1" },
  { id: "TR-013", kind: "Tráileres", last: 102000, current: 104500, level: "MP3" },
  { id: "T-033", kind: "Volquetes", last: null, current: 1270, level: "—" },
];
export const estaciones = [
  {
    nombre: "EX-008",
    estado: "Servicio vencido",
    detalle: "Excavadora · MP3",
    color: "#ff9288",
    nivel: 2,
    punto: 65,
    altura: 45,
  },
  {
    nombre: "T-014",
    estado: "Próximo servicio",
    detalle: "Volquete · MP2",
    color: "#ddf500",
    nivel: 6,
    punto: 93,
    altura: 67,
  },
  {
    nombre: "EX-015",
    estado: "Al día",
    detalle: "Excavadora · MP1",
    color: "#c3f08a",
    nivel: 2,
    punto: 8,
    altura: 56,
  },
];
export const panel = {
  simulacion: "Simulación",
  titulo: "Control de flota",
  demo: "Datos de demostración",
  vistas: ["Resumen", "Calendario", "Planes", "Historial"],
  todas: "Todas",
  tipo: "Tipo de equipo",
  unidades: "unidades",
  cumplimiento: "no vencidas*",
  estados: ["Al día", "Próximo", "Vencido", "Sin datos"],
  quitar: "Quitar filtro:",
  prioridad: "Prioridad de atención",
  columnas: ["Unidad", "Equipo", "Estado"],
  ver: "Ver",
  seleccion: "Selecciona una unidad para consultar su próximo servicio.",
  vacio: "No hay unidades con este estado en la flota seleccionada.",
  lectura: "Lectura de la unidad",
  ninguna: "No hay una unidad seleccionada.",
  sinCiclo: "Sin ciclo",
  actual: "Lectura actual",
  siguiente: "Siguiente servicio",
  registrar: "Registra el último servicio para calcular el siguiente.",
  atraso: "de atraso",
  restante: "restantes",
  nota: "* El cumplimiento excluye unidades sin datos y se redondea hacia abajo.",
  periodo: "Próximas cinco semanas",
  al: "al",
  estimacion:
    "Las fechas estimadas usan 10 h/día o 150 km/día. Un atraso en lectura no confirma una fecha anterior.",
  programado: "Programado",
  estimado: "Estimado",
  atencion: "Requiere atención",
  sinServicios: "No hay servicios en este período para la selección.",
  planes: "Planes por tipo de equipo",
  aviso: "Aviso:",
  ciclo: "MP1 → MP2 → MP1 → MP3",
  historial: "Último servicio y lectura actual por unidad",
  sinServicio: "Sin servicio registrado",
  ultimo: "en último servicio",
  hoy: "actual",
  sinFiltro: "No hay unidades con el filtro seleccionado.",
};
export const grafico = {
  semanas: "Cumplimiento · 7 semanas",
  semana: "Semana del",
  prefijo: "S",
  meta: "Meta",
  pie: "Serie ilustrativa. La última semana corresponde a toda la flota de ejemplo.",
  control: "Control de costos",
  titulo: "Consulta el consumo por partida.",
  descripcion:
    "Separa repuestos, mano de obra y servicios externos para ver qué proporción del presupuesto del mes se ha utilizado en cada partida.",
  accion: "Ver repuestos",
  consumo: "Consumo del presupuesto por partida",
  partidas: [
    ["Repuestos", 68],
    ["Mano de obra", 42],
    ["Servicios externos", 24],
  ],
  nota: "Datos ilustrativos, no representan costos reales.",
};
