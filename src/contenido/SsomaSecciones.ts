// src/contenido/SsomaSecciones.ts
// Textos de la página «Ecosistema SSOMA».

export const portada = {
  etiqueta: 'MINCORE ERP / ECOSISTEMA SSOMA / SEGURIDAD DEL PERSONAL',
  titulo: 'Seguridad del personal,', acento: 'conectada a tu operación.',
  descripcion: 'SSOMA amplía Mincore ERP con una gestión de seguridad pensada para la realidad de la mina: controles desde el celular, continuidad incluso sin señal y trazabilidad de los registros de cada tarea.',
  acciones: { principal: 'Explorar el ecosistema', secundaria: 'Solicitar una demo' },
  nota: 'CAMPO · SIN SEÑAL · GESTIÓN EN LA EMPRESA',
  imagen: { src: '/maqueta/84f4b855c4-warehouse-field.webp', alt: 'Trabajador de operación minera con casco y chaleco de seguridad revisando información en una tablet junto a un equipo pesado.', pie: ['SEGURIDAD DEL TRABAJO EN CAMPO', 'IMAGEN ILUSTRATIVA'] },
  panel: { titulo: 'Del campo a la gestión', marca: 'SSOMA', pasos: [['checklist', 'Registrar desde el celular', 'Campo'], ['sinSenal', 'Guardar sin conexión', 'Offline'], ['nube', 'Sincronizar al volver la señal', 'Continuidad']], pie: 'Cada registro guarda persona, fecha y lugar' },
}

export const enlacesSubnav = [
  ['Qué es', 'que-es'], ['Campo y oficina', 'campo-oficina'], ['Qué resuelve', 'resuelve'], ['Qué previene', 'previene'], ['Flujo', 'flujo'],
  ['Pestañas', 'pestanas'], ['Qué mide', 'indicadores'], ['Tecnología', 'tecnologia'], ['Perfiles', 'perfiles'], ['Evolución', 'evolucion'], ['Alcance', 'faq'],
]

export const valor = {
  aria: 'Valor de SSOMA para la operación',
  items: [
    ['EN CAMPO', 'La señal no detiene el registro.', 'El celular guarda la información y la sincroniza cuando vuelve la conexión.'],
    ['ANTES DE LA TAREA', 'Los controles acompañan el trabajo.', 'Checklist e IPERC ayudan a identificar condiciones y riesgos antes de iniciar.'],
    ['EN LA EMPRESA', 'La información conserva su contexto.', 'Cada registro mantiene la referencia de quién lo hizo, cuándo y desde dónde.'],
  ] as [string, string, string][],
}

export const queEs = {
  etiqueta: '01 / Qué es SSOMA en Mincore ERP', titulo: 'La seguridad del personal también forma parte', acento: 'de tu operación.',
  parrafos: [
    ['SSOMA es el ecosistema de Mincore ERP para organizar la seguridad del trabajo.', ' Acerca la gestión al lugar donde ocurre la tarea y conecta la preparación del personal, la identificación de peligros y los controles que deben revisarse antes de iniciar.'],
    ['', 'El alcance actual se concentra en seguridad del trabajo. Salud —incluidos los exámenes médicos—, medio ambiente e incidentes podrán incorporarse por empresa cuando se contraten.'],
  ],
  objetivo: ['EL VALOR PARA LA EMPRESA', 'Que el control de seguridad no dependa de papeles dispersos ni de la memoria: que cada registro mantenga su responsable, su momento y su contexto.'],
}

export const conectado = {
  etiqueta: 'MINCORE ERP / CAMPO + OFICINA', titulo: 'El trabajo ocurre en campo.', acento: 'La gestión continúa en la empresa.',
  entrada: 'Una experiencia pensada para las condiciones reales de la operación: el trabajador registra desde el celular, incluso sin cobertura; al volver la señal, la información se sincroniza. En oficina, los documentos y formatos se mantienen organizados dentro del entorno de cada empresa.',
  puntos: [
    ['01 / CAMPO', 'El control empieza donde está el trabajador.', 'El celular permite completar registros de seguridad en la operación. El trabajo offline ya funciona: la información se guarda en el dispositivo cuando no hay señal.'],
    ['02 / CONTINUIDAD', 'La conexión puede volver después.', 'Al recuperar cobertura, los datos guardados se sincronizan. La falta de señal no obliga a detener el registro.'],
    ['03 / OFICINA', 'La empresa conserva el contexto.', 'Los documentos se almacenan por empresa y el IPERC utiliza el formato de la mina. El Centro SSOMA, con vistas de seguimiento por perfil, está por construir.'],
  ] as [string, string, string][],
  nota: ['Alcance transparente:', 'la continuidad sin señal y el almacenamiento documental ya existen. El Centro SSOMA y algunos perfiles todavía forman parte de la construcción del ecosistema.'],
  escena: {
    aria: 'Representación conceptual del registro móvil y la gestión desde oficina', etiqueta: ['EXPERIENCIA CONECTADA', 'DATOS ILUSTRATIVOS'],
    oficina: { aviso: 'Documentos', titulo: 'Información de seguridad', texto: 'Documentos y formatos de la empresa',
      filas: [['escudo', 'Formato IPERC de la mina', 'Formato propio de la mina', 'Primera versión', 'info'], ['checklist', 'Checklist del vehículo', 'Desde Mantenimiento', 'Disponible', 'ok'], ['documento', 'Políticas y documentos', 'Archivo maestro', 'Disponible', 'ok']], pie: 'Datos separados por empresa' },
    celular: { rotulo: 'Tu jornada, en este orden', pasos: [['Checklist pre-uso', 'VOL-12', 'Hecho'], ['IPERC continuo', 'Antes de la tarea', 'Sigue']], sinConexion: 'Sin señal: guardado en tu teléfono.', boton: 'Continuar' },
    puente: ['Al recuperar señal', 'Se sincroniza con la oficina'], pie: 'Vista conceptual: el Centro SSOMA y su panel de seguimiento están por construir.',
  },
}

export const resuelve = {
  etiqueta: '02 / Qué resuelve', titulo: 'Menos papel.', acento: 'Más control sobre cada tarea.',
  entrada: 'La información deja de depender de formatos aislados: cada registro conserva quién lo realizó, cuándo y desde dónde.',
  columnas: ['PROBLEMA DE HOY', 'CÓMO LO ABORDA SSOMA'],
  problemas: [
    { tema: 'FORMATOS MANUALES', problema: 'El llenado en papel toma tiempo todos los días.', nota: 'Dato de campo indicado: 30–40 min diarios por conductor.', clave: 'REGISTRO EN CELULAR', aporte: 'Formularios digitales con preguntas cerradas para registrar los controles desde el teléfono.' },
    { tema: 'REGISTROS QUE SE PIERDEN', problema: 'Los papeles pueden perderse o copiarse.', clave: 'TRAZABILIDAD', aporte: 'Cada registro conserva quién lo hizo, cuándo y desde dónde.' },
    { tema: 'IPERC REPETIDOS', problema: 'El mismo análisis aparece día tras día.', clave: 'VARIACIÓN ENTRE REGISTROS', aporte: 'El sistema exige variación entre un IPERC y el anterior.' },
    { tema: 'TRABAJO SIN SEÑAL', problema: 'La falta de conexión puede detener el registro.', clave: 'TRABAJO OFFLINE', aporte: 'El trabajador llena los formularios sin señal; la información se sincroniza al recuperar conexión.' },
    { tema: 'FALTA DE EVIDENCIA', problema: 'No siempre se puede demostrar que el trabajador conocía el peligro.', clave: 'TRAZABILIDAD DEL IPERC', aporte: 'El registro conserva quién lo realizó, cuándo y desde dónde. La integración de firma móvil al IPERC todavía está pendiente.' },
    { tema: 'ACCIONES OLVIDADAS', problema: 'Las medidas correctivas pueden quedar pendientes.', clave: 'PLAZOS Y AVISOS', aporte: 'El plazo se define según el nivel de riesgo y se emite un aviso para su seguimiento.' },
  ],
}

export const previene = {
  etiqueta: '03 / Qué previene', titulo: 'Preparar al personal.', acento: 'Reconocer los riesgos.',
  entrada: 'La seguridad empieza antes de iniciar la actividad: el sistema organiza los controles y el trabajador registra sus propias respuestas. Nunca responde por la persona.',
  filas: [
    ['Trabajar con fatiga o somnolencia.', 'La fatiga y la somnolencia se registran antes del checklist. El formulario y su firma están por construir.'],
    ['Salir con una falla crítica.', 'Una falla no negociable —por ejemplo, llantas o frenos— genera una orden de trabajo automática y la unidad no sale.'],
    ['Iniciar sin conocer los peligros.', 'El IPERC continuo se completa antes de empezar y los controles críticos (CRSV) se verifican antes de la tarea. La integración de firma móvil al IPERC está pendiente.'],
    ['Repetir el mismo IPERC.', 'El sistema exige variación entre el IPERC actual y el anterior.'],
    ['Que el sistema responda por el trabajador.', 'El sistema decide qué preguntas aparecen, pero nunca marca las respuestas. Las respuestas las registra la persona.'],
  ] as [string, string][],
  nota: 'La selección de preguntas puede adaptarse al contexto de la tarea; la declaración y las respuestas siguen siendo responsabilidad del trabajador.',
}

export type PasoFlujo = {
  etiqueta: string; estado: string; pendiente?: boolean; titulo: string; texto: string; puntos: string[]
  pantalla: { aria: string; marca: string }
}

export const flujo = {
  etiqueta: '04 / Cómo funciona un día', titulo: 'Cada tarea sigue una secuencia de', acento: 'preparación y control.',
  entrada: 'Desde el celular en campo hasta la revisión del líder, el flujo ordena los pasos de seguridad. Los estados muestran qué está disponible y qué sigue en construcción.',
  pasos: [
    { etiqueta: '01 / FATIGA Y SOMNOLENCIA', estado: 'Por construir', pendiente: true, titulo: 'Primero, registrar las condiciones del conductor.', texto: 'El conductor llena el formulario y el líder lo firma. Al terminar, el flujo pasa al checklist del vehículo.', puntos: ['Registro previo a la salida.', 'Firma del líder.', 'Después continúa el checklist.'],
      pantalla: { aria: 'Vista ilustrativa del formulario de fatiga y somnolencia', marca: 'Vista ilustrativa' } },
    { etiqueta: '02 / CHECKLIST DEL VEHÍCULO', estado: 'Ya existe', titulo: 'Revisar la unidad y dejar constancia.', texto: 'El líder firma el checklist y lo devuelve al conductor. Cada falla llevará una fotografía cuando se construya esa ampliación.', puntos: ['Checklist del vehículo disponible en Mantenimiento.', 'Firma del líder y retorno al conductor.', 'Foto asociada a cada falla: por construir.'],
      pantalla: { aria: 'Vista ilustrativa del checklist del vehículo', marca: 'Vista ilustrativa' } },
    { etiqueta: '03 / IPERC CONTINUO', estado: 'Primera versión existente', titulo: 'Identificar la tarea y sus riesgos antes de empezar.', texto: 'El conductor completa el IPERC con su tarea, su PETS o PETAR y los riesgos críticos. El líder aprueba el IPERC de su equipo y el ingeniero SSOMA da su visto bueno, sin bloquear el trabajo.', puntos: ['El IPERC continuo ya existe en una primera versión y está por rediseñar.', 'La integración de firma móvil al IPERC está pendiente.', 'El sistema exige variación entre un registro y el anterior.'],
      pantalla: { aria: 'Vista ilustrativa del IPERC continuo', marca: 'Primera versión, vista conceptual' } },
    { etiqueta: '04 / RESUMEN DESCARGABLE', estado: 'Por construir', pendiente: true, titulo: 'Cada perfil consulta el resumen que le corresponde.', texto: 'La persona que llena ve su propio resumen; el ingeniero SSOMA consulta el de todos y cada líder consulta el de su equipo.', puntos: ['Trabajador: sus propios registros.', 'Líder: registros de su equipo.', 'Ingeniero SSOMA: resumen de todos.'],
      pantalla: { aria: 'Vista ilustrativa de resúmenes por perfil', marca: 'Por construir' } },
    { etiqueta: '05 / TRABAJO SIN SEÑAL', estado: 'Ya funciona', titulo: 'Registrar en campo y sincronizar después.', texto: 'La información se guarda en el celular del trabajador mientras no hay conexión y se envía cuando vuelve la señal.', puntos: ['El registro puede continuar sin conexión.', 'La información queda guardada en el dispositivo.', 'Al recuperar señal, se sincroniza.'],
      pantalla: { aria: 'Diagrama ilustrativo de trabajo sin señal y sincronización', marca: 'Capacidad existente' } },
  ] as PasoFlujo[],
}

/** Pantallas del ERP que acompañan a cada paso del día (datos ficticios). */
export const pantallasDia = {
  fatiga: { titulo: 'Fatiga y somnolencia', nota: 'Antes de conducir, responde con sinceridad', avance: 'Pregunta 1 de 8', pregunta: '¿Has descansado 7 horas consecutivas antes de tu jornada laboral?', opciones: ['Sí', 'No'], firma: ['Firma del líder', 'Al terminar el test', 'Pendiente'], boton: 'Siguiente' },
  checklist: { titulo: 'Checklist pre-uso', nota: 'VOL-12 · Volquete', preguntas: ['Luces y alarma de retroceso', 'Frenos'], critica: 'Crítica', foto: 'Foto de la falla: por construir', aviso: 'La unidad no sale: falla crítica.', firma: ['Firma del líder', 'Valida el checklist', 'Pendiente'], boton: 'Revisar' },
  iperc: { titulo: 'IPERC continuo', nota: 'Acarreo de mineral · VOL-12', matriz: 'Evaluación de riesgo', peligros: [['8', 'Tránsito de equipos', 'Alto', 'mal'], ['18', 'Terreno irregular', 'Bajo', 'ok']], firmas: [['Aprobación', 'Líder de mina'], ['Visto bueno', 'Ingeniero SSOMA']], boton: 'Enviar IPERC' },
  resumen: { aviso: 'Por construir', titulo: 'Resumen de controles', columnas: ['Resumen', 'Quién lo ve', 'Estado'], filas: [['Mis registros', 'Quien los completa', 'Pendiente'], ['Mi equipo', 'Líder asignado', 'Pendiente'], ['Resumen general', 'Ingeniero SSOMA', 'Pendiente']], boton: 'Descargar resumen en PDF' },
  sinSenal: { aviso: 'Sin señal: lo que llenas queda guardado en el celular.', rotulo: 'Guardado en tu teléfono', filas: [['checklist', 'Checklist pre-uso', 'VOL-12 · 06:42'], ['escudo', 'IPERC continuo', 'Acarreo de mineral · 06:50']], estado: 'Por enviar', vuelta: ['Al volver la señal', 'Se envía y se sincroniza solo'] },
}

export const pestanas = {
  etiqueta: '05 / Pestañas de SSOMA', titulo: 'Las herramientas para una gestión de seguridad', acento: 'en un mismo ecosistema.',
  entrada: 'Las pestañas agrupan los registros de seguridad, los procedimientos y los documentos de soporte. El estado indicado distingue lo que ya existe de lo que falta construir o definir.',
  grupos: [
    { titulo: 'Gestión antes y durante la tarea', filas: [
      ['Centro SSOMA', 'Pendientes de firma, IPERC y checklists del día, y fallas abiertas. Cada perfil ve lo que corresponde a su alcance.', 'Por construir', 'pending'],
      ['IPERC', 'Línea base, IPERC continuo, matriz de riesgo y control de variación entre días. La integración de firma móvil está pendiente.', 'Ya existe · primera versión', ''],
      ['Checklists', 'Checklist del vehículo y del líder. Lo utiliza Mantenimiento; SSOMA lo consulta para dar su visto bueno.', 'Ya existe · en Mantenimiento', ''],
      ['Fatiga y somnolencia', 'Formulario previo a la salida, completado por el conductor y firmado por el líder.', 'Por construir', 'pending'],
    ] },
    { titulo: 'Prevención y soporte documental', filas: [
      ['PETS y PETAR', 'Procedimientos de trabajo seguro y de alto riesgo, con control de vigencia.', 'Por construir', 'pending'],
      ['Riesgos críticos (CRSV)', 'Controles que salvan vidas y que deben verificarse antes de iniciar la tarea.', 'Estado de implementación por confirmar', 'neutral'],
      ['Mapa de riesgos', 'Mapa de peligros elaborado a partir de la línea base anual del IPERC y actualizado cuando cambian las condiciones.', 'Estado de implementación por confirmar', 'neutral'],
      ['Documentos', 'Programa, política, reglamento y actas del comité. Utiliza el archivo central de la empresa.', 'Ya existe · como maestro', ''],
    ] },
  ] as { titulo: string; filas: [string, string, string, string][] }[],
  nota: ['Línea base y mapa de riesgos.', 'La información base indica que la línea base del IPERC se elabora cada año y sirve para construir el mapa de riesgos, que se actualiza si cambian las condiciones. La referencia normativa debe verificarse contra el texto vigente antes de publicar.'],
}

export const indicadores = {
  etiqueta: '06 / Qué mide', titulo: 'Información para priorizar lo que requiere atención.',
  entrada: 'La propuesta de indicadores busca dar contexto a la gestión: cobertura de controles, riesgos pendientes, recurrencias y cumplimiento de medidas correctivas. Su definición todavía debe validarse.',
  items: [
    ['COBERTURA DIARIA', 'Controles completos antes de salir.', 'Trabajadores con fatiga, checklist e IPERC completos antes de iniciar sus actividades.'],
    ['FALLAS NO NEGOCIABLES', 'Fallas por unidad y tiempo de liberación.', 'Cuántas fallas no negociables se registran por unidad y cuánto tarda la unidad en liberarse.'],
    ['RIESGOS ALTOS', 'Riesgos sin control o con control vencido.', 'Identificar los riesgos altos que siguen sin control o cuyo control ya venció.'],
    ['MEDIDAS CORRECTIVAS', 'Cierre dentro del plazo según riesgo.', 'Alto: 0–24 h. Medio: 0–72 h. Bajo: 1 mes.'],
    ['LÍNEA BASE', 'Vigencia y última actualización.', 'Consultar la vigencia de la línea base y la fecha en que fue actualizada por última vez.'],
    ['HISTORIAL DE PELIGROS', 'Peligros que se repiten.', 'Detectar recurrencias en el historial para priorizar las preguntas y controles que se revisan.'],
    ['TIEMPO DE LLENADO', 'Comparación con el formato en papel.', 'Medir el tiempo de llenado por persona y contrastarlo con el proceso manual.'],
  ].map(([a, b, c]) => [a, b, c, 'PROPUESTA POR VALIDAR']) as [string, string, string, string][],
  nota: ['Nota de alcance.', 'Los indicadores anteriores son una propuesta pendiente de validación. El dato de 30–40 minutos diarios por conductor corresponde a información de campo indicada, no a una promesa de ahorro ni a un resultado calculado por el sistema.'],
}

export const tecnologia = {
  etiqueta: '07 / Tecnología', titulo: 'La conectividad puede variar.', acento: 'El registro continúa.',
  entrada: 'SSOMA está pensado para el trabajo en campo y la gestión desde la empresa: registro offline, sincronización posterior, documentos separados por cliente y formatos propios de la mina.',
  visual: { etiqueta: 'MINCORE ERP / TRABAJO DE CAMPO', celular: ['Sin señal', 'Guardado en tu teléfono', ['Checklist pre-uso', 'IPERC continuo']], oficina: ['Con señal', 'Recibido en la empresa', ['Checklist pre-uso', 'IPERC continuo']], titulo: ['Registrar primero.', 'Sincronizar después.'], nodos: [['Celular del trabajador', 'Completa y guarda el registro aun sin señal.'], ['Conexión disponible', 'La información se envía y sincroniza.']], pie: 'Capacidad offline existente. Diagrama ilustrativo.' },
  filas: [
    ['Trabajo sin señal', 'Ya funciona', 'El celular guarda los datos localmente y los sincroniza cuando vuelve la conexión.'],
    ['Firma', 'Integración pendiente', 'El motor de firma con huella o llave del celular ya existe; falta conectarlo al IPERC.'],
    ['Aislamiento por empresa', 'Ya construido', 'Los datos de cada cliente se mantienen separados.'],
    ['Almacenamiento de archivos', 'Ya construido', 'Los archivos se guardan en el almacenamiento de Documentos de la empresa.'],
    ['Formato de la mina y versión firmada', 'Ya construido', 'El IPERC se genera con el formato de la mina y conserva la versión exacta con la que se firmó, para poder reimprimirla igual más adelante.'],
    ['Retención de registros', 'Por configurar', 'Se conversó un plazo de 20 años. Actualmente ese periodo todavía no está configurado y debe confirmarse antes de publicarlo como compromiso.'],
  ] as [string, string, string][],
}

export const perfiles = {
  etiqueta: '08 / Perfiles', titulo: 'Cada área participa desde', acento: 'su responsabilidad.',
  entrada: 'Los accesos se organizan por responsabilidad. Los perfiles de operación y SSOMA indicados aquí están por crear; el jefe de mantenimiento mantiene un alcance separado.',
  grupo: 'PERFILES Y ALCANCE',
  filas: [
    ['Conductor de mina', 'Por crear', 'Llena fatiga, checklist e IPERC y consulta su propia orden de trabajo.'],
    ['Líder de mina 1 y 2', 'Por crear', 'Firman fatiga y checklist, y aprueban el IPERC de su equipo.'],
    ['Supervisor SSOMA', 'Por crear', 'Da el visto bueno al IPERC, mantiene los formatos y consulta el resumen de todos.'],
    ['Jefe de mantenimiento', '', 'No accede a SSOMA: consulta únicamente las órdenes de trabajo que le corresponden.'],
  ] as [string, string, string][],
  nota: 'La distribución de tareas entre el ingeniero SSOMA y la asistencia administrativa todavía debe definirse para precisar las pantallas y permisos de cada perfil.',
}

export const evolucion = {
  etiqueta: '09 / Evolución del producto', titulo: 'Un ecosistema que puede crecer', acento: 'con tu operación.',
  entrada: 'Estas capacidades forman parte de la evolución prevista. Se muestran con transparencia y no se presentan como disponibles en la versión actual.', aria: 'Capacidades previstas',
  items: [
    ['POR CONSTRUIR', 'Fatiga y somnolencia', 'Formulario previo a la salida, completado por el conductor y firmado por el líder.'],
    ['POR CONSTRUIR', 'Centro SSOMA', 'Pendientes de firma, IPERC y checklists del día, y fallas abiertas según el alcance de cada perfil.'],
    ['POR CONSTRUIR', 'Fotografías en checklists', 'Asociar una foto a cada falla detectada en el checklist del vehículo.'],
    ['POR REDISEÑAR', 'IPERC continuo y firma móvil', 'Rediseñar la primera versión del IPERC y conectar el motor de firma del celular.'],
    ['POR CONSTRUIR', 'Resumen descargable', 'Mostrar a cada trabajador sus registros, a cada líder los de su equipo y al ingeniero SSOMA el resumen general.'],
    ['POR CONSTRUIR', 'PETS y PETAR', 'Procedimientos de trabajo seguro y de alto riesgo, con consulta y control de vigencia.'],
    ['POR CREAR', 'Perfiles de conductor, líderes y SSOMA', 'Configurar los permisos y el alcance de consulta para cada responsabilidad.'],
  ] as [string, string, string][],
}

export const preguntas = {
  etiqueta: '10 / Preguntas frecuentes', titulo: 'Alcance, firma y operación.',
  entrada: 'Información sobre lo que incluye SSOMA actualmente y las capacidades que requieren integración o construcción.',
  lista: [
    ['¿Qué alcance tiene SSOMA actualmente?', 'El alcance actual es la seguridad del trabajo. Salud —incluidos exámenes médicos—, medio ambiente e incidentes se incorporarán por empresa cuando se contraten.'],
    ['¿Se puede registrar información sin señal?', 'Sí. El celular guarda la información y la sincroniza cuando vuelve la conexión. Esta capacidad ya funciona.'],
    ['¿El sistema completa las respuestas del trabajador?', 'No. El sistema decide qué preguntas aparecen, pero nunca marca las respuestas. El trabajador registra sus propias respuestas.'],
    ['¿Cómo se firma el IPERC?', 'El motor de firma con huella o llave del celular ya existe, pero todavía falta conectarlo al IPERC. La integración se presenta como pendiente.'],
    ['¿Cuánto tiempo se conservará un IPERC firmado?', 'Se conversó un plazo de 20 años, pero aún no está configurado. El periodo definitivo debe confirmarse antes de presentarlo como una condición vigente.'],
    ['¿El mapa de riesgos ya está disponible?', 'La pestaña está contemplada a partir de la línea base anual del IPERC. El estado de implementación no está especificado en la información de alcance y debe confirmarse.'],
  ] as [string, string][],
}

export const cierre = {
  etiqueta: 'MINCORE ERP / ECOSISTEMA SSOMA', titulo: 'Integra la seguridad del personal a la gestión de tu operación.',
  texto: 'Conoce cómo SSOMA amplía Mincore ERP para acompañar los controles en campo, mantener la continuidad sin señal y organizar la información de seguridad de tu empresa.',
  boton: 'Solicitar una demo', correo: 'mailto:consultas@mincoreerp.com.pe?subject=Demo%20Mincore%20ERP%20-%20SSOMA',
}
