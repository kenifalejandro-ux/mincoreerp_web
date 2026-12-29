// src/contenido/ProveedoresSecciones.ts
// Textos de la página «Ecosistema de proveedores».

export const portada = {
  etiqueta: 'MINCORE ERP / NUESTROS PRODUCTOS / ECOSISTEMAS',
  titulo: 'Ecosistema de', acento: 'proveedores.',
  descripcion: 'Conecta las áreas de tu empresa con una gestión centralizada de proveedores: desde repuestos, combustible y lubricantes hasta servicios e insumos para la operación minera.',
  acciones: { principal: 'Conoce el ecosistema', secundaria: 'Solicita una demo' },
  nota: 'Una fuente compartida para todas tus áreas',
  imagen: { src: '/maqueta/8ee7a14a39-gestion-proveedores.webp', alt: 'Personal de logística revisa una entrega junto a un camión y suministros en una cantera de roca caliza.', pie: ['01 / ABASTECIMIENTO EN CAMPO', 'MINERÍA NO METÁLICA'] },
}

export const enlacesSubnav = [
  ['Ecosistema', 'que-resuelve'], ['Categorías', 'empresas'], ['Ciclo', 'recorrido'], ['Registro', 'flota'], ['Documentación', 'experiencia'],
  ['Gestión por áreas', 'ecosistema'], ['Qué puede anticipar', 'indicadores'], ['Beneficios', 'perfiles'], ['Próximamente', 'evolucion'], ['Alcance', 'faq'],
]

export const resuelve = {
  etiqueta: '01 / Qué es el ecosistema', titulo: 'Una fuente común para todos tus', acento: 'proveedores.',
  parrafos: [
    ['Es el punto común desde el que una empresa organiza, valida y da seguimiento a sus proveedores, sin importar qué área los necesite o qué suministren.'],
    ['El objetivo es que cada área trabaje con ', ['información confiable y compartida'], ' sobre sus proveedores, en lugar de mantener directorios, documentos y evaluaciones aislados.'],
  ] as (string | string[])[][],
  columnas: ['PROBLEMA QUE BUSCA RESOLVER', 'APORTE DEL ECOSISTEMA'],
  problemas: [
    { tema: 'INFORMACIÓN DISPERSA', problema: 'Proveedores repartidos entre hojas de cálculo, correos y archivos.', clave: 'FUENTE COMÚN', aporte: 'Organiza la información del proveedor en un punto compartido por las áreas que la necesitan.' },
    { tema: 'ESTADO DEL PROVEEDOR', problema: 'Falta de claridad sobre quién está habilitado y qué documentos faltan.', clave: 'REQUISITOS Y HOMOLOGACIÓN', aporte: 'Permite revisar requisitos, pendientes y estado de homologación.', negrita: 'Homologación: próximamente.' },
    { tema: 'CONSULTA ENTRE ÁREAS', problema: 'Cada equipo mantiene su propio directorio.', clave: 'DIRECTORIO TRANSVERSAL', aporte: 'Las áreas consultan una fuente común sin duplicar la información del proveedor.' },
    { tema: 'REVISIÓN DE REQUISITOS', problema: 'Compras realizadas sin una revisión consistente.', clave: 'CRITERIOS DEFINIDOS', aporte: 'Ayuda a ordenar los requisitos aplicables antes de seleccionar, comprar o contratar.' },
    { tema: 'VIGENCIA DOCUMENTAL', problema: 'Documentos o contratos cuya vigencia puede pasar inadvertida.', clave: 'CONTROL DOCUMENTAL', aporte: 'La gestión documental prevista permitirá consultar vigencias y señalar documentos faltantes, vencidos o próximos a vencer.', negrita: 'Próximamente.' },
    { tema: 'TRAZABILIDAD', problema: 'Poca claridad sobre quién registró, revisó o actualizó.', clave: 'HISTORIAL', aporte: 'El enfoque contempla conservar constancia de los cambios y revisiones relevantes.' },
    { tema: 'DESEMPEÑO', problema: 'Dificultad para comparar historial y desempeño de proveedores.', clave: 'EVALUACIÓN', aporte: 'Permite considerar precio, cumplimiento, calidad y experiencia previa para futuras decisiones.' },
  ],
}

export const categorias = {
  etiqueta: '02 / Categorías de suministro', titulo: 'Proveedores para cada frente de la operación.',
  entrada: 'El ecosistema puede abarcar proveedores de distintas categorías. Cada área consulta información compartida, sin importar qué necesite o qué suministre el proveedor.',
  items: [
    { tema: '01 / MANTENIMIENTO', titulo: 'Repuestos, equipos e insumos de mantenimiento.', texto: 'Proveedores que abastecen piezas, equipos e insumos necesarios para el mantenimiento.', detalle: 'REPUESTOS · EQUIPOS · INSUMOS' },
    { tema: '02 / ABASTECIMIENTO', titulo: 'Combustible, lubricantes y otros consumibles operativos.', texto: 'Proveedores de productos para abastecer las necesidades cotidianas de la operación.', detalle: 'COMBUSTIBLE · LUBRICANTES · CONSUMIBLES' },
    { tema: '03 / SEGURIDAD Y SERVICIOS', titulo: 'Seguridad, protección personal y servicios especializados.', texto: 'Proveedores de equipos de protección personal y servicios especializados.', detalle: 'SEGURIDAD · PROTECCIÓN · SERVICIOS' },
    { tema: '04 / PRODUCCIÓN Y MINA', titulo: 'Materiales para producción y operación de la mina.', texto: 'Materiales que acompañan los procesos productivos y las actividades de operación minera.', detalle: 'MATERIALES · PRODUCCIÓN · OPERACIÓN' },
    { tema: '05 / SERVICIOS GENERALES', titulo: 'Oficina, tecnología, transporte y servicios generales.', texto: 'Proveedores que respaldan las necesidades administrativas y de soporte de la empresa.', detalle: 'OFICINA · TECNOLOGÍA · TRANSPORTE' },
  ],
}

export type PasoProveedor = {
  id: string; etiqueta: string; titulo: string; entrada: string; puntos: string[][]
  preguntasEtiqueta?: string; preguntas?: string[]; estado?: string[]
}

export const recorrido = {
  etiqueta: '03 / Cómo funciona', titulo: 'Del registro a la mejora continua.',
  entrada: 'El ciclo completo conecta la información del proveedor con la selección, el seguimiento de lo recibido y la evaluación para futuras decisiones.',
  cicloAria: 'Ciclo del proveedor en siete etapas',
  ciclo: [['01', 'Registro', 'Ficha única'], ['02', 'Documentación', 'Requisitos'], ['03', 'Homologación', 'Revisión'], ['04', 'Selección', 'Por necesidad'], ['05', 'Compra o contratación', 'Condiciones'], ['06', 'Recepción', 'Lo recibido'], ['07', 'Evaluación y renovación', 'Mejora continua']],
  nota: 'Gestión documental y homologación se muestran como capacidades previstas: próximamente.',
  verEjemplo: 'Ver ejemplo ilustrativo',
  pasos: [
    { id: 'flota', etiqueta: '01 / Registro', titulo: 'Cada proveedor parte de una ficha única.', entrada: 'El registro crea una ficha con identificación legal, contactos, categorías de suministro, sedes y condiciones comerciales. Así, el proveedor cuenta con un punto común de consulta para las áreas que lo necesiten.',
      puntos: [['Identificación legal y contactos.', 'Información básica para identificar al proveedor.'], ['Categorías de suministro.', 'Qué productos o servicios ofrece.'], ['Sedes y condiciones comerciales.', 'Datos reunidos en una ficha única.']] },
    { id: 'checklists', etiqueta: '02 / Documentación y homologación', titulo: 'Revisar los requisitos según lo que suministra.', entrada: 'Los documentos exigibles dependen de la categoría y del trabajo. No necesariamente se pide lo mismo a un proveedor de oficina que a un contratista que ingresará a las instalaciones.',
      puntos: [['Documentación.', 'Legal y tributaria; licencias, certificaciones y acreditaciones aplicables.'], ['Contratos y seguridad.', 'Acuerdos, condiciones comerciales, seguros y documentos de seguridad según el servicio.'], ['Homologación.', 'Revisar requisitos, pendientes, aprobación y fecha de nueva evaluación.']],
      preguntasEtiqueta: 'La revisión puede responder:',
      preguntas: ['¿La documentación requerida está completa y vigente?', '¿El proveedor está aprobado para esta categoría o servicio?', '¿Qué requisitos quedan pendientes antes de contratarlo?', '¿Quién revisó y aprobó la información?', '¿Cuándo corresponde volver a evaluarlo?'],
      estado: ['Gestión documental y homologación: ', 'Próximamente', ' en el sistema.'] },
    { id: 'ordenes', etiqueta: '03 / Gestión por áreas y selección', titulo: 'Cada área consulta proveedores adecuados a su necesidad.', entrada: 'Las áreas consultan el directorio común según el producto o servicio que necesitan. Esto evita mantener listas aisladas y ayuda a aplicar criterios consistentes antes de seleccionar a un proveedor.',
      puntos: [['Mantenimiento.', 'Consulta proveedores de repuestos, equipos e insumos.'], ['Operaciones y abastecimiento.', 'Consultan proveedores relacionados con consumibles, materiales y servicios de operación.'], ['Administración y otras áreas.', 'Acceden a la información compartida que corresponda a su necesidad.']] },
    { id: 'preventivo', etiqueta: '04 / Seguimiento, evaluación y renovación', titulo: 'La relación continúa después de seleccionar.', entrada: 'El seguimiento permite registrar qué se solicitó, a quién, en qué condiciones y qué se recibió o ejecutó. Después, la empresa revisa el cumplimiento, la calidad, los tiempos, la documentación y el desempeño para futuras decisiones.',
      puntos: [['Compra o contratación y recepción.', 'Dejar constancia de lo solicitado y lo recibido o ejecutado.'], ['Evaluación.', 'Revisar cumplimiento, calidad, tiempos y documentación.'], ['Renovación y actualización.', 'Revisar documentos, contratos, condiciones y estado del proveedor.']] },
  ],
}

export const documental = {
  etiqueta: '04 / Gestión documental', titulo: 'Más que guardar archivos:', acento: 'controlar la información.',
  entrada: ['Centralizar documentos permite clasificarlos, relacionarlos con el proveedor y el requisito correspondiente, controlar su vigencia, consultar su estado y conservar el historial de actualizaciones. Esta capacidad figura como ', 'Próximamente', '.'],
  visual: {
    aria: 'Representación conceptual de la gestión documental de proveedores', aviso: 'Concepto ilustrativo', titulo: 'Documentos', proximo: 'Próximamente', pestanas: ['Resumen', 'Compras', 'Documentos', 'Contratos'],
    lineas: [['Documentación legal y tributaria', 'Vigente', 'ok'], ['Licencias y certificaciones', 'Por vencer', 'alerta'], ['Contratos y acuerdos', 'Vigente', 'ok'], ['Seguros y seguridad', 'Vencido', 'mal'], ['Calidad y ficha técnica', 'Faltante', 'neutro']],
    seguimiento: [['Faltantes', '1', 'neutro'], ['Vencidos', '1', 'mal'], ['Por vencer', '1', 'alerta']],
    nota: ['DOCUMENTOS / PROVEEDOR / REQUISITO', 'Los documentos exigibles dependen de la categoría y del trabajo. No se pide lo mismo a todos los proveedores.'],
  },
  filas: [
    { indice: '01 / DOCUMENTOS ASOCIADOS', titulo: 'Reunir los documentos según el tipo de proveedor.', texto: 'Puede incluir documentación legal y tributaria; licencias, certificaciones y acreditaciones aplicables; contratos, acuerdos y condiciones comerciales; seguros y documentos de seguridad; certificados de calidad y documentación técnica de productos.', pie: 'CLASIFICACIÓN SEGÚN CATEGORÍA Y TRABAJO' },
    { indice: '02 / VIGENCIA E HISTORIAL', titulo: 'Consultar el estado de cada requisito.', texto: 'La utilidad no es solo almacenar: es identificar a qué proveedor y requisito corresponde cada documento, controlar su vigencia y conservar un historial de actualizaciones. Puede señalar documentos faltantes, vencidos o próximos a vencer.', pie: 'PRÓXIMAMENTE · CAPACIDAD PREVISTA' },
    { indice: '03 / REQUISITOS APLICABLES', titulo: 'Exigir lo que corresponde a cada categoría y servicio.', texto: 'Los documentos exigibles dependen de la categoría y del trabajo. Un proveedor de oficina no necesariamente necesita los mismos documentos que un contratista que ingresará a las instalaciones.', pie: 'REQUISITOS DEFINIDOS POR LA EMPRESA' },
  ],
  pantallas: {
    tipos: { cabecera: ['Tipos de documento', 'Catálogo'], filas: [['escudo', 'Legal y tributaria'], ['checklist', 'Licencias y certificaciones'], ['documento', 'Contratos y acuerdos'], ['casco', 'Seguros y seguridad'], ['medidor', 'Calidad y ficha técnica']], pie: ['Según categoría y trabajo', 'Próximamente'] },
    estados: { cabecera: ['Control documental', 'Próximamente'], filas: [['Documento faltante', 'Señal para revisión', 'Faltante', 'neutro'], ['Próximo a vencer', 'Atención anticipada', 'Por vencer', 'alerta'], ['Documento vencido', 'Revisión requerida', 'Vencido', 'mal']], pie: ['Historial de actualizaciones', 'Previsto'] },
    requisitos: { cabecera: ['Requisitos por tipo', 'Vista conceptual'], tarjetas: [['Proveedor de oficina', 'Servicio administrativo', ['Legal y tributaria', 'Condiciones comerciales']], ['Contratista en planta', 'Ingresa a las instalaciones', ['Legal y tributaria', 'Seguros', 'Seguridad', 'Licencias']]] as [string, string, string[]][], pie: ['No todos los proveedores son iguales', 'Próximamente'] },
  },
}

export const ecosistema = {
  etiqueta: '05 / Ecosistema y componentes', titulo: 'Una gestión transversal, con información compartida.',
  parrafos: ['El directorio común permite que distintas áreas consulten a los proveedores que responden a sus necesidades, sin mantener registros aislados.', 'El ciclo comprende registro, documentación, homologación, selección, compra o contratación, recepción, evaluación y renovación.'],
  origen: { simbolo: 'P', etiqueta: 'ECOSISTEMA PRINCIPAL', titulo: 'Gestión de proveedores', texto: 'Organiza la información común sobre quienes abastecen productos y servicios a la empresa.' },
  componentesTitulo: 'Componentes del ecosistema',
  componentes: [
    ['Registro y ficha única', 'Identificación legal, contactos, categorías de suministro, sedes y condiciones comerciales.', 'DIRECTORIO TRANSVERSAL', false],
    ['Gestión documental', 'Clasificación por proveedor y requisito, control de vigencia, estado e historial de actualizaciones.', 'PRÓXIMAMENTE', true],
    ['Homologación', 'Revisión de requisitos y determinación de si el proveedor puede operar, debe completar requisitos o requiere nueva revisión.', 'PRÓXIMAMENTE', true],
    ['Gestión por áreas', 'Consulta de proveedores adecuados a las necesidades de mantenimiento, operaciones, abastecimiento, administración u otras áreas.', 'CONSULTA COMPARTIDA', false],
    ['Seguimiento y evaluación', 'Registro de lo solicitado, las condiciones, lo recibido o ejecutado y la revisión del desempeño.', 'CICLO DE GESTIÓN', false],
    ['Renovación y actualización', 'Revisión de documentos, contratos, condiciones y estado del proveedor.', 'CONTINUIDAD', false],
  ] as [string, string, string, boolean][],
  areasTitulo: 'Áreas que consultan el directorio',
  areas: [
    ['Mantenimiento', 'Consulta proveedores según repuestos, equipos e insumos que necesita.'], ['Operaciones', 'Consulta proveedores para consumibles, materiales y servicios operativos.'],
    ['Abastecimiento', 'Consulta la información compartida para atender necesidades de suministro.'], ['Administración y otras áreas', 'Acceden a la misma fuente de información cuando la necesitan.'],
  ] as [string, string][],
  area: 'ÁREA USUARIA',
  panel: {
    resumen: 'Ver panel conceptual del ecosistema', cabecera: 'Centro de gestión', bandera: 'Vista ilustrativa',
    intro: ['Una ficha común para distintas áreas.', 'Fuente compartida'],
    menu: [['panel', 'Centro de gestión'], ['personas', 'Directorio'], ['caja', 'Comercial'], ['documento', 'Documentos'], ['reloj', 'Historial']],
    kpis: [['Registro', 'Ficha única', 'Identificación, contactos y sedes', false], ['Documentos', 'Próximamente', 'Clasificación, vigencia e historial', true], ['Homologación', 'Próximamente', 'Requisitos, revisión y aprobación', true]] as [string, string, string, boolean][],
    categorias: ['Categorías de suministro', '5 categorías', ['Repuestos, equipos e insumos de mantenimiento', 'Combustible, lubricantes y consumibles', 'Seguridad, protección personal y servicios', 'Materiales para producción y operación minera', 'Oficina, tecnología, transporte y servicios generales']],
    ciclo: ['Ciclo del proveedor', '7 etapas', 'Gestión documental y homologación: próximas capacidades.'],
    pie: ['Mantenimiento, operaciones, abastecimiento y administración', 'Mincore ERP'],
  },
}

export const indicadores = {
  etiqueta: '06 / Seguimiento y alertas', titulo: 'Anticipar con información y reglas claras.',
  entrada: 'Como objetivo del ecosistema, el seguimiento puede ayudar a advertir situaciones que requieren revisión. Las alertas se basan en datos y reglas definidos por la empresa, no en predicciones de inteligencia artificial.',
  items: [
    ['VIGENCIA DOCUMENTAL', 'Documentos y contratos próximos a vencer.', 'Advertir con tiempo sobre documentos o contratos cuya vigencia requiere atención.', 'REVISIÓN'],
    ['HOMOLOGACIÓN', 'Requisitos pendientes.', 'Identificar proveedores con requisitos de homologación pendientes.', 'PENDIENTES'],
    ['EVALUACIÓN', 'Evaluaciones y renovaciones por realizar.', 'Señalar cuándo corresponde volver a evaluar o actualizar la relación con un proveedor.', 'SEGUIMIENTO'],
    ['CUMPLIMIENTO', 'Incumplimientos y entregas tardías.', 'Advertir problemas recurrentes relacionados con el cumplimiento, los tiempos o la entrega.', 'REVISIÓN'],
    ['CONDICIONES COMERCIALES', 'Cambios en precios y condiciones.', 'Dar visibilidad a cambios relevantes para futuras decisiones.', 'COMPARACIÓN'],
  ] as [string, string, string, string][],
  nota: ['Alcance de las alertas.', 'Se describen como seguimiento y alertas basados en datos y reglas definidos por la empresa. No se presentan como predicción con inteligencia artificial.'],
  secundarios: ['Vigencias', 'Requisitos', 'Evaluaciones', 'Condiciones'],
}

export const beneficios = {
  etiqueta: '07 / Beneficios para el cliente', titulo: 'Más visibilidad para tus áreas. Más control para la operación.',
  entrada: 'Una fuente compartida permite organizar la relación con proveedores, reducir la búsqueda repetida de información y tomar decisiones con mejor contexto.',
  grupo: 'VALOR PARA LA EMPRESA',
  filas: [
    ['Una visión compartida', 'Las áreas consultan la misma información del proveedor.'], ['Más control', 'Se conocen estados, requisitos y pendientes.'], ['Menos reprocesos', 'Se reduce la búsqueda repetida de datos y documentos.'],
    ['Mejor preparación', 'Los vencimientos y revisiones pueden atenderse antes de que interrumpan la operación.'], ['Decisiones más informadas', 'Se puede considerar precio, cumplimiento, calidad y experiencia previa.'],
    ['Trazabilidad', 'Queda constancia de los cambios y revisiones relevantes.'], ['Crecimiento ordenado', 'Se pueden incorporar categorías y áreas sin duplicar directorios.'],
  ] as [string, string][],
}

export const evolucion = {
  etiqueta: '08 / Estado de las capacidades', titulo: 'Lo previsto para el ecosistema.',
  entrada: 'El contenido presenta estas capacidades como parte de la propuesta. La gestión documental figura como «Próximamente» y la homologación está prevista, pero aún no implementada.',
  aria: 'Capacidades previstas',
  items: [
    ['PRÓXIMAMENTE', 'Gestión documental', 'Centralizar documentos asociados a cada proveedor; clasificarlos por proveedor y requisito; controlar su vigencia, consultar su estado y conservar un historial de actualizaciones. También puede señalar documentos faltantes, vencidos o próximos a vencer.'],
    ['PREVISTA · NO IMPLEMENTADA', 'Homologación de proveedores', 'Revisar si el proveedor cumple los requisitos definidos por la empresa antes de habilitarlo para una compra, contratación o trabajo determinado; identificar pendientes, responsables de revisión y cuándo corresponde reevaluar.'],
  ] as [string, string, string][],
}

export const preguntas = {
  etiqueta: '09 / Preguntas frecuentes', titulo: 'Alcance y funcionamiento.',
  entrada: 'Respuestas sobre el directorio compartido, los documentos, la homologación y el seguimiento de proveedores.',
  lista: [
    ['¿Qué es el ecosistema de proveedores?', 'Es el punto común desde el que una empresa organiza, valida y da seguimiento a sus proveedores, sin importar qué área los necesite o qué suministren. Su objetivo es que las áreas trabajen con información confiable y compartida.'],
    ['¿Registrar un proveedor es lo mismo que homologarlo?', 'No. La ficha identifica al proveedor. La homologación verifica si cumple los requisitos aplicables para una categoría, compra, contratación o trabajo determinado. La homologación está prevista, pero aún no implementada.'],
    ['¿Todos los proveedores deben presentar los mismos documentos?', 'No necesariamente. Los documentos exigibles dependen de la categoría y del trabajo. No se pide lo mismo a un proveedor de oficina que a un contratista que ingresará a las instalaciones.'],
    ['¿Qué aporta la gestión documental?', 'Permitiría clasificar cada documento, identificar a qué proveedor y requisito corresponde, controlar su vigencia, consultar su estado y conservar un historial de actualizaciones. El código actual marca esta gestión como «Próximamente».'],
    ['¿Qué puede anticipar el ecosistema?', 'Como objetivo, puede ayudar a advertir documentos y contratos próximos a vencer, requisitos de homologación pendientes, evaluaciones o renovaciones por realizar, incumplimientos, entregas tardías, problemas recurrentes y cambios relevantes en precios y condiciones comerciales.'],
    ['¿Utiliza inteligencia artificial para predecir problemas?', 'El alcance descrito es seguimiento y alertas basados en datos y reglas definidos por la empresa. No debe presentarse como predicción con inteligencia artificial, salvo que esa capacidad se implemente y valide expresamente.'],
  ] as [string, string][],
}

export const cierre = {
  etiqueta: 'MINCORE ERP / ECOSISTEMA DE PROVEEDORES', titulo: 'Un solo ecosistema para todos tus proveedores.',
  texto: 'Organiza la información, controla requisitos y documentación, y construye un proceso claro para registrar, homologar y evaluar a quienes abastecen a tu empresa. Más visibilidad para tus áreas. Más control para tu operación. Mejores decisiones en cada relación comercial.',
  boton: 'Solicita una demo', correo: 'mailto:consultas@mincoreerp.com.pe?subject=Demo%20Mincore%20ERP%20-%20Ecosistema%20de%20Proveedores',
}

/** Proveedor ficticio de las pantallas de ejemplo. */
export const proveedorEjemplo = { siglas: 'SE', nombre: 'Suministros Ejemplo S.A.C.', estado: 'Activo', datos: 'PRV-014 · RUC 20000000001 · Repuestos', ciudad: 'Trujillo, Perú · Abastece a: planta y ruta' }

export const tableros = {
  ficha: {
    cabecera: ['Ficha del proveedor', 'Datos ilustrativos'], pie: ['Una ficha compartida por las áreas', 'Ver ficha completa'],
    pestanas: ['Resumen', 'Datos generales', 'Contactos', 'Cuentas', 'Comercial', 'Compras', 'Historial'],
    celdas: [['edificio', 'Identificación legal', 'RUC y razón social', 'Dirección y datos generales'], ['personas', 'Contactos', '2 personas de contacto', 'Ventas y despacho'], ['caja', 'Qué abastece', 'Repuestos y lubricantes', '14 productos con precio'], ['pin', 'Sedes', '2 lugares registrados', 'Planta y almacén'], ['documento', 'Condiciones comerciales', 'Crédito a 30 días', 'Precios en soles (S/)'], ['reloj', 'Última compra', '12 dic', 'Recibida completa']],
  },
  requisitos: {
    cabecera: ['Requisitos del proveedor', 'Concepto ilustrativo'], pie: ['Clasificar, controlar vigencia e historial', 'Próximamente'],
    pestanas: ['Documentos', 'Homologación'],
    filas: [['Documentación legal y tributaria', 'Identificación y requisitos aplicables', 'Requisito', true], ['Licencias y certificaciones', 'Acreditaciones según categoría', 'Requisito', true], ['Contratos y condiciones comerciales', 'Acuerdos asociados al proveedor', 'Requisito', true], ['Seguros y seguridad', 'Según el servicio o trabajo', 'Según caso', false], ['Certificados de calidad y fichas técnicas', 'Cuando corresponda al producto', 'Según caso', false]] as [string, string, string, boolean][],
    flujo: 'Flujo previsto', proximo: 'Próximamente', pasos: ['Revisar', 'Completar', 'Aprobar', 'Reevaluar'],
  },
  consulta: {
    cabecera: ['Directorio de proveedores', 'Datos ilustrativos'], pie: ['Todas las áreas consultan el mismo directorio', '4 proveedores'],
    areas: [['llave', 'Mantenimiento'], ['camion', 'Operaciones'], ['caja', 'Abastecimiento'], ['edificio', 'Administración']], buscar: 'Buscar por nombre, código o RUC',
    columnas: ['Proveedor', 'Tipo', 'Precio vigente', 'Lugar', 'Estado'],
    filas: [['SE', 'Suministros Ejemplo', 'Repuestos', 'S/ 185,00', 'Trujillo', 'Activo'], ['CE', 'Combustibles Ejemplo', 'Combustible', 'S/ 15,20', 'Lima', 'Activo'], ['UE', 'Ureas Ejemplo', 'Urea', 'S/ 3,40', 'Trujillo', 'Activo'], ['LE', 'Lubricantes Ejemplo', 'Lubricantes', 'Sin precio', 'Chimbote', 'Inactivo']],
    extra: 'Otras áreas pueden consultar proveedores adecuados a su necesidad.',
  },
  seguimiento: {
    cabecera: ['Compras y recepciones', 'Vista conceptual'], pie: ['Selección, compra, recepción y evaluación', 'Seguimiento'],
    tarjetas: [
      { titulo: 'Qué se solicitó', estado: 'Compra', listo: false, filas: [['Producto', 'Combustible'], ['Cantidad', '3 000 gal'], ['Precio', 'S/ 15,20 por gal']] },
      { titulo: 'Qué se recibió', estado: 'Recibida', listo: true, filas: [['Recepción', '12 dic, 09:40'], ['Cantidad', '2 985 gal'], ['Diferencia', '−15 gal']] },
    ],
    evaluacion: 'Evaluación y desempeño', proximo: 'Próximamente', criterios: [['Cumplimiento', 90], ['Calidad', 85], ['Tiempos', 70], ['Documentación', 60], ['Desempeño', 82], ['Precio', 75]] as [string, number][],
    renovacion: ['Actualización y renovación:', 'documentos, contratos, condiciones y estado.'],
  },
}
