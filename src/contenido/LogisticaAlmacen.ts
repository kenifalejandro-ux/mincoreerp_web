// src/contenido/LogisticaAlmacen.ts
export const panelAlmacen = {
  titulo: "Logística y Almacén",
  etiqueta: "VISIÓN DEL ECOSISTEMA",
  filas: [
    { nombre: "Catálogo y repuestos", estado: "IDENTIFICAR" },
    { nombre: "Existencias por ubicación", estado: "CONSULTAR" },
    { nombre: "Movimientos documentados", estado: "REGISTRAR" },
    { nombre: "Kardex de movimientos Hechos", estado: "TRAZAR" },
  ],
  pie: "RECURSOS Y MATERIALES · INTERFAZ ILUSTRATIVA",
  leyendas: ["GESTIÓN DE REPUESTOS Y MATERIALES", "IMAGEN ILUSTRATIVA"],
};
export const visionAlmacen = [
  {
    etiqueta: "DISPONIBILIDAD",
    titulo: "Ubica el repuesto antes de intervenir",
    descripcion: "Consulta cuánto tienes y en qué almacén o ubicación está.",
  },
  {
    etiqueta: "MOVIMIENTOS",
    titulo: "Identifica quién recibió el material",
    descripcion: "Revisa qué salió, con qué documento y para qué unidad, área u orden.",
  },
  {
    etiqueta: "COSTO Y TRAZABILIDAD",
    titulo: "Rastrea el costo hasta la orden",
    descripcion:
      "Consulta el costo promedio aplicado a la salida y su cargo a la unidad y a la orden correspondiente.",
  },
  {
    etiqueta: "CONTINUIDAD · ETAPA 1",
    titulo: "Registra incluso sin señal",
    descripcion:
      "La información queda guardada en el dispositivo y se sincroniza al recuperar conexión.",
  },
];
export default {
  hero: {
    etiqueta: "MINCORE ERP / ECOSISTEMA LOGÍSTICA Y ALMACÉN / REPUESTOS Y MATERIALES",
    titulo: "Todo lo que mueve tu operación, ",
    acento: "bajo control.",
    descripcion:
      "El ecosistema responsable de los repuestos y materiales de la empresa. Conecta el catálogo, las existencias, los movimientos y el Kardex para responder qué tienes, dónde está, qué salió, quién lo recibió y cuánto costó.",
  },
  ruta: "Nuestros productos / Mincore ERP / Logística y Almacén",
  explorar: "Explorar el ecosistema",
  demo: "Solicitar una demo",
  portada: {
    imagen: "/maqueta/84f4b855c4-warehouse-field.webp",
    descripcion:
      "Trabajador de operación minera con casco y chaleco de seguridad revisando información en una tablet junto a un equipo pesado.",
  },
  notaPortada: "CATÁLOGO · EXISTENCIAS · MOVIMIENTOS · KARDEX · OFFLINE ETAPA 1",
  faq: {
    etiqueta: "11 / Preguntas frecuentes",
    titulo: "Inventario, movimientos y trazabilidad.",
    entrada:
      "Una lectura rápida de las reglas que distinguen el inventario, los documentos de movimiento y el historial.",
    preguntas: [
      {
        pregunta: "¿Cuál es la diferencia entre inventario y Kardex?",
        respuesta:
          "El inventario son los saldos de hoy. El Kardex es la historia cronológica que explica esos saldos y se alimenta de los documentos de movimiento Hechos.",
      },
      {
        pregunta: "¿Se puede editar el Kardex?",
        respuesta:
          "No. Es solo lectura. Nadie escribe en el Kardex a mano; los movimientos se generan desde los documentos.",
      },
      {
        pregunta: "¿Qué estados tiene un documento de movimiento?",
        respuesta:
          "La propuesta contempla tres estados: Borrador, Listo y Hecho. El estado Hecho afecta existencias y Kardex.",
      },
      {
        pregunta: "¿Qué datos exige una salida?",
        respuesta:
          "Una salida exige destino: unidad, orden de trabajo, área o persona. El control y las reglas del documento se detallan en la Etapa 1.",
      },
      {
        pregunta: "¿Todas las empresas deben usar ubicaciones, lotes y series?",
        respuesta:
          "No. La capacidad general se plantea para activarse o apagarse por empresa. Lotes, series, ubicaciones y varios almacenes son opcionales.",
      },
    ],
  },
  cierre: {
    etiqueta: "MINCORE ERP / ECOSISTEMA LOGÍSTICA Y ALMACÉN",
    titulo: "Conoce cómo ordenar el abastecimiento de tu operación.",
    entrada:
      "Revisa la Etapa 1 de Logística y Almacén y cómo conecta catálogo, existencias, movimientos y Kardex con los demás ecosistemas de Mincore ERP.",
    acciones: [
      {
        texto: "Solicitar una demo",
        url: "mailto:kenif.alejandro@mincoreerp.com.pe?subject=Demo%20Mincore%20ERP%20-%20Logistica%20y%20Almacen",
      },
    ],
  },
};

export const contenido = {
  navegacion: {
    migas: ["Nuestros productos", "Mincore ERP", "Logística y Almacén"],
    enlaces: [
      { texto: "Caso de uso", url: "#proposito" },
      { texto: "Tablero y móvil", url: "#control-en-campo" },
      { texto: "Trazabilidad", url: "#principios" },
      { texto: "Funciones", url: "#etapa-1" },
      { texto: "Próximas etapas", url: "#siguientes" },
      { texto: "Conexiones", url: "#conexiones" },
      { texto: "Perfiles", url: "#perfiles" },
      { texto: "Demo", url: "#contacto" },
    ],
    temaClaro: "Tema claro",
    temaOscuro: "Tema oscuro",
    cambiarClaro: "Cambiar a tema claro",
    cambiarOscuro: "Cambiar a tema oscuro",
  },
  caso: {
    etiqueta: "01 / Caso de uso",
    titulo: ["Del repuesto en el estante", "al costo en la OT."],
    entrada:
      "El almacén gestiona los repuestos y materiales de la empresa. En el flujo previsto, Mantenimiento pasa de consultar un resumen a solicitar directamente lo que necesita para una orden de trabajo (OT).",
    ejemplo: "Ejemplo ilustrativo / Mantenimiento preventivo",
    pregunta: "Un filtro para el próximo servicio",
    detalle:
      "Si un equipo necesita un filtro, ¿cómo sabe el taller si lo tiene y cómo queda registrado su consumo?",
    pasos: [
      {
        titulo: "Identifica el filtro compatible",
        descripcion: "Busca por código, número de parte o unidad y revisa en qué equipos aplica.",
        enlace: "Catálogo",
        tab: 1,
      },
      {
        titulo: "Comprueba si está disponible",
        descripcion: "Consulta el saldo actual y la ubicación antes de preparar el trabajo.",
        enlace: "Existencias",
        tab: 2,
      },
      {
        titulo: "Documenta la entrega",
        descripcion:
          "Registra la salida, su destino y quién la recibe. El costo promedio de salida se carga a la unidad y a la OT.",
        enlace: "Movimientos",
        tab: 3,
      },
      {
        titulo: "Explica el cambio de saldo",
        descripcion:
          "Cuando el movimiento queda en Hecho, actualiza las existencias y pasa al historial del repuesto, sin editar el Kardex a mano.",
        enlace: "Kardex",
        tab: 4,
      },
    ],
    nota: [
      "Dos vistas, una misma operación.",
      "Las existencias muestran cuánto tienes hoy. El Kardex explica cómo llegaste a ese saldo a partir de los documentos de entrada y salida.",
    ],
  },
  demo: {
    etiqueta: "Digitalización y control",
    titulo: ["Que la falta de señal", "no borre el registro."],
    entrada:
      "Cuando una entrega queda en papel o en un chat, el almacén tiene que reconstruir qué salió, quién lo recibió y a qué orden cargarlo. Aquí puedes ver ese recorrido desde el celular hasta el tablero.",
    puntos: [
      [
        "En campo: registra el movimiento incluso sin señal.",
        "La captura queda guardada en el dispositivo y se sincroniza al recuperar conexión. La conectividad offline forma parte de la Etapa 1.",
      ],
      [
        "En oficina: separa lo pendiente de lo confirmado.",
        "El tablero distingue los documentos sin cerrar. En el flujo propuesto, solo un movimiento en Hecho cambia el saldo y aparece en el Kardex.",
      ],
    ],
    nota: [
      "Etapa 1 · Conectividad offline incluida.",
      "La vista móvil específica para el almacenero, con lector QR, recepción, despacho y conteo, está prevista para una etapa siguiente.",
    ],
    marca: "MINCORE ERP / ALMACÉN",
    disclaimer: "SIMULACIÓN · DATOS ILUSTRATIVOS · ESTADOS PROPUESTOS",
    tablero: "Tablero de almacén",
    almacen: "ALMACÉN CENTRAL",
    repuesto: "REPUESTO · FIL-ACE-0012",
    nombre: "Filtro de aceite",
    stock: ["Existencia confirmada", "8", "unidades · Estante B-04"],
    pendientes: ["Documentos por cerrar", "0", "para esta entrega"],
    documento: ["DOCUMENTO · SAL-0042", "Aún no recibido"],
    kardex: ["KARDEX · OT-0184", "Sin salida confirmada"],
    movil: "VISTA MÓVIL",
    salida: "Salida de almacén",
    unidad: "FILTRO DE ACEITE · 1 UNIDAD",
    datos: [
      ["Orden", "OT-0184"],
      ["Destino", "Unidad EQ-07"],
      ["Recibe", "Técnico de turno"],
    ],
    controles: ["01 · Sin señal", "02 · Sincronizar", "03 · Validar salida"],
    inicio:
      "El registro queda guardado en el dispositivo aunque no haya señal. El saldo del ERP aún no cambia.",
  },
  principios: {
    etiqueta: "02 / Trazabilidad",
    titulo: ["Cada cambio de stock", "tiene respaldo."],
    entrada:
      "Revisa qué reglas están acordadas y cuáles se proponen para documentar cada movimiento sin perder el historial.",
    reglas: [
      {
        regla: [
          "Kardex = historial, no un registro propio.",
          "Solo lo alimentan los documentos. Nadie escribe en el Kardex a mano.",
        ],
        estado: "Acordado",
      },
      {
        regla: [
          "Inventario ≠ Kardex.",
          "El inventario son los saldos de hoy; el Kardex es la historia que los explica.",
        ],
        estado: "Acordado",
      },
      {
        regla: [
          "Un único documento de movimiento",
          "con tres estados:",
          "Borrador → Listo → Hecho",
          "(idea tomada de Odoo).",
        ],
        estado: "Propuesta",
      },
      {
        regla: ["Toda salida tiene destino:", "unidad, orden de trabajo, área o persona."],
        estado: "Propuesta",
      },
      {
        regla: [
          "Toda entrada y salida tiene documento de origen:",
          "compra, orden de trabajo, devolución, ajuste.",
        ],
        estado: "Propuesta",
      },
      {
        regla: [
          "Lo hecho no se borra.",
          "Un error se corrige con otro movimiento que queda a la vista.",
        ],
        estado: "Propuesta",
      },
      {
        regla: [
          "Capacidad general que se apaga por empresa:",
          "lotes, series, ubicaciones y varios almacenes son opcionales.",
        ],
        estado: "Acordado · multitenant",
      },
      {
        regla: [
          "Criterio visual de la maqueta:",
          "barra central, tema de transporte, tema claro y oscuro, etiqueta «Nuevo» en lo nuevo.",
        ],
        estado: "Acordado",
      },
    ],
  },
  etapa: {
    nombrePestanas: "Pestañas de la etapa 1",
    etiqueta: "03 / Funciones del ecosistema",
    titulo: ["El día a día", "del almacén."],
    insignias: ["Alcance acordado", "Etapa 1", "Offline incluido"],
    entrada:
      "Explora las pestañas del ERP: consulta los pendientes en Resumen, identifica repuestos en Catálogo, revisa Existencias, documenta Movimientos, consulta el Kardex y adapta las reglas desde Configuración.",
    tabs: [
      { id: "resumen", nombre: "Resumen" },
      { id: "catalogo", nombre: "Catálogo" },
      { id: "existencias", nombre: "Existencias" },
      { id: "movimientos", nombre: "Movimientos" },
      { id: "kardex", nombre: "Kardex" },
      { id: "configuracion", nombre: "Configuración" },
    ],
    estado: "Etapa 1 · Acordado",
  },
  resumen: {
    titulo: "Resumen del almacén",
    entrada:
      "Panel de seguimiento para conocer el estado general de los recursos, los movimientos y los pendientes.",
    grupos: [
      {
        titulo: "Inventario y disponibilidad",
        filas: [
          {
            numero: "01",
            titulo: "Valor del inventario",
            descripcion: "Valor total de las existencias registradas.",
          },
          {
            numero: "02",
            titulo: "Repuestos activos",
            descripcion: "Cantidad de repuestos activos en el catálogo.",
          },
          {
            numero: "03",
            titulo: "Alertas de stock",
            descripcion: "Bajo el mínimo, agotados y sobre el máximo.",
          },
        ],
      },
      {
        titulo: "Abastecimiento y movimiento",
        filas: [
          {
            numero: "04",
            titulo: "Próximos servicios sin stock",
            descripcion:
              "Repuestos faltantes para servicios; la información viene de los kits de Mantenimiento.",
          },
          {
            numero: "05",
            titulo: "Movimientos de hoy",
            descripcion: "Ingresos y salidas registrados durante el día.",
          },
          {
            numero: "06",
            titulo: "Pendientes",
            descripcion: "Documentos en Borrador o en Listo sin cerrar.",
          },
        ],
      },
      {
        titulo: "Calidad y consumo",
        filas: [
          {
            numero: "07",
            titulo: "Catálogo por completar",
            descripcion: "Repuestos con datos faltantes.",
          },
          {
            numero: "08",
            titulo: "Mayores consumos",
            descripcion: "Unidades que más repuestos retiraron en el mes.",
          },
        ],
      },
    ],
    nota: "La maqueta no muestra cifras de inventario: los valores se alimentarán con los datos de cada empresa.",
  },
  catalogo: {
    titulo: "Catálogo de repuestos",
    entrada:
      "Encuentra la pieza correcta aunque el taller y el fabricante usen códigos distintos. El alcance de referencia contempla codificar unos 3,000 repuestos.",
    grupos: [
      {
        titulo: "Lista y búsqueda",
        filas: [
          {
            numero: "01",
            titulo: "Buscador grande",
            descripcion: "Por código, descripción, número de parte o unidad.",
          },
          {
            numero: "02",
            titulo: "Filtros",
            descripcion:
              "Familia, estado (Activo, Por completar, Inactivo), con o sin stock, almacén.",
          },
          {
            numero: "03",
            titulo: "Columnas",
            descripcion: "Código, descripción, familia, unidad de medida, stock total y estado.",
          },
          {
            numero: "04",
            titulo: "Acciones",
            descripcion: "Nuevo repuesto, Importar y Exportar a Excel.",
          },
        ],
      },
      {
        titulo: "Ficha del repuesto",
        filas: [
          {
            numero: "01",
            titulo: "Identificación",
            descripcion:
              "Código interno único, descripción, familia y subfamilia, unidad de medida, foto y estado.",
          },
          {
            numero: "02",
            titulo: "Números de parte",
            descripcion:
              "El del fabricante y los alternativos, con marca. Cualquiera encuentra el repuesto.",
          },
          {
            numero: "03",
            titulo: "Equipos donde aplica",
            descripcion: "Unidades o modelos que lo usan. Alimenta los kits de Mantenimiento.",
          },
          {
            numero: "04",
            titulo: "Reposición y existencias",
            descripcion:
              "Stock mínimo, máximo y punto de pedido; cantidad por almacén y ubicación.",
          },
          {
            numero: "05",
            titulo: "Costo e historial",
            descripcion:
              "Costo promedio actual, último costo de compra y movimientos del repuesto (su Kardex).",
          },
          {
            numero: "06",
            titulo: "Estado «Por completar»",
            descripcion: "El repuesto entra con datos mínimos y se completa después.",
          },
        ],
      },
    ],
    codigo: "Codificación · Propuesta",
    regla:
      "Código = familia + subfamilia + correlativo (ej. FIL-ACE-0012). La empresa define sus familias. El sistema propone el siguiente correlativo y avisa si la descripción se parece a otro repuesto (posible duplicado). El código no se reutiliza ni se cambia una vez que tiene movimientos.",
    importar: "Importar desde Excel",
    pasos: [
      ["Subir archivo"],
      ["Asignar columnas"],
      ["Revisar", "Duplicados, códigos repetidos y datos faltantes."],
      ["Confirmar", "Nada se guarda antes de confirmar."],
    ],
    nota: "Lo importado con datos incompletos entra como «Por completar».",
  },
  existencias: {
    titulo: "Existencias",
    entrada:
      "Los saldos de hoy, no la historia. La historia de cada variación se consulta en el Kardex.",
    grupos: [
      {
        titulo: "Consulta de saldos",
        filas: [
          {
            numero: "01",
            titulo: "Una fila por repuesto y ubicación",
            descripcion: "Cantidad, mínimo, máximo, costo promedio y valor.",
          },
          {
            numero: "02",
            titulo: "Filtros",
            descripcion: "Almacén, zona, familia, solo bajo mínimo y solo agotados.",
          },
          {
            numero: "03",
            titulo: "Marcas visuales",
            descripcion: "Cuando el stock está bajo el mínimo, agotado o sobre el máximo.",
          },
        ],
      },
      {
        titulo: "Lectura del inventario",
        filas: [
          {
            numero: "04",
            titulo: "Totales",
            descripcion: "Valor del inventario por almacén y por familia.",
          },
          { numero: "05", titulo: "Vista por ubicación", descripcion: "Qué hay en cada estante." },
        ],
      },
    ],
  },
  movimientos: {
    titulo: "Movimientos",
    entrada:
      "La pestaña de trabajo diario. Un solo tipo de documento con distintos tipos de operación.",
    tipos: "Tipos de operación",
    columnas: ["Tipo", "Origen", "Destino"],
    operaciones: [
      ["Ingreso", "Compra, proveedor, devolución de unidad", "Almacén y ubicación"],
      ["Salida", "Almacén", "Unidad, orden de trabajo, área o persona"],
    ],
    nota: "Transferencias y devoluciones completas son etapa siguiente.",
    grupos: [
      {
        titulo: "Ficha del documento",
        filas: [
          {
            numero: "01",
            titulo: "Encabezado",
            descripcion:
              "Tipo, fecha, almacén, documento de origen (OT, compra, guía), responsable y observación.",
          },
          { numero: "02", titulo: "Líneas", descripcion: "Repuesto, cantidad, ubicación y costo." },
          {
            numero: "03",
            titulo: "Estados",
            descripcion:
              "Borrador (se arma) → Listo (revisado) → Hecho (afecta existencias y Kardex).",
          },
          {
            numero: "04",
            titulo: "Acciones",
            descripcion: "Validar y Cancelar. Un documento Hecho no se edita; se corrige con otro.",
          },
        ],
      },
      {
        titulo: "Reglas de movimiento",
        filas: [
          {
            numero: "01",
            titulo: "Control de cantidad",
            descripcion:
              "No se puede sacar más de lo que hay, salvo permiso especial para casos excepcionales, que queda registrado.",
          },
          { numero: "02", titulo: "Destino obligatorio", descripcion: "Una salida exige destino." },
          {
            numero: "03",
            titulo: "Origen obligatorio",
            descripcion: "Un ingreso exige documento de origen.",
          },
          {
            numero: "04",
            titulo: "Costo de salida",
            descripcion:
              "Es el costo promedio vigente. Ese costo se carga a la unidad y a la orden.",
          },
        ],
      },
    ],
  },
  kardex: {
    titulo: "Kardex",
    entrada:
      "El historial cronológico de todos los movimientos Hechos. Se consulta, filtra y exporta; no se edita.",
    grupos: [
      {
        titulo: "Registro histórico",
        filas: [
          {
            numero: "01",
            titulo: "Columnas",
            descripcion:
              "Fecha, documento, tipo, repuesto, entrada, salida, saldo, costo, destino y responsable.",
          },
          {
            numero: "02",
            titulo: "Filtros",
            descripcion: "Repuesto, almacén, tipo, rango de fechas, unidad o equipo, persona.",
          },
        ],
      },
      {
        titulo: "Consulta",
        filas: [
          {
            numero: "03",
            titulo: "Vista por repuesto",
            descripcion: "Su historia completa con saldo corrido.",
          },
          {
            numero: "04",
            titulo: "Exportar a Excel",
            descripcion: "Descarga del historial filtrado.",
          },
          {
            numero: "05",
            titulo: "Solo lectura",
            descripcion:
              "Nada se edita desde el Kardex. El origen de cada registro es el documento de movimiento.",
          },
        ],
      },
    ],
  },
  configuracion: {
    titulo: "Configuración",
    entrada:
      "Se accede desde el engranaje. Define la estructura y las reglas del almacén para cada empresa.",
    grupos: [
      {
        titulo: "Estructura",
        filas: [
          { numero: "01", titulo: "Almacenes y subalmacenes" },
          { numero: "02", titulo: "Ubicaciones y zonas", descripcion: "Opcional por empresa." },
          { numero: "03", titulo: "Familias y reglas de código" },
        ],
      },
      {
        titulo: "Catálogo y operaciones",
        filas: [
          {
            numero: "04",
            titulo: "Unidades de medida",
            descripcion: "Unidad, juego, litro, galón, metro, kilo…",
          },
          { numero: "05", titulo: "Tipos de operación", descripcion: "Y sus reglas." },
        ],
      },
      {
        titulo: "Control",
        filas: [
          { numero: "06", titulo: "Alertas", descripcion: "Qué avisa y a quién." },
          { numero: "07", titulo: "Permisos por perfil" },
        ],
      },
    ],
  },
  siguientes: {
    etiqueta: "04 / Próximas etapas",
    titulo: ["Del control de stock", "a la gestión del despacho."],
    entrada:
      "Estas capacidades quedan fuera de la Etapa 1. El plan contempla incorporar solicitudes, entregas y conteos, entre otras funciones. La ayuda con IA aún está por validar.",
    capacidades: [
      {
        estado: "PRÓXIMA ETAPA",
        titulo: "Requerimientos",
        descripcion:
          "Solicitudes de repuestos desde Mantenimiento, SSOMA y Operaciones, con aprobación y seguimiento. Reservan stock.",
      },
      {
        estado: "PRÓXIMA ETAPA",
        titulo: "Despacho y entrega",
        descripcion: "Preparación, entrega, firma de conformidad de quien recibe y guía de salida.",
      },
      {
        estado: "PRÓXIMA ETAPA",
        titulo: "Transferencias y devoluciones",
        descripcion: "Transferencias entre almacenes y devoluciones.",
      },
      {
        estado: "PRÓXIMA ETAPA",
        titulo: "Inventario físico",
        descripcion:
          "Conteo, reconteo, comparación con el sistema y ajuste con aprobación y motivo.",
      },
      {
        estado: "PRÓXIMA ETAPA",
        titulo: "Vista de celular para el almacenero",
        descripcion:
          "Lector QR (producto, operación, persona), recepción, despacho y conteo desde el celular.",
      },
      {
        estado: "PRÓXIMA ETAPA",
        titulo: "Lotes y series",
        descripcion: "Vencimiento y trazabilidad individual.",
      },
      {
        estado: "PRÓXIMA ETAPA",
        titulo: "Reportes",
        descripcion:
          "Rotación, repuestos sin movimiento, consumo por unidad, días de cobertura y reposición sugerida.",
      },
      {
        estado: "PRÓXIMA ETAPA",
        titulo: "Etiquetas con QR",
        descripcion: "Por repuesto o ubicación.",
      },
      {
        estado: "POR VALIDAR PLAN",
        titulo: "Ayuda con IA",
        descripcion: "Para proponer familia y código, y lectura de guías. Pendiente de plan.",
      },
    ],
  },
  conexiones: {
    etiqueta: "05 / Conexiones del ERP",
    titulo: ["El material sale del almacén.", "El dato llega al área que lo necesita."],
    entrada:
      "Relaciona el consumo con Mantenimiento, Operaciones y SSOMA. Usa el directorio común de proveedores y los maestros de documentos y equipos, sin duplicar sus registros.",
    modulos: [
      {
        titulo: "Mantenimiento",
        descripcion:
          "La OT pide repuestos. Al despachar, el costo vuelve a la OT y a la unidad. Los kits de servicio preventivo avisan si falta stock. Hoy Mantenimiento ya lee un resumen.",
        estado: "",
      },
      {
        titulo: "Operaciones",
        descripcion:
          "Materiales de la operación salen con destino a la unidad o el área. La urea y el combustible siguen en Combustible; no se duplican aquí.",
        estado: "",
      },
      {
        titulo: "SSOMA",
        descripcion: "EPP y materiales de seguridad, con el mismo control de salida y responsable.",
        estado: "",
      },
      {
        titulo: "Proveedores",
        descripcion:
          "Cada ingreso se asocia al proveedor. El proveedor del repuesto sale del directorio común.",
        estado: "",
      },
      {
        titulo: "Documentos · maestro del núcleo",
        descripcion: "Guías, facturas y conformidades se guardan allí, no en Almacén.",
        estado: "Acordado",
      },
      {
        titulo: "Equipos · maestro del núcleo",
        descripcion: "«Repuestos por equipo» usa el maestro de equipos que ya existe.",
        estado: "Acordado",
      },
    ],
  },
  perfiles: {
    etiqueta: "06 / Perfiles y permisos · Propuesta",
    titulo: ["Cada perfil trabaja con", "el alcance que necesita."],
    entrada:
      "Los permisos y responsabilidades descritos son una propuesta por confirmar con la empresa.",
    tituloLista: "PERFILES PROPUESTOS",
    roles: [
      { titulo: "Almacenero", descripcion: "Crea y valida ingresos y salidas; no cambia costos." },
      {
        titulo: "Jefe de almacén / logística",
        descripcion: "Todo lo anterior, más catálogo, ajustes, configuración y aprobaciones.",
      },
      {
        titulo: "Mantenimiento (jefe y mecánico)",
        descripcion: "Consulta existencias y pide repuestos; no mueve stock.",
      },
      {
        titulo: "Gerencia / administrador",
        descripcion: "Solo lectura de todo, con valores y costos.",
      },
      { titulo: "Auditoría", descripcion: "Solo lectura, con descarga del Kardex." },
    ],
    nota: [
      "Permisos.",
      "Se propone que el administrador edite sus permisos. La regla de firma simple está pendiente de definir.",
    ],
  },
  alertas: {
    etiqueta: "07 / Alertas · Propuesta",
    titulo: ["Anticipar faltantes y", "movimientos incompletos."],
    entrada:
      "Las alertas propuestas ayudan a dar seguimiento a la disponibilidad de repuestos, la calidad del catálogo y los documentos pendientes.",
    lista: [
      {
        titulo: "Stock bajo el mínimo / agotado / sobre el máximo",
        descripcion: "Alertas visuales para revisar los niveles de existencias.",
        estado: "Propuesta",
      },
      {
        titulo: "Repuesto de próximo servicio sin stock",
        descripcion: "Aviso cuando falta un repuesto del kit del servicio preventivo.",
        estado: "Propuesta",
      },
      {
        titulo: "Salida sin destino o ingreso sin origen",
        descripcion: "El sistema los bloquea; aquí queda el intento.",
        estado: "Propuesta",
      },
      {
        titulo: "Repuesto posiblemente duplicado",
        descripcion: "Aviso cuando la descripción se parece a otro repuesto del catálogo.",
        estado: "Propuesta",
      },
      {
        titulo: "Catálogo con repuestos «Por completar»",
        descripcion: "Seguimiento de registros que todavía tienen datos faltantes.",
        estado: "Propuesta",
      },
      {
        titulo: "Documento Listo sin cerrar por más de X días",
        descripcion:
          "Bandeja de alertas, campanita en la barra superior y correo para las críticas, igual que en Combustible.",
        estado: "Propuesta",
      },
    ],
  },
  datos: {
    etiqueta: "08 / Datos principales · Propuesta",
    titulo: ["La información que sostiene", "la trazabilidad."],
    entrada:
      "Las entidades principales describen la estructura del almacén, el catálogo, las existencias y los documentos que alimentan el Kardex.",
    lista: "Datos que se registran",
    entidades: [
      { titulo: "Almacén", descripcion: "Nombre, tipo, responsable y estado activo." },
      { titulo: "Ubicación", descripcion: "Almacén, zona, estante y posición." },
      { titulo: "Familia", descripcion: "Nombre y prefijo del código." },
      {
        titulo: "Repuesto",
        descripcion:
          "Código, descripción, familia, unidad de medida, mínimo, máximo, foto y estado.",
      },
      {
        titulo: "Número de parte",
        descripcion: "Repuesto, marca, número y si es original o alterno.",
      },
      { titulo: "Aplicación", descripcion: "Relación entre repuesto y equipo o modelo." },
      { titulo: "Existencia", descripcion: "Repuesto, ubicación, cantidad y costo promedio." },
      {
        titulo: "Documento de movimiento",
        descripcion: "Tipo, fecha, estado, origen, destino y responsable.",
      },
      { titulo: "Línea de movimiento", descripcion: "Repuesto, cantidad, ubicación y costo." },
      {
        titulo: "Kardex",
        descripcion:
          "Se obtiene de las líneas de los documentos Hechos, no es una tabla de escritura aparte.",
      },
    ],
  },
  confirmar: {
    etiqueta: "09 / Por confirmar con el cliente",
    titulo: ["Definir el contexto real", "del almacén."],
    entrada:
      "Estas preguntas permiten ajustar el catálogo, la estructura física, las reglas de salida y la valorización a la forma de trabajo de la empresa.",
    lista: "Qué revisaremos en la demo",
    preguntas: [
      "¿Tiene ya el listado de repuestos en Excel? ¿Cuántas columnas, con qué orden?",
      "¿Usa números de parte del fabricante o códigos propios?",
      "¿Cuántos almacenes tiene, y ocupan ubicaciones (estantes)?",
      "¿Los 3,000 son solo de flota o incluyen hornos, herramientas y EPP?",
      "¿Quién puede sacar repuestos hoy: cualquiera o solo el almacenero?",
      "¿Cómo se valoriza hoy: costo promedio, último costo o precio de compra?",
      "¿Se pueden sacar repuestos sin tener stock registrado (stock negativo)?",
    ],
  },
  implementacion: {
    etiqueta: "10 / Implementación · Propuesta",
    titulo: ["Valida el flujo", "antes de implementarlo."],
    entrada:
      "La propuesta empieza por revisar la primera etapa con tu equipo y continúa con una implementación por partes.",
    lista: "Orden de implementación",
    pasos: [
      {
        titulo: "Maqueta de escritorio",
        descripcion: "Revisión visual de la Etapa 1 en la maqueta de almacén.",
      },
      {
        titulo: "Validación del alcance",
        descripcion: "Revisión con el cliente y el equipo a cargo de la implementación.",
      },
      {
        titulo: "Implementación en el ERP",
        descripcion:
          "Catálogo e importación primero; luego movimientos y Kardex; después existencias y alertas.",
      },
    ],
  },
};
export const fases = [
  {
    stock: 8,
    pendientes: 0,
    documento: "Aún no recibido",
    kardex: "Sin salida confirmada",
    senal: "Sin señal",
    estado: "Guardado en el celular",
    nota: "Pendiente de envío",
    resultado: "La salida queda registrada en el celular. El saldo del ERP aún no cambia.",
  },
  {
    stock: 8,
    pendientes: 1,
    documento: "Listo · pendiente de validar",
    kardex: "Sin salida confirmada",
    senal: "Con señal",
    estado: "Enviado al ERP",
    nota: "Pendiente de validación",
    resultado:
      "Al recuperar la señal, la captura llega al ERP. El documento queda pendiente de validación; el stock no cambia.",
  },
  {
    stock: 7,
    pendientes: 0,
    documento: "Hecho · salida validada",
    kardex: "−1 unidad · costo imputado a OT-0184",
    senal: "Con señal",
    estado: "Salida confirmada",
    nota: "Documento SAL-0042 · Hecho",
    resultado:
      "Al validar la salida, el saldo pasa de 8 a 7. El Kardex conserva el movimiento y el costo se carga a la unidad y a su orden.",
  },
];
