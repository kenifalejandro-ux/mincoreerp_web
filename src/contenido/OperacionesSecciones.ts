// src/contenido/OperacionesSecciones.ts
// Textos de las secciones propias de la página Operaciones (la portada, la introducción,
// las preguntas y el cierre siguen en ./Operaciones.ts).

export const portada = {
  acciones: { principal: 'Conocer Operaciones', secundaria: 'Explorar el sistema' },
  nota: 'Unidades · viajes · combustible · urea · control gerencial',
  consola: {
    etiqueta: 'Vista ilustrativa',
    cifras: [
      { texto: 'Flota activa', valor: '24', unidad: 'unidades' },
      { texto: 'Viajes en curso', valor: '8', unidad: 'viajes' },
      { texto: 'Vales del día', valor: '16', unidad: 'registros' },
    ],
    titulo: 'Centro de operaciones',
    menu: [['camion', 'Unidades'], ['ruta', 'Viajes'], ['surtidor', 'Combustible'], ['gota', 'Urea'], ['tv', 'Control TV']],
    ruta: { etiqueta: 'Viaje VJ-042', titulo: 'Cantera → Planta', estado: 'VOL-12 · En curso' },
    despacho: { texto: 'Último despacho', vale: 'Vale 0184', cantidad: '35 gal', estado: 'Registrado' },
    pie: ['Control TV', ' · solo lectura', 'Posición estimada · no GPS'],
  },
}

export const editorial = {
  etiqueta: 'El ecosistema / Mincore ERP',
  titulo: 'Lo que pasa en campo',
  acento: 'queda registrado.',
  entrada:
    'Una unidad sale, se abastece y entrega su carga. Operaciones conecta esos registros para que la oficina y el campo consulten el mismo historial, sin depender de cuadernos de vales, planillas dispersas ni llamadas.',
  enlace: 'Ver el recorrido en el ERP',
  figura: { etiqueta: 'FIG. 01 / FLUJO OPERATIVO', titulo: 'De la cantera a la oficina', nota: 'Empieza con el módulo que necesitas. Los cuatro pueden funcionar por separado.' },
  indice: [
    { numero: '01', texto: 'Registro de unidades', ancla: 'unidades' },
    { numero: '02', texto: 'Viajes', ancla: 'viajes' },
    { numero: '03', texto: 'Combustible y urea', ancla: 'combustible' },
    { numero: '04', texto: 'Control TV', ancla: 'control-tv' },
  ],
}

export type Paso = {
  id: string
  numero: string
  etiqueta: string
  titulo: string
  acento: string
  entrada: string
  claves: { negrita: string; texto: string }[]
  detalles: { titulo: string; parrafos: string[] }[]
  nota?: { negrita: string; texto: string }
}

export const pasos: Paso[] = [
  {
    id: 'unidades', numero: '01', etiqueta: '01 / Registro de unidades', titulo: 'Cada unidad,', acento: 'con su historial.',
    entrada: 'Consulta la ficha de camionetas, volquetes, excavadoras y cargadores, con su conductor vigente, ruta y lecturas por fecha. Cuando cambia una asignación, la anterior se cierra con su motivo: el historial no se reescribe.',
    claves: [
      { negrita: 'Ficha y medidores.', texto: 'Placa o código, tipo, marca, modelo, capacidad de tanque, grifo, odómetro (km) u horómetro (h).' },
      { negrita: 'Lecturas protegidas.', texto: 'El medidor no puede retroceder. Si hubo un error, anula la lectura con motivo y registra la correcta.' },
      { negrita: 'Disponible sin señal.', texto: 'Alta de la unidad y registro de lecturas.' },
    ],
    detalles: [{ titulo: 'Estados y gestión de flota', parrafos: [
      'La unidad figura Activa si tiene conductor vigente e Inactiva si fue dada de baja. Carretas y bombonas no requieren conductor. También puedes consultar el resumen de flota, mover una unidad de grifo y exportar a Excel.',
      'La vista mide cuántas unidades están activas, kilómetros u horas registradas y quién maneja cada una.',
    ] }],
  },
  {
    id: 'viajes', numero: '02', etiqueta: '02 / Viajes', titulo: 'Cada viaje deja registro,', acento: 'tramo por tramo.',
    entrada: 'La oficina programa la unidad, al conductor titular y, si aplica, su relevo. Desde «Mi viaje», el conductor confirma, inicia y cierra el recorrido, aun cuando parte del trayecto no tenga señal.',
    claves: [
      { negrita: 'Hasta 10 paradas.', texto: 'Desde origen y destino hasta recorridos de ida y vuelta o con varios puntos.' },
      { negrita: 'Marcas desde el celular.', texto: 'Llegada, salida, descanso y detención con su motivo. En un relevo, el conductor saliente registra el medidor y el entrante acepta.' },
      { negrita: 'Alertas a la oficina.', texto: 'Viaje demorado, detenido o creado por el conductor.' },
    ],
    detalles: [
      { titulo: 'Programación, estados y trabajo sin señal', parrafos: [
        'Se usa la unidad del registro o se escribe la placa. Los lugares pueden ser mina, ciudad, abastecimiento u otro tipo definido por la empresa. Sin hora de salida, el viaje queda Programado; al iniciarlo, el servidor fija la hora.',
        'Estados: Programado → En curso → Cerrado; también puede quedar Anulado. El conductor puede crear un viaje propio y la oficina recibe un aviso. Las marcas sin señal se encolan en el celular y se envían al recuperar conexión.',
      ] },
      { titulo: 'Cómo calcula una demora', parrafos: [
        'El tiempo esperado es la mediana de los viajes cerrados del mismo tramo y tipo de unidad. Se avisa al superar ese tiempo más el mayor de estos dos valores: 30 minutos o el 15 % del tiempo esperado.',
        'Las detenciones por avería, accidente, huaico, bloqueo, tráfico u otro motivo se descuentan del tramo y no cuentan como retraso del conductor. Dormir y comer son descansos y sí cuentan como tiempo de viaje.',
      ] },
      { titulo: 'Consumo y rendimiento por recorrido', parrafos: [
        'Consulta el ranking de cuánto cargó cada viaje y cómo rindió frente al promedio de su ruta. Cada carga se asigna a un tramo según la hora del registro.',
      ] },
    ],
  },
  {
    id: 'combustible', numero: '03', etiqueta: '03 / Combustible y urea', titulo: 'Del tanque a la unidad,', acento: 'cada galón deja rastro.',
    entrada: 'Vincula cada despacho a su vale, a la unidad y al medidor del surtidor. Compara lo que debería haber en el tanque con lo que mide el grifero y conserva las diferencias para revisión.',
    claves: [
      { negrita: 'Bloquea errores de registro:', texto: 'un vale duplicado o una cantidad que no coincide con la lectura del medidor.' },
      { negrita: 'Registra y avisa:', texto: 'sobredespacho, huecos de serie, vales fuera de orden, horómetro que no cuadra con el anterior y despacho tardío.' },
      { negrita: 'Conserva evidencia:', texto: 'un vale roto se anula con motivo y su número queda rendido, sin generar alerta.' },
    ],
    detalles: [
      { titulo: 'Tanques, surtidores y despacho', parrafos: [
        'Compara la medición con varilla y el saldo teórico del kardex. Las alertas cubren un mínimo en litros, falta de medición o vigilancia, y alteración o reemplazo de precintos numerados. Cada surtidor tiene totalizador y calibración.',
        'El grifero registra número y serie del vale, unidad, cantidad y medidor del surtidor. Puede hacerlo sin señal.',
      ] },
      { titulo: 'Cisternas, tanquetas y compra en ruta', parrafos: [
        'Registra nivel y antigüedad de lo que queda en la cisterna del proveedor y su reparto al tanque, a tanquetas, directo a unidades o a devolución. Si lo recibido difiere de lo esperado, se avisa.',
        'Las tanquetas de 280 galones tienen código propio, no usan varilla y pueden recibir lo que no cabe en el tanque. Cuando salen a ruta, se cuadra cuánto salió y cuánto volvió.',
        'La compra en ruta registra proveedor, unidad y viaje, con boleta o factura de combustible, urea o ambos. Si falta la foto del comprobante, queda una alerta.',
      ] },
      { titulo: 'Urea, precios y sugerencias de topes', parrafos: [
        'El stock de urea se calcula al momento: entradas menos salidas. El conteo físico alerta diferencias sin corregir el saldo. La empresa configura el litraje de bolsas, cajas o baldes.',
        'Hay alertas de stock mínimo y máximo; la de máximo se dispara al registrar una entrada que supera el techo. También hay tope diario y control de proporción urea/diésel por unidad.',
        'Una sola tabla reúne precios de tanque (venta interna) o de proveedor (compra en ruta y urea). El catálogo de proveedores pertenece a otro ecosistema.',
        'El ERP propone topes diarios con datos de los últimos 90 días (promedio más dos desvíos, con al menos 10 días con movimiento). La persona decide si los aplica.',
      ] },
      { titulo: 'Conciliación, auditoría y alertas', parrafos: [
        'En un período abierto, los avisos se calculan en pantalla sin guardarse. Al cierre, lo no explicado queda como hallazgo permanente; un vale tardío se marca como tal y no modifica el cierre.',
        'Histórico ofrece cinco vistas. Auditoría descarga tres reportes por rango de fechas: controles, segregación de funciones y consumo por equipo. La bitácora registra quién cambió qué.',
        'Las alertas se leen y resuelven desde la bandeja, se notifican en la barra superior y, si son críticas, por correo. Hay unos 48 tipos de combustible y urea y 3 de viajes: demorado, detenido y creado por el conductor.',
      ] },
    ],
  },
  {
    id: 'control-tv', numero: '04', etiqueta: '04 / Control TV', titulo: 'Una pantalla para', acento: 'decidir qué revisar.',
    entrada: 'La gerencia consulta el estado de la flota en una sola vista. Si la empresa tiene Combustible y Urea, ve también esos datos junto a los viajes.',
    claves: [
      { negrita: 'Mapa del Perú.', texto: 'Una marca por unidad, coloreada por su estado: en ruta, retornando, en parada, descansando o detenida.' },
      { negrita: 'Detalle por unidad.', texto: 'Mapa, viaje actual, conductor, consumo y alertas abiertas.' },
      { negrita: 'Solo lectura.', texto: 'Requiere permiso propio y se actualiza cada minuto, y al instante cuando algo cambia.' },
    ],
    detalles: [],
    nota: { negrita: 'No es GPS en tiempo real.', texto: 'La posición se estima según las marcas del viaje.' },
  },
]

export const tableros = {
  unidades: {
    demo: 'Datos de ejemplo', etiqueta: 'Registro de unidades', titulo: 'VOL-12 · Volquete', estado: 'Activo',
    campos: [['usuario', 'Maneja ahora', 'Luis Ramos'], ['ruta', 'Rutas habituales', 'Cantera → Planta'], ['surtidor', 'Tanque', '100 gal'], ['pin', 'Grifo', 'Cantera norte']],
    grafico: { etiqueta: 'Lecturas del medidor', valor: '81 460', unidad: 'km', clave: 'Odómetro', fechas: ['14 nov', '15 nov', '16 nov', '17 nov'] },
    historial: { titulo: 'Historial de conductor', filas: [['LR', 'Luis Ramos', 'Desde el 17 nov · relevo registrado', 'Maneja ahora'], ['PS', 'Pedro Soto', '02 nov – 17 nov', 'Antes']] },
  },
  viajes: {
    demo: 'Datos de ejemplo', etiqueta: 'Viaje VJ-042', titulo: 'Cantera → Planta', estado: 'En curso',
    tarjeta: { conductor: 'Luis Ramos', unidad: 'VOL-12', salio: 'Salió 17 nov, 07:10', llega: 'Llega aprox. 11:20' },
    paradas: ['Cantera', 'Grifo norte', 'Planta'], avance: 62,
    movimientos: 'Movimientos del viaje',
    eventos: [
      { hora: '07:10', icono: 'flecha', titulo: 'Salida de Cantera', detalle: 'Marca registrada desde «Mi viaje»' },
      { hora: '08:40', icono: 'surtidor', titulo: '35,0 gal de combustible', detalle: 'Grifo norte · vale 0184' },
      { hora: '09:50', icono: 'alerta', titulo: 'Detención · Avería', detalle: '40 min descontados del tramo' },
    ],
    aviso: 'Las marcas se sincronizan al volver la señal.',
  },
  combustible: {
    demo: 'Datos de ejemplo', etiqueta: 'Grifo Cantera norte', titulo: 'Balance del tanque', estado: 'Período abierto',
    saldos: [{ texto: 'Saldo teórico', valor: '4 850', llenado: 81 }, { texto: 'Medido con varilla', valor: '4 810', llenado: 80 }],
    diferencia: { texto: 'Diferencia por revisar', valor: '−40 L' },
    tabla: { aria: 'Últimos movimientos del tanque', columnas: ['Movimiento', 'Cantidad', 'Control'], filas: [
      ['Vale 0184', '35 gal', 'Registrado', false], ['Vale 0183', '—', 'Hueco de serie', true], ['Recepción C-07', '1 200 L', 'Registrada', false],
    ] as [string, string, string, boolean][] },
  },
  tv: {
    demo: 'Datos de ejemplo', etiqueta: 'Control TV', titulo: 'Estado de la flota', estado: 'Solo lectura', mapa: 'Perú · posición estimada',
    estados: [['En ruta', '4', '#38bdf8'], ['Retornando', '1', '#2dd4bf'], ['En parada', '1', '#a78bfa'], ['Descansando', '1', '#fbbf24'], ['Detenidas', '1', '#ef4444']],
    foco: { unidad: 'VOL-12', detalle: 'VJ-042 · Luis Ramos · 35 gal', alerta: '1 alerta abierta' },
  },
}

export const sinSenal = {
  etiquetaEscena: 'FIG. 02 / REGISTRO MÓVIL', pestanas: ['Mi viaje', 'Historial'],
  senal: 'Sin señal: ves lo último guardado en el celular.', ahora: ['Ahora: ', 'rumbo a Planta', ' · luego terminar viaje'],
  viaje: { conductor: 'Luis Ramos', unidad: 'VOL-12 · Volquete', estado: 'En ruta', desde: 'Cantera', hasta: 'Planta', salio: 'Salió 07:10', llega: 'Llega aprox. 11:20', avance: 62 },
  cifras: [['reloj', 'En ruta', '3 h 05'], ['surtidor', 'Combustible', '35,0 gal'], ['gota', 'Urea', '0,0 L']],
  movimientos: 'Movimientos del viaje',
  marcas: [['07:10', 'Salida de Cantera'], ['08:40', 'Paso por Grifo norte'], ['09:50', 'Detención · Avería']],
  pendientes: '3 marcas pendientes de enviar', boton: 'Llegué a Planta', nota: 'Pantalla ilustrativa · datos ficticios',
  etiqueta: 'Trabajo en campo / Sin conexión', titulo: 'La ruta no se detiene', acento: 'por falta de señal.',
  entrada: 'El conductor y el grifero pueden seguir trabajando: alta de unidades, lecturas de medidor, vales de despacho y marcas de «Mi viaje».',
  flujo: ['Se registra en el dispositivo.', 'Queda pendiente en la cola local.', 'Se sincroniza al recuperar conexión.'],
  enlace: 'Seguir una jornada de ejemplo',
}

export const jornada = {
  etiqueta: 'Caso ilustrativo / Datos ficticios', titulo: 'La jornada del', acento: 'volquete 12.',
  entrada: 'Del primer viaje al cierre de semana: sigue el registro a medida que pasa por la oficina, el grifo, la ruta y la gerencia.',
  momentos: [
    { hora: '06:30', rol: 'OFICINA', titulo: 'Programa tres viajes', texto: 'La oficina asigna el volquete 12 a mina → planta y deja un relevo previsto a mitad de jornada.' },
    { hora: '07:10', rol: 'CONDUCTOR', titulo: 'Inicia sin señal', texto: 'Abre «Mi viaje» desde el celular en campo. Las marcas del primer viaje quedan en cola.' },
    { hora: '08:40', rol: 'GRIFO', titulo: 'Registra 35 galones', texto: 'El grifero registra el vale con su medidor. Se detecta un hueco: el vale anterior aún no se sincroniza.' },
    { hora: '09:50', rol: 'RUTA', titulo: 'Reporta una avería', texto: 'El volquete se detiene 40 minutos. La detención se descuenta del tramo y no penaliza al conductor.' },
    { hora: '11:00', rol: 'GERENCIA', titulo: 'Consulta Control TV', texto: 'La pantalla reúne unidades en ruta o detenidas y muestra el consumo del día.' },
    { hora: 'Cierre de semana', rol: 'ADMINISTRACIÓN', titulo: 'Cierra el período', texto: 'Los movimientos que quedaron sin explicación pasan a la auditoría.' },
  ],
}

export const medicion = {
  etiqueta: 'Control / De la alerta al cierre', titulo: 'Qué medir.', acento: 'Cuándo intervenir.',
  entrada: 'Un vale duplicado se bloquea. Una diferencia de tanque se revisa. Un movimiento sin explicar queda en auditoría al cerrar el período.',
  indicadores: [
    ['Consumo', 'Por unidad, viaje y tramo; cargas por unidad y por conductor.'],
    ['Rendimiento', 'km/gal con odómetro o gal/h con horómetro. Compara con pares de igual marca y modelo y con el historial: normal, alto, bajo, subió o subió y está alto.'],
    ['Tiempo de marcha', 'Tiempo real frente al esperado por tramo, con detenciones por causa y alertas de demora o detención.'],
    ['Existencias', 'Nivel y saldo de tanques y tanquetas, kardex, stock de urea y diferencias de conteo.'],
  ] as [string, string][],
  matriz: { etiqueta: 'Matriz de control / 11 situaciones', titulo: 'Dónde se pierde dinero y qué lo detecta', columnas: ['Dónde se pierde', 'Qué lo detecta', 'Cuándo actúa'], aria: 'Matriz de control operativo' },
  filtros: [['all', 'Todos'], ['fuel', 'Combustible'], ['trip', 'Viajes y flota'], ['urea', 'Urea']] as [string, string][],
  filas: [
    ['fuel', 'Combustible sin vale', 'Hueco de talonario y conciliación del período', 'Al conciliar el período', false],
    ['fuel', 'Carga mayor a la capacidad de la unidad', 'Sobredespacho', 'Al registrar · alerta', false],
    ['fuel', 'Cantidad mal anotada', 'Cantidad distinta a la que marcó el medidor', 'Bloquea al registrar', true],
    ['fuel', 'Carga registrada dos veces', 'Vale duplicado', 'Bloquea al registrar', true],
    ['fuel', 'Compra sin comprobante', 'Foto faltante o comprobante sin validar', 'Al registrar', false],
    ['trip', 'Unidad que gasta más que sus pares', 'Comparación de rendimiento con pares e historial propio', 'En el Control TV y en el reporte', false],
    ['trip', 'Viaje demorado o detenido', 'Alerta de demora o detención', 'En minutos', false],
    ['fuel', 'Tanque que no se mide', 'Tanque sin medición o sin vigilancia', 'Alerta', false],
    ['fuel', 'Precinto alterado o reemplazado', 'Control de precintos', 'Alerta', false],
    ['urea', 'Compra excesiva de urea', 'Techo de stock', 'Al registrar la entrada', false],
    ['urea', 'Urea que no cuadra con el conteo', 'Descuadre entre saldo y conteo físico', 'Al contar', false],
  ] as [string, string, string, string, boolean][],
  nota: { negrita: 'Sin cifras de ahorro estimadas por el ERP.', texto: 'Cada empresa puede comparar el antes y el después con sus propios datos.' },
}

export const sectores = {
  etiqueta: 'Adopción / Punto de partida', titulo: '¿Por dónde conviene', acento: 'empezar?',
  entrada: 'El punto de partida depende de dónde se mueve tu flota y de cómo se abastece.',
  lista: [
    ['Minería no metálica', 'Para canteras, caleras y agregados con recorridos entre cantera, planta y entrega, tanque propio y consumo diario alto.'],
    ['Transporte de carga pesada', 'Para flotas de materia prima con viajes repetidos entre origen y destino, relevos y compras de combustible en ruta.'],
    ['Si tienes tanque o grifo propio', 'Puedes empezar por Combustible sin registrar una flota en el ERP.'],
    ['Si tu flota se abastece afuera', 'Puedes usar Registro de unidades y Viajes sin activar Combustible.'],
  ] as [string, string][],
}

export const permisos = {
  etiqueta: 'Personas / Permisos', titulo: 'Quién registra.', acento: 'Quién consulta.',
  entrada: 'Combustible puede limitar el acceso por sede, grifo o surtidor. Quien tiene un alcance limitado solo ve lo que le corresponde.',
  lista: [
    ['Administrador', 'Gestiona todos los módulos, los permisos y el cierre de período.'],
    ['Operador de oficina', 'Programa y cierra viajes, administra unidades y atiende alertas.'],
    ['Grifero', 'Registra vales, tanques, tanquetas y urea según sus permisos.'],
    ['Conductor de ruta', 'Usa «Mi viaje» y compra en ruta; solo ve sus propias cargas.'],
    ['Encargado de urea', 'Controla el stock y los movimientos de urea.'],
    ['Lectura', 'Solo consulta, incluido Control TV si cuenta con ese permiso.'],
  ] as [string, string][],
}
