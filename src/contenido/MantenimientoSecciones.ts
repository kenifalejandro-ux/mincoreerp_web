// src/contenido/MantenimientoSecciones.ts
// Textos de la página «Gestión de mantenimiento».

export const portada = {
  etiqueta: 'MINCORE ERP / NUESTROS PRODUCTOS / ECOSISTEMAS',
  titulo: 'Gestión de', acento: 'mantenimiento.',
  descripcion: 'El ecosistema que reúne el estado de cada unidad, sus checklists, órdenes de trabajo y mantenimiento preventivo. Permite coordinar las intervenciones y consultar la disponibilidad, el cumplimiento y los costos registrados.',
  acciones: { principal: 'Conocer Gestión de mantenimiento', secundaria: 'Solicitar una demo' },
  imagen: '/maqueta/d78c809de4-incrustada.webp',
  consola: {
    titulo: 'Centro de mantenimiento', etiqueta: 'Datos ilustrativos',
    intro: ['Vista de flota', 'Estado de las unidades', 'Consulta por área'],
    estados: [['Operativa', 'En condiciones de trabajar'], ['En mantenimiento', 'Con intervención en curso'], ['Detenida', 'Con razón registrada']],
    ot: ['Orden de trabajo', 'Falla registrada · asignación y seguimiento', 'Abierta'],
    pie: ['Checklist · orden · intervención', 'Datos ilustrativos'],
  },
}

export const enlacesSubnav = [
  ['Qué resuelve', 'que-resuelve'], ['Empresas', 'empresas'], ['Recorrido', 'recorrido'], ['Experiencia', 'experiencia'],
  ['Ecosistema', 'ecosistema'], ['Indicadores', 'indicadores'], ['Perfiles', 'perfiles'], ['Evolución', 'evolucion'], ['Alcance', 'faq'],
]

export const resuelve = {
  etiqueta: '01 / Qué resuelve', titulo: 'El estado, la falla y el costo', acento: 'en un mismo recorrido.',
  parrafos: [
    ['Mantenimiento organiza el seguimiento de las unidades, las inspecciones, las órdenes de trabajo y los servicios preventivos. La información deja de depender de conversaciones, apuntes separados o consultas a distintas personas.'],
    ['Cuenta con menú propio y funciona como ecosistema independiente. Otros módulos de Mincore ERP pueden complementarlo cuando la empresa los utiliza.'],
  ] as (string | string[])[][],
  columnas: ['NECESIDAD EN LA OPERACIÓN', 'RESPUESTA DEL ECOSISTEMA'],
  problemas: [
    { tema: 'DISPONIBILIDAD', problema: '¿Qué unidad puede trabajar hoy?', clave: 'Centro de mantenimiento', aporte: 'Muestra cada unidad como', negrita: 'operativa, en mantenimiento o detenida', cola: ', junto con la razón.' },
    { tema: 'DETECCIÓN DE FALLAS', problema: 'Una falla deja de perderse en una conversación.', clave: 'Checklist y orden de trabajo', aporte: 'El checklist registra la falla y genera una OT; una falla crítica impide que la unidad salga.' },
    { tema: 'PROGRAMACIÓN', problema: '¿Cómo evitar que el servicio llegue tarde?', clave: 'Planes MP1, MP2 y MP3', aporte: 'Cada tipo de equipo tiene calendario, vencimientos y servicios preventivos programados.' },
    { tema: 'CONTROL DE COSTOS', problema: '¿Cuánto cuesta mantener cada unidad?', clave: 'Costos por orden de trabajo', aporte: 'La OT conserva las horas de intervención y los repuestos; al completarse, registra el costo del servicio.' },
    { tema: 'ASIGNACIÓN', problema: 'Cada mecánico sabe qué trabajo tiene asignado.', clave: 'Mi trabajo', aporte: 'Consulta sus órdenes, tareas y registros de horas de intervención, sin acceso a costos ni precios.' },
    { tema: 'DISPONIBILIDAD DE REPUESTOS', problema: 'Anticipa lo que falta para un servicio.', clave: 'Conexión con Almacén', aporte: 'Cada nivel del plan tiene su kit de repuestos y se puede advertir cuando falta stock.' },
  ],
}

export const empresas = {
  etiqueta: '02 / Para qué tipo de empresas', titulo: 'Equipos que necesitan', acento: 'seguir operando.',
  entrada: 'Cada empresa define sus áreas, equipos y planes. La configuración no viene fija en el sistema.',
  items: [
    { tema: '01 / MINERÍA NO METÁLICA', titulo: 'Canteras, caleras y agregados.', texto: 'Unidades que trabajan a diario y donde una detención afecta el ciclo de producción.', detalle: 'Cargadores · excavadoras · volquetes · camionetas' },
    { tema: '02 / TRANSPORTE DE CARGA PESADA', titulo: 'Flotas de materia prima.', texto: 'Empresas con mantenimiento propio o equipo técnico interno que programan preventivos y controlan costos por unidad.', detalle: 'Unidades · planes preventivos · costos por equipo' },
    { tema: '03 / EQUIPO TÉCNICO PROPIO', titulo: 'Empresas con mantenimiento interno.', texto: 'Organizaciones que quieren pasar del cuaderno y WhatsApp a un registro con órdenes e historial por unidad.', detalle: 'Áreas · personal · equipos · historial' },
  ],
}

export const recorrido = {
  etiqueta: '03 / Cómo funciona', titulo: 'Del checklist a la', acento: 'unidad disponible.',
  entrada: 'El recorrido conecta la inspección de campo, la atención de la orden de trabajo y la programación preventiva. El tablero acompaña cada capítulo.',
  pasos: [
    { id: 'flota', etiqueta: '01 / Estado de la flota', titulo: 'Primero, saber qué unidad', acento: 'puede trabajar.', entrada: 'El Centro de mantenimiento reúne el estado de cada unidad y la razón asociada. La consulta se organiza por área y por perfil para que cada responsable vea la información que le corresponde.',
      puntos: [['Operativa.', 'La unidad está en condiciones de trabajar.'], ['En mantenimiento.', 'Tiene una intervención en curso.'], ['Detenida.', 'Se muestra junto con la razón de la detención.']] },
    { id: 'checklists', etiqueta: '02 / Checklist y falla', titulo: 'La falla queda registrada y', acento: 'activa una orden.', entrada: 'Antes de iniciar sus actividades, conductores, operarios y personal registran el checklist de la unidad. Cuando se detecta una falla, el sistema genera una orden de trabajo correctiva de forma automática.',
      puntos: [['Falla crítica.', 'Impide que la unidad salga.'], ['Falla menor.', 'La unidad puede operar con autorización de quien tiene ese permiso.'], ['Visibilidad.', 'La OT queda disponible para SSOMA y el jefe de mantenimiento.']] },
    { id: 'ordenes', etiqueta: '03 / Orden de trabajo y mecánico', titulo: 'La orden llega al responsable y', acento: 'se asigna la intervención.', entrada: 'SSOMA y el jefe de mantenimiento pueden consultar la OT. El jefe revisa el caso y asigna un mecánico o coordina un servicio externo. El mecánico trabaja desde «Mi trabajo» con sus órdenes y tareas asignadas.',
      puntos: [['Durante la intervención.', 'Marca tareas, registra repuestos y horas, y puede dejar la orden en espera con un motivo.'], ['Seguimiento.', 'La orden conserva las horas de intervención y la información del servicio.'], ['Conformidad.', 'Al completar la atención, se registra la conformidad definida para la orden.']] },
    { id: 'preventivo', etiqueta: '04 / Mantenimiento preventivo', titulo: 'Programa el servicio antes de que', acento: 'venza.', entrada: 'Cada tipo de equipo tiene un plan por nivel: MP1, MP2 y MP3, con el ciclo que defina la empresa. El calendario permite consultar lo programado, lo que vence pronto y lo vencido.',
      puntos: [['Programación.', 'Programar un servicio crea una orden preventiva.'], ['Kits por nivel.', 'Cada nivel incluye su kit de repuestos.'], ['Stock.', 'Con Almacén se puede advertir cuando falta un repuesto para el servicio.']] },
  ],
}

export const paneles = {
  flota: { cabecera: ['Centro de mantenimiento', 'Datos ilustrativos'], pie: ['Resumen del día', 'Por área y por perfil'], titulo: 'Requieren tu atención',
    cifras: [['Unidades operativas', '14 de 18', '78 % operativas', 'camion', 'ok'], ['Órdenes abiertas', '6', '2 urgentes', 'llave', 'info'], ['Preventivos vencidos', '1', 'EX-008 · MP3', 'calendario', 'mal'], ['Checklists de hoy', '15 de 18', '3 pendientes', 'checklist', 'alerta']],
    filas: [['VOL-12', 'Operativa', 'Checklist hecho a las 06:42', 'ok'], ['EX-008', 'En mantenimiento', 'OT-024 · Fuga en línea hidráulica', 'alerta'], ['CAR-03', 'Detenida', 'Falla crítica de frenos', 'mal']] },
  checklist: { cabecera: ['Checklist pre-uso', 'Datos ilustrativos'], pie: ['Checklist → orden de trabajo', 'Turno A'], titulo: ['EX-008', 'Excavadora · 11 preguntas'],
    lineas: [['Luces y alarma de retroceso', 'Revisado', 'OK', 'ok'], ['Espejos', 'Falla menor · sale con autorización', 'Malo', 'alerta'], ['Sistema hidráulico', 'Falla crítica · foto lista', 'Malo', 'mal']], accion: ['La unidad no sale', 'Se generó la orden correctiva OT-024.'] },
  orden: { cabecera: ['Órdenes de trabajo', 'Datos ilustrativos'], pie: ['Asignación y seguimiento', 'Generada por checklist'], titulo: ['OT-024 · Correctivo · EX-008', 'Fuga en línea hidráulica', 'En progreso'],
    flujo: [['Checklist registrado', 'Falla identificada en la unidad', true], ['Orden generada', 'Visible para SSOMA y jefatura', true], ['Mecánico asignado', 'Responsable de la intervención', true], ['Intervención técnica', 'Tareas, repuestos y horas registradas', false], ['Conformidad', 'Registro de atención completada', false]] as [string, string, boolean][],
    celdas: [['Asignado a', 'María Salas'], ['Horas y tareas', '1,5 h · 1/2']] },
  preventivo: { cabecera: ['Mantenimiento preventivo', 'Datos ilustrativos'], pie: ['MP1 · MP2 · MP3', 'Plan por tipo de equipo'],
    leyenda: [['Programado', 'ok'], ['Vence pronto', 'alerta'], ['Vencido', 'mal']], columnas: ['Unidad', 'Nivel', 'Falta', 'Estado'], filas: [['VOL-12', 'MP1', '130 h', '48', 'Programado', 'ok'], ['VOL-07', 'MP2', '60 h', '76', 'Vence pronto', 'alerta'], ['EX-008', 'MP3', '−32 h', '100', 'Vencido', 'mal']], nota: 'El plan preventivo incluye el kit de repuestos correspondiente a cada nivel.' },
}

export const experiencia = {
  etiqueta: 'EXPERIENCIA DE CAMPO / USO DEL ECOSISTEMA', titulo: 'La información se registra', acento: 'donde ocurre el trabajo.',
  entrada: 'Desde la inspección de una unidad hasta la intervención y el siguiente servicio preventivo, cada persona consulta la información que corresponde a su función.',
  foto: { src: '/maqueta/f7fdc0e465-incrustada.webp', alt: 'Personal operativo con casco y chaleco de seguridad registrando información en una tableta junto a un equipo minero.', arriba: ['OPERACIÓN / CAMPO', 'Datos ilustrativos'], abajo: ['PERSONAL OPERATIVO', 'INSPECCIÓN DIGITAL'],
    radar: ['CONTEXTO OPERATIVO', 'REFERENCIA GRÁFICA · NO EN VIVO', 'Gráfico ilustrativo de contexto operativo, sin telemetría en vivo'] },
  nota: ['RADAR DE CONTEXTO MINERO', 'Recurso visual para ubicar equipos, áreas y referencias de operación. No representa una conexión activa a radar geotécnico ni telemetría en tiempo real.'],
  filas: [
    { indice: '01 / CHECKLIST PRE-USO', titulo: 'El conductor registra la condición de la unidad antes de salir.', texto: 'El checklist guía la inspección por preguntas. Si se identifica una falla, queda registrada y puede generar automáticamente una orden correctiva.', pie: 'DATOS ILUSTRATIVOS' },
    { indice: '02 / IPERC · SSOMA', titulo: 'La evaluación de riesgos acompaña la actividad.', texto: 'IPERC se incorpora como módulo conectado dentro del ámbito de SSOMA. Su consulta y alcance dependen de la integración habilitada por la empresa.', pie: 'MÓDULO CONECTADO · DATOS ILUSTRATIVOS' },
    { indice: '03 / ÓRDENES · MI TRABAJO', titulo: 'El mecánico consulta sus órdenes y registra la intervención.', texto: 'El jefe de mantenimiento asigna la OT. El mecánico ve sus tareas, actualiza el avance y registra las horas y los repuestos utilizados, sin acceder a costos ni precios.', pie: 'DATOS ILUSTRATIVOS' },
    { indice: '04 / MANTENIMIENTO PREVENTIVO', titulo: 'MP1, MP2 y MP3 ordenan el siguiente servicio.', texto: 'El plan por tipo de equipo organiza los niveles, el calendario, los vencimientos y el kit de repuestos que corresponde a cada servicio.', pie: 'DATOS ILUSTRATIVOS' },
    { indice: '05 / CONTINUIDAD EN CAMPO', titulo: 'Una experiencia móvil prevista para trabajar sin señal.', texto: 'La evolución contempla una vista de campo en celular con fatiga, checklist, IPERC y trabajo sin conexión. Esta capacidad aún no se presenta como disponible.', pie: 'PRÓXIMAMENTE · CONCEPTO ILUSTRATIVO' },
  ],
  pantallas: {
    checklist: { titulo: 'Checklist pre-uso', unidad: 'EQ-024 · Excavadora', seccion: 'Preguntas', critica: 'Crítica', foto: 'Tomar foto de la falla', preguntas: ['Luces y señalización', 'Sistema hidráulico'], boton: 'Revisar' },
    riesgo: { cabecera: ['IPERC continuo', 'Datos ilustrativos'], titulo: ['Inspección de equipo', 'Evaluación del riesgo'], elegida: 8, lineas: [['Condición del terreno', '18', 'Bajo', 'ok'], ['Tránsito de equipos', '8', 'Alto', 'mal'], ['Área de intervención', '13', 'Medio', 'alerta']], pie: ['Severidad × probabilidad', '1 es lo más grave'] },
    trabajo: { titulo: 'Mi trabajo', orden: ['EQ-024', 'OT-024 · Fuga en línea hidráulica', 'En progreso'], tareasTitulo: 'Tareas · 1 de 3', tareas: [['Revisar sistema hidráulico', true], ['Verificar conexión', false], ['Probar el circuito', false]] as [string, boolean][], tiempo: ['Tiempo de trabajo', '01:24:10'], repuestos: ['Repuestos usados', '1 × Manguera hidráulica'], boton: 'Completar orden' },
    preventivo: { cabecera: ['Mantenimiento preventivo', 'Datos ilustrativos'], niveles: [['MP1', 'Programado', 'ok'], ['MP2', 'Vence pronto', 'alerta'], ['MP3', 'Vencido', 'mal']], dias: ['L', 'M', 'M', 'J', 'V', 'S', 'D'], celdas: ['', '', 'ok', '', 'alerta', '', '', '', '', '', 'mal', '', '', '', '', 'ok', '', '', '', '', ''], pie: ['Calendario', 'Kit por nivel'] },
    movil: { aria: 'Concepto ilustrativo de una futura vista móvil sin señal', fecha: 'Jueves, 17 de diciembre', saludo: 'Hola, Conductor 1', aviso: 'Sin señal: lo que llenas queda guardado en el celular.', seccion: 'Tu jornada, en este orden', pasos: [['Fatiga y somnolencia', 'Test de 8 preguntas', 'Hecho'], ['Checklist pre-uso', 'Pendiente de hoy', 'Pendiente'], ['IPERC', 'Antes de la tarea', 'Pendiente']], pie: 'Próximamente' },
  },
}

export const ecosistema = {
  etiqueta: '04 / Ecosistema y módulos', titulo: 'Una gestión propia,', acento: 'con módulos conectados.',
  parrafos: ['Gestión de mantenimiento tiene su propio menú y funciona como ecosistema independiente. Sus módulos internos cubren el estado de las unidades, los checklists, las órdenes de trabajo, el preventivo y sus indicadores.', 'Almacén e IPERC son módulos aparte que se conectan al ecosistema cuando la empresa los utiliza.'],
  origen: { simbolo: 'M', etiqueta: 'ECOSISTEMA PRINCIPAL', titulo: 'Gestión de mantenimiento', texto: 'Organiza equipos, inspecciones, órdenes y programas preventivos.' },
  internosTitulo: 'Módulos internos',
  internos: [
    ['Centro de mantenimiento', 'Resumen del día: estado de unidades, órdenes y checklists, por área y perfil.', 'Construido', false],
    ['Equipos', 'Registro de placa o código, tipo, marca, modelo, lectura y área. Importación desde Excel.', 'Construido', false],
    ['Checklists', 'Inspección pre-uso por unidad, con preguntas críticas y fotos por falla.', 'Construido', false],
    ['Órdenes de trabajo', 'Correctivas y preventivas, asignación, servicio externo, conformidad, repuestos, horas y fotos.', 'Construido', false],
    ['Mantenimiento preventivo', 'Planes MP1 a MP3 por tipo de equipo, calendario y kit de repuestos.', 'Construido', false],
    ['Indicadores', 'Disponibilidad, MTTR, MTBF, cumplimiento preventivo y costos del periodo.', 'Construido', false],
    ['Historial', 'Foto diaria por unidad para construir una serie real de cumplimiento.', 'En preparación', true],
  ] as [string, string, string, boolean][],
  conectadosTitulo: 'Módulos conectados',
  conectados: [
    ['Almacén', 'Repuestos y stock. Se conecta con los kits de los planes preventivos para advertir faltantes.', 'Módulo aparte · conectado'],
    ['IPERC', 'Análisis de riesgos, dentro del ámbito de SSOMA. Se conecta como módulo independiente.', 'Módulo aparte · conectado'],
  ] as [string, string, string][],
}

export const indicadores = {
  etiqueta: '05 / Control e indicadores de mantenimiento', titulo: 'Medir para intervenir mejor.',
  entrada: 'Los indicadores reúnen disponibilidad, tiempos de reparación, cumplimiento del programa y costos registrados en las órdenes completadas.',
  items: [
    ['DISPONIBILIDAD', 'Tiempo disponible', 'Qué parte del tiempo las unidades estuvieron en condiciones de trabajar.', '01 —'],
    ['MTTR', 'Tiempo medio de reparación', 'Tiempo promedio que toma reparar una falla.', '02 —'],
    ['MTBF', 'Tiempo entre fallas', 'Tiempo promedio entre fallas, según las horas de uso definidas por la empresa.', '03 —'],
    ['PREVENTIVO', 'Cumplimiento del plan', 'Servicios preventivos realizados frente a los que fueron programados.', '04 —'],
    ['HORAS PERDIDAS', 'Tiempo fuera de servicio', 'Desde la creación de una OT correctiva hasta su cierre. Una orden abierta cuenta hasta hoy.', '05 —'],
    ['COSTOS', 'Costo por equipo y periodo', 'Órdenes completadas: repuestos (cantidad × precio) y mano de obra (horas × tarifa).', '06 —'],
  ] as [string, string, string, string][],
  nota: ['Nota de cálculo.', 'El MTBF utiliza las horas de uso por unidad y día que define la empresa. Los costos corresponden a órdenes completadas dentro del periodo consultado.'],
  secundarios: ['Órdenes abiertas por antigüedad', 'Carga por mecánico'],
}

export const perfiles = {
  etiqueta: '06 / Personas, alcance y permisos', titulo: 'Cada perfil ve lo que necesita.',
  entrada: 'Los permisos se ajustan por función. La información que ve cada persona depende de las áreas, turnos, unidades o personas asignadas.',
  grupos: [
    { etiqueta: 'GESTIÓN Y CONTROL', filas: [['Administrador', 'Configura áreas, planes, reglas, equipos y personal.'], ['Jefe de mantenimiento', 'Revisa las OT, asigna mecánicos o coordina servicios externos, programa el preventivo y gestiona la conformidad.'], ['SSOMA', 'Consulta las órdenes de trabajo generadas desde los checklists y la información relacionada con seguridad y riesgos.']] as [string, string][] },
    { etiqueta: 'INTERVENCIÓN Y OPERACIÓN', filas: [['Mecánico', 'Ve solo sus órdenes y tareas, registra la intervención y no accede a costos ni precios.'], ['Líder de mina', 'Registra checklists y consulta la información de las unidades bajo su alcance.'], ['Conductor / operario', 'Registra el checklist de la unidad antes de iniciar sus actividades y consulta sus propios registros.']] as [string, string][] },
  ],
  nota: 'El alcance de cada líder se configura: qué personas, turnos, unidades o áreas le corresponden. No es fijo ni igual para todas las empresas.',
}

export const evolucion = {
  etiqueta: '07 / Evolución del producto', titulo: 'Lo que viene después.',
  entrada: 'Estos puntos forman parte de la evolución prevista. No se presentan como funcionalidades disponibles en la versión actual.', aria: 'Líneas de evolución previstas',
  items: [
    ['Próximamente', 'Recepción y liberación de la unidad', 'Flujo de firma: el líder recibe el reporte, el conductor firma y el líder deriva la orden al jefe. Liberación por el líder después de la conformidad.'],
    ['Próximamente', 'Tres niveles de falla crítica', 'Clasificación más detallada de las fallas críticas y sus consecuencias operativas.'],
    ['Próximamente', 'Más detalle en la orden', 'Fotos y comentarios adicionales, tareas preventivas con tipo de respuesta, solicitudes de repuestos y de trabajo, y temporizador integrado.'],
    ['Próximamente', 'Firma digital', 'Formalización digital de los pasos de revisión, conformidad y liberación que se definan para cada orden.'],
    ['Próximamente', 'Vista de campo en celular', 'Experiencia para el conductor de mina con fatiga, checklist, IPERC y trabajo sin señal.'],
    ['En preparación', 'Historial diario por unidad', 'Foto diaria por equipo para construir una serie real de cumplimiento y consultar su evolución.'],
  ] as [string, string, string][],
}

export const preguntas = {
  etiqueta: '08 / Preguntas frecuentes', titulo: 'Alcance y funcionamiento.',
  entrada: 'Respuestas sobre el ecosistema, las órdenes de trabajo, la programación preventiva y los permisos.',
  lista: [
    ['¿Gestión de mantenimiento funciona por sí solo?', 'Sí. Tiene su propio menú y opera como ecosistema independiente. Checklists, Órdenes de trabajo, Almacén e IPERC lo enriquecen según los módulos que tenga la empresa.'],
    ['¿Qué ocurre cuando el checklist registra una falla?', 'El sistema genera una orden de trabajo correctiva. Si la falla es crítica, la unidad no sale. Si es menor, puede operar con autorización de quien tiene ese permiso.'],
    ['¿Quién puede consultar y asignar una orden de trabajo?', 'La orden puede ser consultada por SSOMA y el jefe de mantenimiento. El jefe de mantenimiento revisa el caso y asigna un mecánico o coordina un servicio externo.'],
    ['¿Cómo se organiza el mantenimiento preventivo?', 'Cada tipo de equipo tiene planes MP1, MP2 y MP3, con calendario, vencimientos y kits de repuestos por nivel. Programar un servicio crea una orden preventiva.'],
    ['¿El mecánico puede consultar los costos?', 'No. El mecánico consulta sus propias órdenes y tareas, registra la intervención y las horas, pero no ve costos ni precios.'],
  ] as [string, string][],
}

export const cierre = {
  etiqueta: 'MINCORE ERP / GESTIÓN DE MANTENIMIENTO', titulo: 'Solicita una demostración.',
  texto: 'Conversemos sobre tus unidades, checklists, órdenes de trabajo y planes preventivos para revisar cómo se organiza el mantenimiento en tu empresa.',
  boton: 'Solicitar una demo', correo: 'mailto:consultas@mincoreerp.com.pe?subject=Demostraci%C3%B3n%20MincoreERP%20Gesti%C3%B3n%20de%20mantenimiento',
}
