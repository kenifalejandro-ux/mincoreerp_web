import type { Guia } from './guias'

export default {
  "titulo": "Logística y almacén: trazabilidad de repuestos y consumibles",
  "resumen": "Cómo los repuestos y consumibles se pierden, se compran dos veces o se usan sin registro, y cómo recuperar el control del almacén.",
  "descripcion": "Cómo los repuestos y consumibles se pierden, se compran dos veces o se usan sin registro, y cómo recuperar el control del almacén.",
  "definicion": [
    "La gestión de almacén controla la entrada, la custodia, la salida y el stock de repuestos y consumibles. La trazabilidad consiste en saber qué salió, para qué unidad, quién lo retiró y cuándo.",
    "En una operación de mantenimiento, el almacén es la base del costo: sin control, el dinero queda parado en inventario que nadie usa, o se pierde en faltantes que detienen la unidad."
  ],
  "antecedente": "El almacén concentra una parte importante del costo de mantenimiento: repuestos y consumibles. Sin control, aparecen faltantes, compras repetidas y stock que nadie puede encontrar.",
  "fuente": "Fuente por verificar",
  "contexto": "Cuando la salida de un repuesto no queda registrada con su unidad, no se sabe cuánto cuesta realmente mantener cada equipo. Las compras se repiten porque nadie puede confirmar lo que ya existe.",
  "problematica": [
    "¿Sabe qué repuesto hay en el almacén sin ir a revisarlo?",
    "¿Quién retiró el último filtro y para qué unidad?",
    "¿Por qué se compró de nuevo algo que ya había?",
    "¿Cuánto dinero está parado en repuestos que no se usan?"
  ],
  "solucion": [
    "Cada entrada y cada salida de almacén queda registrada con su unidad y su responsable, y el stock se actualiza al momento. El almacenero no necesita un cuaderno aparte: la salida se registra en el mismo flujo donde se solicita el repuesto.",
    "Una orden de trabajo puede generar la salida de los repuestos que usa. Así el costo del repuesto queda ligado a la unidad y a la falla que lo originó, y el historial de mantenimiento incluye sus materiales."
  ],
  "pasos": [
    {
      "titulo": "Ingreso.",
      "texto": "Cada compra ingresa con su cantidad, proveedor, precio y fecha."
    },
    {
      "titulo": "Salida.",
      "texto": "La salida se registra contra una unidad, una orden de trabajo y un responsable."
    },
    {
      "titulo": "Stock y alertas.",
      "texto": "El stock se actualiza en el momento y permite definir niveles mínimos para cada ítem."
    }
  ],
  "beneficios": [
    {
      "titulo": "Menos compras repetidas",
      "texto": "Con el stock a la vista, se compra solo lo que falta, y no lo que ya existe."
    },
    {
      "titulo": "Menos dinero parado",
      "texto": "Los repuestos que no se usan se identifican y se gestionan, en lugar de acumularse."
    },
    {
      "titulo": "Stock confiable",
      "texto": "Cuando el sistema dice cuánto hay, la reposición se programa con datos y no con suposiciones."
    },
    {
      "titulo": "Costo de mantenimiento por unidad",
      "texto": "Al ligar cada salida a una unidad, se puede medir cuánto cuesta mantener cada equipo."
    }
  ],
  "practicas": [
    "Definir un nivel mínimo y un nivel máximo para los repuestos de mayor rotación.",
    "Hacer conteos físicos periódicos y compararlos con el stock del sistema.",
    "Exigir que toda salida tenga una unidad o una orden de trabajo asociada."
  ],
  "preguntas": [
    {
      "pregunta": "¿Sirve para un almacén pequeño?",
      "respuesta": "Sí. Lo que cambia es la cantidad de ítems, no el principio: saber qué entra, qué sale y para qué."
    },
    {
      "pregunta": "¿Se registra desde el taller?",
      "respuesta": "Sí. El mecánico solicita la salida desde la orden de trabajo, sin ir a la oficina."
    },
    {
      "pregunta": "¿Qué pasa con los repuestos de proveedores distintos?",
      "respuesta": "Cada compra queda con su proveedor y su precio, y se puede comparar el costo entre proveedores."
    }
  ],
  "cierre": "Si quiere revisar el control de su almacén, solicite una demostración."
} satisfies Guia
