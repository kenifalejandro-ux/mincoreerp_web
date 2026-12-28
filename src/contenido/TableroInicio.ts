// src/contenido/TableroInicio.ts — tablero del Control TV del inicio. Datos ilustrativos, los mismos de la maqueta.
const color = { lima: '#ddf500', azul: '#38bdf8', turquesa: '#2dd4bf', morado: '#a78bfa', naranja: '#fbbf24', rojo: '#ef4444' }

export default {
  etiqueta: 'Vista ilustrativa del Control TV',
  marca: 'Mincore ERP', empresa: 'Tu empresa', alcance: 'Control de viajes · Todas las sedes',
  vistas: ['Resumen', 'Detalle'], periodos: ['24 h', '7 días', '30 días'],
  vivo: 'En vivo · hace 13 s', hora: '11:42:51 a. m.', ampliar: 'Pantalla completa', salir: 'Salir',
  fichas: [{ titulo: 'Viajes activos', valor: 4 }, { titulo: 'Programados', valor: 2 }, { titulo: 'Alertas críticas', valor: 3, alerta: true }, { titulo: 'Por revisar', valor: 12 }],
  autonomia: { titulo: 'Autonomía y urea', anillos: [{ nombre: 'Combustible', valor: '—', unidad: '', parte: 72, color: color.lima }, { nombre: 'Urea · 0 %', valor: '0', unidad: 'L', parte: 40, color: color.azul }] },
  consumo: { titulo: 'Consumo por hora', valor: '0', unidad: 'gal', leyenda: [{ nombre: 'Consumo', color: color.lima }, { nombre: 'Tendencia', color: color.azul }] },
  duracion: { titulo: 'Duración de los viajes', valor: 5.7, unidad: 'h en promedio', barras: [100, 22, 6, 6, 6, 6, 10], nota: 'Viajes cerrados · últimos 30 días (horas)' },
  desvios: { titulo: 'Unidades que más se desvían', vacio: 'Ninguna se aparta de lo normal.', nota: '% contra el promedio de sus pares o su pasado' },
  flota: { titulo: 'Flota en operación', total: '1 viaje', porcentaje: 100, tipo: 'Tráiler', cantidad: '1', estados: [
    { nombre: 'En ruta', valor: 1, color: color.azul }, { nombre: 'Retornando', valor: 0, color: color.turquesa }, { nombre: 'En parada', valor: 0, color: color.morado },
    { nombre: 'Descansando', valor: 0, color: color.naranja }, { nombre: 'Detenidas', valor: 0, color: color.rojo },
  ] },
  mapa: { titulo: 'Vista en vivo', modos: ['Marcas', 'Digital', 'Satélite'], origen: 'Origen', destino: 'Destino', unidad: 'UNIDAD', todas: { nombre: 'Todas', valor: 1, color: color.lima } },
  tanquetas: { titulo: 'Tanquetas', saldo: 750, capacidad: '/ 1,960 gal', nota: '+ 4 vacías · libre 1,210 gal', lista: [
    { nombre: 'TQT-001', base: 'Base norte', galones: 280, parte: 100 }, { nombre: 'TQT-002', base: 'Base norte', galones: 280, parte: 100 }, { nombre: 'TQT-003', base: 'Base norte', galones: 190, parte: 68, medio: true },
  ], cisternas: { titulo: 'Cisternas con saldo', valor: 0 }, llegar: { titulo: 'Por llegar (2)', valor: 322 } },
  tanque: { titulo: 'Tanque cancha este', saldo: 800, capacidad: '/ 10,000 gal', nivel: 8, leyenda: [{ nombre: 'Nivel (varilla)', color: color.lima }, { nombre: 'Mínimo', color: color.naranja }] },
  urea: { titulo: 'Urea en almacén', valor: '0', unidad: 'L', nota: 'Mínimo 200 L · máximo 2,500 L' },
  eventos: { titulo: 'Últimos eventos', lista: [
    { hora: '10:31 a. m.', titulo: 'Recepción de cisterna', detalle: '1000 gal · Tanque cancha este', color: color.azul },
    { hora: '01:05 p. m.', titulo: 'Llegada a destino', detalle: 'Unidad 014 · Operador A', color: color.morado },
    { hora: '07:36 p. m.', titulo: 'Llegada a destino', detalle: 'Unidad 009 · Operador B', color: color.morado },
    { hora: '07:36 p. m.', titulo: 'Detenida por avería', detalle: 'Unidad 021 · Operador C', color: color.rojo },
    { hora: '07:34 p. m.', titulo: 'Llegada a destino', detalle: 'Unidad 003 · Operador D', color: color.morado },
  ] },
  pie: { acento: 'Más claridad.', resto: 'Menos tiempo buscando respuestas.' },
}
