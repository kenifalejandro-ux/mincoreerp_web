// src/contenido/Cushuro.ts
export default {
  hero: { etiqueta: 'Estudio de caso · Cushuro', titulo: 'Control de combustible ', acento: 'en campo.', descripcion: 'Calera de cal viva con 10 hornos y despacho a mina. Web y ERP para su operación diaria.' },
  ruta: 'Recursos / Cushuro',
  resultados: { etiqueta: 'Dato real al 16 de diciembre de 2026', titulo: 'Desde el primer mes,', acento: 'cada carga queda registrada.', entrada: 'Datos de uso de Mincore en Cushuro desde el 3 de noviembre de 2026.', cifras: [{ valor: '20 218 GL', texto: 'Combustible despachado' }, { valor: '285', texto: 'Cargas registradas' }, { valor: '31', texto: 'Unidades con carga, de 44 registradas' }, { valor: '60 L', texto: 'Urea (1 carga)' }] },
  referencial: 'Referencial',
  cliente: { etiqueta: 'El cliente', titulo: 'Quiénes son', entrada: 'Cushuro es una calera de cal viva con 10 hornos. Despachan a mina y operan con volquetes, camionetas, retroexcavadoras y otras unidades.' },
  reto: { etiqueta: 'El reto', titulo: 'Qué necesitaban', entrada: 'Controlar el combustible de toda la flota y saber quién carga, cuánto y en qué unidad, sin depender de papeles ni de planillas aparte.', lista: ['Cargas de tanque propio y compras en grifos de ruta', 'Registro desde el celular, incluso sin señal'] },
  web: { etiqueta: 'La web', titulo: 'www.cushuro.pe', entrada: 'Sitio web de la empresa, diseñado y desarrollado por Mincore. Muestra los productos y el contacto de Cushuro.', enlace: { texto: 'Visitar el sitio', url: 'https://www.cushuro.pe', nuevaPestana: true } },
  erp: { etiqueta: 'El ERP', titulo: 'Lo que usan hoy', lista: ['Control de combustible: tanque propio y compras externas', 'Control de urea', 'Registro en campo: los datos se envían al volver la conexión', 'Flota y personal registrados en el sistema'], nota: 'Viajes: 3 registrados desde noviembre de 2026.' },
  antes: { etiqueta: 'Antes', titulo: 'Papel y Excel', lista: ['Cada carga se anotaba en papel y luego se pasaba a Excel', 'Cuadrar el combustible de cada unidad tomaba días', 'Las diferencias se descubrían al cierre del mes'] },
  despues: { etiqueta: 'Después', titulo: 'Mincore ERP', lista: ['Cada carga se registra en el momento, desde el celular', 'El sistema suma por unidad, conductor, viaje y mes', 'Lo que se registra sin señal se envía al volver la conexión'] },
  indicadores: { etiqueta: 'Indicadores', titulo: 'Datos reales de uso.', entrada: 'Del 3 de noviembre al 16 de diciembre de 2026.', cifras: [
    { texto: 'Combustible en noviembre', valor: '13 514 GL · 188 cargas' }, { texto: 'Combustible en diciembre (hasta el 16)', valor: '6 705 GL · 96 cargas' }, { texto: 'Combustible del tanque propio', valor: '19 342 GL · 272 cargas' }, { texto: 'Compras en grifos de ruta', valor: '877 GL · 12 cargas' }, { texto: 'Personas que registran', valor: '3' }, { texto: 'Viajes registrados', valor: '3' },
  ] },
  cambios: { etiqueta: 'Resultados', titulo: 'Lo que cambió para Cushuro.', tarjetas: [
    { etiqueta: 'Referencial', titulo: '[Tiempo de cierre mensual]', descripcion: 'Antes y después del registro en el sistema. Se reemplaza con datos de Cushuro.', pendiente: true },
    { etiqueta: 'Referencial', titulo: '[Diferencias detectadas]', descripcion: 'Cargas que no cuadraban y cómo se detectaron. Se reemplaza con datos reales.', pendiente: true },
    { etiqueta: 'Referencial', titulo: '[Consumo por unidad]', descripcion: 'Comparativo de consumo por tipo de unidad, con meses completos de operación.', pendiente: true },
  ] },
  testimonio: { etiqueta: 'Testimonio', titulo: '[Cita de Cushuro]', referencia: 'Por confirmar con Cushuro' },
  conversacion: { etiqueta: '¿Tu operación es parecida?', titulo: 'Conversemos.', entrada: 'Te mostramos cómo se ve el control de combustible con una flota como la tuya.', enlace: { texto: 'Solicitar demo', url: 'mailto:consultas@mincoreerp.com.pe?subject=Estudio%20de%20caso%20Cushuro' } },
}
