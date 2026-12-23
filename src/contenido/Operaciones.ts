// src/contenido/Operaciones.ts
import rutas from './rutas'
import type { Ecosistema } from './ecosistemas'
export default {
  hero: { etiqueta: 'MINCORE ERP / NUESTROS PRODUCTOS / OPERACIONES', titulo: 'Operaciones.', descripcion: 'Operaciones controla lo que se mueve en el día a día: las unidades, sus viajes y el combustible y la urea que consumen. Reemplaza el cuaderno de vales, las planillas de viajes y las llamadas para saber dónde está cada unidad y cuánto gastó.' },
  ruta: 'Nuestros productos / Mincore ERP / Operaciones', explorar: 'Explorar el sistema', demo: 'Solicitar una demo',
  introduccion: { etiqueta: 'El ecosistema / Mincore ERP', titulo: 'Lo que pasa en campo queda registrado.', entrada: 'Una unidad sale, se abastece y entrega su carga. Operaciones conecta esos registros para que la oficina y el campo consulten el mismo historial, sin depender de cuadernos de vales, planillas dispersas ni llamadas.' },
  bloques: [{ id: 'recorrido', enlace: 'El sistema', etiqueta: 'FIG. 01 / FLUJO OPERATIVO', titulo: 'De la cantera a la oficina', entrada: 'Empieza con el módulo que necesitas. Los cuatro pueden funcionar por separado.', tarjetas: [
    { titulo: 'Registro de unidades' }, { titulo: 'Viajes' }, { titulo: 'Combustible y urea' }, { titulo: 'Control TV' },
  ] }],
  faq: { etiqueta: 'Preguntas frecuentes / Alcance', titulo: 'Qué incluye. Y qué no.', entrada: 'Antes de elegir los módulos, confirma qué puedes usar hoy y qué todavía no forma parte del producto.', preguntas: [
    { pregunta: '¿Control TV tiene GPS en tiempo real?', respuesta: 'No. La posición estimada en el mapa se basa en las marcas registradas en el viaje.' },
    { pregunta: '¿Puedo empezar con un solo módulo?', respuesta: 'Sí. Combustible funciona sin una flota en el ERP. Si compras combustible fuera, Registro de unidades y Viajes funcionan sin activar Combustible.' },
    { pregunta: '¿Operaciones calcula cuánto ahorro en soles?', respuesta: 'No. El ERP muestra consumo, diferencias y alertas. Para estimar un ahorro, compara los datos reales de tu operación antes y después.' },
    { pregunta: '¿Qué funciones aún no están disponibles?', respuesta: 'Próximamente: Conductores (perfil y seguimiento), Programación (calendario), Indicadores y Clientes. Esta versión no incluye gestión de incidentes ni gastos de viaje. Tampoco incluye contabilidad, planillas ni órdenes de compra.' },
    { pregunta: '¿Dónde quedan la compra en ruta y Proveedores?', respuesta: 'Compra en ruta forma parte de Combustible y vincula comprobante, proveedor, unidad y viaje. Proveedores es un ecosistema aparte, con su propio catálogo y precios.' },
  ] },
  cierre: { etiqueta: 'MINCORE ERP / OPERACIONES', titulo: 'Pide una demostración.', entrada: 'Conversemos sobre tus unidades, recorridos y abastecimiento. La demostración puede partir de cómo trabaja hoy tu operación.', acciones: [{ texto: 'Solicitar una demo', url: rutas.Contactanos }] },
} satisfies Ecosistema
