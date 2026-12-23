import type { Guia } from './guias'

export default {
  "titulo": "Gestión de urea industrial: stock trazable y despachos verificables",
  "resumen": "Cómo controlar el stock de urea y cada entrega a la flota, para que la operación no se detenga por falta de producto.",
  "descripcion": "Cómo controlar el stock de urea y cada entrega a la flota, para que la operación no se detenga por falta de producto.",
  "definicion": [
    "La urea industrial es un insumo de consumo constante para los equipos que la requieren. Su gestión consiste en saber cuánto ingresa, cuánto sale, a qué unidad se entrega y cuánto queda disponible en el almacén.",
    "Como el combustible, la urea tiene un costo directo y un riesgo operativo: si se acaba, la unidad no puede trabajar."
  ],
  "antecedente": "La urea industrial es un insumo de consumo constante en la flota, y su costo se suma al de cada operación.",
  "fuente": "Fuente por verificar",
  "contexto": "Por lo general se controla en un cuaderno o planilla aparte del resto del almacén. El stock real solo se conoce al contarlo a mano, y las entregas se justifican después, cuando ya nadie recuerda quién las recibió.",
  "problematica": [
    "¿Cuánta urea hay hoy en el almacén sin contarla a mano?",
    "¿Qué unidad recibió la última carga y quién la entregó?",
    "¿Por qué no cuadra el stock con lo que se compró?",
    "¿Cuántas veces se quedó una unidad sin urea en el último trimestre?"
  ],
  "solucion": [
    "Cada entrega de urea queda registrada con la unidad y la persona que la recibe, con la misma disciplina que se aplica al combustible. Cada entrada desde proveedor y cada salida a campo actualizan el stock en el momento, sin esperar un conteo.",
    "Las compras quedan guardadas con su proveedor, su precio y su fecha. Así se puede comparar el costo entre proveedores y se sabe cuándo conviene reponer, sin esperar a quedarse sin producto."
  ],
  "pasos": [
    {
      "titulo": "Entrada al almacén.",
      "texto": "Cada compra ingresa con su cantidad, proveedor y precio. El stock se actualiza al momento."
    },
    {
      "titulo": "Entrega a la unidad.",
      "texto": "La salida se registra contra la unidad y el responsable que la recibe, desde la app o desde el punto de entrega."
    },
    {
      "titulo": "Control de saldo.",
      "texto": "El sistema muestra el saldo disponible y permite revisar cualquier diferencia contra el movimiento que la originó."
    }
  ],
  "beneficios": [
    {
      "titulo": "Stock confiable sin contar a mano",
      "texto": "Saber cuánto hay en cada momento evita conteos de emergencia y decisiones tomadas a ciegas."
    },
    {
      "titulo": "Menos faltantes en campo",
      "texto": "Con el saldo a la vista, la reposición se programa antes de que una unidad se quede parada."
    },
    {
      "titulo": "Diferencias explicables",
      "texto": "Cuando una cuenta no cuadra, el registro muestra en qué movimiento ocurrió, en lugar de discutir sobre cifras sueltas."
    },
    {
      "titulo": "Comparación de costos",
      "texto": "El historial de compras permite evaluar proveedores y precios con datos, no con percepciones."
    }
  ],
  "practicas": [
    "Definir un nivel mínimo de stock para cada presentación de urea.",
    "Registrar cada entrega en el momento, con la unidad y el responsable.",
    "Hacer conteos físicos periódicos y compararlos con el saldo del sistema."
  ],
  "preguntas": [
    {
      "pregunta": "¿La urea se controla igual que el combustible?",
      "respuesta": "Sí, con los mismos principios: cantidad, unidad, responsable y momento. La diferencia está en el stock, que también debe cuadrar en el almacén."
    },
    {
      "pregunta": "¿Sirve para proveedores de distintas presentaciones?",
      "respuesta": "Sí. Cada presentación se registra por separado, con su precio y su proveedor."
    },
    {
      "pregunta": "¿Y si una entrega se hace en campo sin señal?",
      "respuesta": "Se registra en el celular y se envía al recuperar la conexión. Ver la guía de trabajo sin señal."
    }
  ],
  "cierre": "Si quiere revisar cómo se controla la urea en una flota como la suya, solicite una demostración."
} satisfies Guia
