import type { Guia } from './guias'

export default {
  "titulo": "Control documentario de la flota: vencimientos, alertas y cumplimiento",
  "resumen": "Cómo un documento vencido puede detener una unidad y generar multas, y cómo las alertas tempranas evitan esa pérdida.",
  "descripcion": "Cómo un documento vencido puede detener una unidad y generar multas, y cómo las alertas tempranas evitan esa pérdida.",
  "definicion": [
    "El control documentario es el seguimiento de los papeles que habilitan a una unidad o a una persona para operar: SOAT, revisión técnica, SCTR, pólizas y permisos. Cada documento tiene una fecha de vencimiento y, al vencer, la operación queda expuesta a sanciones.",
    "El reto no es conocer las fechas, sino tenerlas a la vista con anticipación para cada unidad y cada persona."
  ],
  "antecedente": "Los vencimientos de SOAT, revisión técnica, SCTR y otras pólizas pueden generar multas y dejar una unidad fuera de servicio.",
  "fuente": "Fuente por verificar: MTC, SUTRAN",
  "contexto": "Cuando los documentos viven en papel o en Excel, nadie tiene a la vista cuál vence la próxima semana. El aviso llega cuando la unidad ya está parada y la renovación se hace con prisa, a un costo mayor.",
  "problematica": [
    "¿Cuántas unidades tienen un documento vencido hoy?",
    "¿Quién avisa cuando un SOAT está por vencer?",
    "¿Cuánto costó la última multa por un documento vencido?",
    "¿Cuántas horas de operación se perdieron por renovaciones de último minuto?"
  ],
  "solucion": [
    "Los documentos de cada unidad y de cada persona se guardan digitalmente, con su tipo, su número, su fecha de emisión y su fecha de vencimiento. Cada documento queda ligado a la unidad o a la persona a la que habilita.",
    "El sistema emite alertas con anticipación, para que el responsable renueve el documento antes de que venza. Así la operación no se detiene y la renovación se planifica con tiempo y con presupuesto."
  ],
  "pasos": [
    {
      "titulo": "Registro del documento.",
      "texto": "Cada documento se carga con sus fechas y su archivo de respaldo."
    },
    {
      "titulo": "Alertas anticipadas.",
      "texto": "El sistema avisa al responsable con un plazo definido antes del vencimiento."
    },
    {
      "titulo": "Vista por unidad y por persona.",
      "texto": "La empresa ve en un solo lugar qué vence, cuándo y a quién le corresponde renovarlo."
    }
  ],
  "beneficios": [
    {
      "titulo": "La operación no se detiene",
      "texto": "Una renovación planificada evita que una unidad quede parada por un papel vencido."
    },
    {
      "titulo": "Sin multas por olvido",
      "texto": "Las alertas reducen el riesgo de operar con documentos vencidos y de recibir sanciones."
    },
    {
      "titulo": "Control por unidad y por persona",
      "texto": "Cada documento tiene responsable y fecha, lo que facilita la revisión periódica."
    },
    {
      "titulo": "Presupuesto previsible",
      "texto": "Conocer las renovaciones con anticipación permite programar el gasto, en lugar de absorber costos de último minuto."
    }
  ],
  "practicas": [
    "Cargar todos los documentos de la flota al inicio, para tener la base completa.",
    "Definir un plazo de alerta por tipo de documento: no es lo mismo un SOAT que una póliza con renovación anual.",
    "Revisar mensualmente los vencimientos de los próximos 60 días."
  ],
  "preguntas": [
    {
      "pregunta": "¿Qué documentos conviene controlar?",
      "respuesta": "Como mínimo, los que habilitan la operación de la unidad y del personal: SOAT, revisión técnica, SCTR, pólizas y permisos. La lista se ajusta a cada operación."
    },
    {
      "pregunta": "¿Quién recibe las alertas?",
      "respuesta": "El responsable asignado a cada documento. El sistema también permite que la gerencia vea el conjunto."
    },
    {
      "pregunta": "¿Se puede llevar el archivo de respaldo?",
      "respuesta": "Sí. Cada documento puede adjuntar su archivo, para tenerlo disponible en la inspección."
    }
  ],
  "cierre": "Si quiere revisar el vencimiento de los documentos de su flota, solicite una demostración."
} satisfies Guia
