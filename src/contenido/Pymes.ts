// src/contenido/Pymes.ts

export default {
  hero: {
    etiqueta: "Soluciones para pequeñas y medianas empresas",
    titulo: "Tu empresa conectada.",
    acento: "Tu operación, bajo control.",
    descripcion:
      "Digitaliza los procesos que mueven tu negocio. Conecta Operaciones, Proveedores, Mantenimiento y SSOMA desde una sola plataforma.",
  },
  explorar: "Conocer la plataforma",
  prueba: {
    etiqueta: "Una plataforma para operar mejor",
    elementos: [
      { titulo: "Operaciones", descripcion: "Unidades, viajes y combustible" },
      { titulo: "Proveedores", descripcion: "Compras, documentos y pagos" },
      { titulo: "Control operativo", descripcion: "Mantenimiento y SSOMA" },
    ],
  },
  intro: {
    etiqueta: "El ERP para tu operación",
    titulo: "Más control. Menos dispersión.",
    entrada:
      "Si los viajes viven en una hoja de cálculo, las compras en correos y las inspecciones en papel, cuesta reconstruir lo que pasó. Mincore ERP reúne esos registros para que campo y oficina consulten la misma información.",
  },
  mapa: {
    titulo: "Mapa de la operación",
    etiqueta: "Vista ilustrativa",
    marca: "Mincore ERP",
    centro: "Plataforma central",
  },
  ecosistemas: {
    etiqueta: "Ecosistemas Mincore ERP",
    titulo: "Las áreas clave, conectadas.",
    entrada:
      "Conoce qué puedes registrar en cada área y qué información queda disponible para el seguimiento diario.",
    enlace: "Conocer los ecosistemas",
  },
  faq: {
    etiqueta: "Preguntas frecuentes",
    titulo: "¿Mincore ERP encaja con mi empresa?",
    preguntas: [
      {
        pregunta: "¿Mincore ERP es solo para empresas grandes?",
        respuesta:
          "No. Esta propuesta está pensada para pequeñas y medianas empresas que necesitan conectar su operación, incluso con un equipo administrativo reducido.",
      },
      {
        pregunta: "¿Para qué sectores está pensada esta solución?",
        respuesta:
          "Para minería no metálica, transporte de carga, construcción y consorcios que gestionan unidades, equipos, proveedores, mantenimiento y seguridad.",
      },
      {
        pregunta: "¿Qué ecosistemas incluye esta propuesta?",
        respuesta:
          "Operaciones, Proveedores, Mantenimiento y SSOMA. Incluyen desde el registro de viajes y combustible hasta compras, inspecciones, órdenes de trabajo, mantenimiento preventivo e IPERC.",
      },
      {
        pregunta: "¿Incluye Recursos Humanos, Contabilidad o Finanzas?",
        respuesta:
          "No forman parte de la oferta presentada en esta página. Aquí el foco está en los procesos operativos y de soporte descritos arriba.",
      },
      {
        pregunta: "¿Debo incorporar todos los ecosistemas desde el inicio?",
        respuesta:
          "No necesitas empezar con todos. En una reunión podemos revisar tus prioridades, el tamaño de tu empresa y los procesos que conviene conectar primero.",
      },
      {
        pregunta: "¿Qué aporta tener las áreas en una sola plataforma?",
        respuesta:
          "Facilita consultar registros relacionados y conservar el historial operativo, sin tener que buscar la misma información en varias hojas, correos y archivos.",
      },
    ],
  },
  cierre: {
    etiqueta: "Hablemos de tu empresa",
    titulo: "Tu operación merece información conectada.",
    entrada:
      "Cuéntanos qué proceso quieres ordenar. En una demo podemos revisar cómo Mincore ERP encaja con tu actividad y qué áreas conviene conectar primero.",
    demo: {
      texto: "Solicitar demo por correo",
      url: "mailto:kenif.alejandro@mincoreerp.com.pe?subject=Demo%20Mincore%20ERP%20%E2%80%94%20Peque%C3%B1as%20y%20medianas%20empresas",
    },
    ventas: { texto: "Hablar con ventas", url: "tel:+51933838793" },
  },
  actividades: [
    {
      name: "Minería no metálica",
      desc: "Controla unidades, combustible y equipos en canteras y plantas. Da seguimiento a inspecciones, intervenciones y riesgos operativos.",
      order: [0, 2, 3, 1],
    },
    {
      name: "Transporte de carga",
      desc: "Consulta viajes y abastecimientos por unidad, y relaciona su historial con el mantenimiento y los proveedores de combustible.",
      order: [0, 1, 2, 3],
    },
    {
      name: "Construcción",
      desc: "Coordina equipos, abastecimiento y órdenes de trabajo sin perder de vista los riesgos de cada frente de obra.",
      order: [2, 0, 1, 3],
    },
    {
      name: "Consorcios",
      desc: "Organiza documentación, abastecimiento y registros de equipos para que los responsables de distintos frentes consulten la misma información.",
      order: [1, 0, 3, 2],
    },
  ],
  navegacion: {
    nombre: "En esta solución",
    grupo: "Soluciones",
    pagina: "Empresas pequeñas y medianas",
    enlaces: [
      { texto: "Plataforma", url: "#plataforma" },
      { texto: "Ecosistemas", url: "#modulos" },
      { texto: "Sectores", url: "#operaciones" },
      { texto: "Integración", url: "#flujo" },
      { texto: "Preguntas", url: "#faq" },
    ],
  },
  registro: "Registro ilustrativo",
  pie: "Explora cada ecosistema para ver qué puedes registrar y consultar desde el mismo ERP.",
  areas: [
    {
      id: "operaciones-erp",
      icono: "flota",
      nombre: "Operaciones",
      titulo: "Cada unidad y cada viaje, con trazabilidad.",
      entrada: "Consulta qué unidades operan, qué viajes han registrado y cómo se abastecen.",
      puntos: [
        "Registro y control de unidades.",
        "Historial de viajes por unidad.",
        "Control de combustible y abastecimientos.",
      ],
      codigo: "OPS / T-014",
      ejemplo: "Unidad T-014 · Historial de viajes y combustible",
      demo: "Ver Operaciones en una demo",
      url: "mailto:kenif.alejandro@mincoreerp.com.pe?subject=Demo%20Mincore%20ERP%20%E2%80%94%20Operaciones",
    },
    {
      id: "proveedores",
      icono: "caja",
      nombre: "Proveedores",
      titulo: "Compras y proveedores, bajo seguimiento.",
      entrada:
        "Reúne el expediente del proveedor con su historial de compras para consultar documentos y compromisos.",
      puntos: [
        "Registro y homologación de proveedores.",
        "Compras, incluidas las de combustible.",
        "Seguimiento de facturas y pagos.",
      ],
      codigo: "PRV / 023",
      ejemplo: "Proveedor PRV-023 · Documentación y compras",
      demo: "Ver Proveedores en una demo",
      url: "mailto:kenif.alejandro@mincoreerp.com.pe?subject=Demo%20Mincore%20ERP%20%E2%80%94%20Proveedores",
    },
    {
      id: "mantenimiento",
      icono: "herramienta",
      nombre: "Mantenimiento",
      titulo: "Seguimiento desde la inspección hasta el trabajo.",
      entrada:
        "Organiza las revisiones e intervenciones para saber qué equipo requiere atención y qué trabajo queda pendiente.",
      puntos: [
        "Checklists para inspección de equipos.",
        "Órdenes de trabajo (OT) y seguimiento.",
        "Programación de mantenimiento preventivo MP1, MP2 y MP3.",
      ],
      codigo: "MNT / OT",
      ejemplo: "Equipo EQ-08 · Checklist y orden de trabajo",
      demo: "Ver Mantenimiento en una demo",
      url: "mailto:kenif.alejandro@mincoreerp.com.pe?subject=Demo%20Mincore%20ERP%20%E2%80%94%20Mantenimiento",
    },
    {
      id: "ssoma",
      icono: "escudo",
      nombre: "SSOMA",
      titulo: "Los riesgos, dentro de la gestión diaria.",
      entrada:
        "Incorpora la seguridad, salud ocupacional y medio ambiente a la gestión de la operación.",
      puntos: [
        "Registro de inspecciones de seguridad.",
        "IPERC: identificación de peligros, evaluación de riesgos y controles.",
        "Consulta de riesgos y controles por actividad.",
      ],
      codigo: "SSOMA / IPERC",
      ejemplo: "Inspección de equipo · Riesgos y controles de la actividad",
      demo: "Ver SSOMA en una demo",
      url: "mailto:kenif.alejandro@mincoreerp.com.pe?subject=Demo%20Mincore%20ERP%20%E2%80%94%20SSOMA",
    },
  ],
  sectores: {
    etiqueta: "Sectores y actividades",
    titulo: "Una plataforma. Distintas realidades.",
    entrada: "Elige tu actividad para ver qué procesos podría convenir digitalizar primero.",
    ruta: "Ruta recomendada",
    ids: ["mineria-no-metalica", "transporte", "construccion", "consorcios"],
  },
  flujo: {
    etiqueta: "Así se conectan los procesos",
    titulo: "Del campo a la oficina. En un mismo ERP.",
    entrada:
      "Imagina un turno en el que una unidad sale a ruta, carga combustible y luego pasa por una inspección. Cada equipo registra su parte; los responsables pueden consultar el historial desde la misma plataforma.",
    demo: "Revisar mi operación en una demo",
    ejemplo: "Ejemplo / Unidad T-014",
    pasos: [
      "Registra el viaje y el abastecimiento de la unidad.",
      "Consulta el proveedor, la compra de combustible y su factura.",
      "Registra la inspección y da seguimiento con una orden de trabajo.",
      "Consulta en el IPERC los riesgos y los controles de la actividad.",
    ],
  },
  evaluacion: {
    etiqueta: "Una solución a tu dimensión",
    titulo: "Empieza por lo que tu empresa necesita.",
    entrada:
      "No hace falta digitalizar todo de una vez. Estas tres decisiones te ayudan a preparar una demo enfocada en tu operación.",
    pasos: [
      {
        etiqueta: "Prioridad",
        titulo: "Identifica el proceso crítico.",
        entrada:
          "Ubica dónde se pierde más tiempo o información: viajes, combustible, compras, mantenimiento o seguridad.",
      },
      {
        etiqueta: "Integración",
        titulo: "Conecta a los responsables.",
        entrada:
          "Define quién registra, quién consulta y qué información necesita compartir cada área.",
      },
      {
        etiqueta: "Alcance",
        titulo: "Adapta el ERP a tu escala.",
        entrada: "Decide qué procesos digitalizar primero y cuáles incorporar más adelante.",
      },
    ],
  },
  beneficios: {
    etiqueta: "El valor para tu empresa",
    titulo: "Digitaliza la operación. Decide con trazabilidad.",
    entrada:
      "Saber qué pasó, quién lo registró y qué requiere seguimiento ayuda a priorizar el trabajo sin reconstruir el turno desde archivos separados.",
    ventajas: [
      {
        titulo: "Información centralizada",
        entrada: "Consulta registros operativos y de soporte desde una plataforma.",
      },
      {
        titulo: "Mejor trazabilidad",
        entrada: "Sigue el historial de unidades, compras, documentos y trabajos.",
      },
      {
        titulo: "Áreas conectadas",
        entrada:
          "Comparte los registros que Operaciones, Proveedores, Mantenimiento y SSOMA necesitan consultar.",
      },
      {
        titulo: "Decisiones con contexto",
        entrada: "Revisa antecedentes antes de decidir qué requiere atención.",
      },
    ],
  },
} as const;
