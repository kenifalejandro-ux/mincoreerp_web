import type { Guia } from './guias'

export default {
  "titulo": "Control de combustible: cómo cerrar la brecha entre lo cargado y lo consumido",
  "resumen": "Por qué una operación pierde dinero cuando no sabe cuánto combustible entra, cuánto sale y en qué unidad se gasta.",
  "definicion": [
    "El control de combustible es el registro ordenado de cada carga, cada despacho y cada consumo de la flota. Su objetivo es que lo comprado, lo despachado y lo consumido por cada unidad coincidan, o que las diferencias se expliquen en el momento en que aparecen.",
    "En minería y transporte, el combustible es uno de los costos operativos más grandes. Por eso, una brecha de pocos galones por carga puede significar una pérdida de liquidez importante al cierre del mes."
  ],
  "antecedente": "El combustible es uno de los costos más altos en minería y transporte. Una pérdida pequeña en cada despacho se vuelve grande al sumar un mes de operación.",
  "fuente": "Fuente por verificar",
  "contexto": "Cuando los despachos se anotan en cuadernos o en planillas separadas, la información llega tarde y en distintos formatos. La diferencia entre lo comprado y lo consumido aparece al final del mes, cuando ya no se puede investigar.",
  "problematica": [
    "¿Sabe cuántos galones se despacharon ayer y en qué unidad?",
    "¿Cada compra en un grifo de ruta queda registrada con el conductor que la hizo?",
    "¿Cuánto tiempo pasa entre una carga anotada en papel y su llegada a Excel?",
    "¿Qué diferencia hay entre lo comprado y lo consumido en el último mes?",
    "¿Puede explicar cada diferencia sin revisar cuadernos?"
  ],
  "solucion": [
    "El seguimiento se hace sobre cada despacho, ya sea desde el grifo propio de la empresa o desde una compra en ruta. Cada carga queda ligada a una unidad, a una persona y a un momento exacto. Así, el control deja de depender de la memoria o de la planilla de quien estuvo de turno.",
    "Cada conductor tiene un usuario asignado en la app. Desde ahí registra sus compras, paradas, descansos, averías e incidencias. Lo que pasa en la ruta queda en el mismo sistema que lo que pasa en la oficina, y eso permite comparar lo cargado con lo consumido sin reconciliar papeles."
  ],
  "pasos": [
    {
      "titulo": "Registro del despacho.",
      "texto": "Cada carga se registra con la unidad, el conductor y la cantidad en el momento en que ocurre, desde el grifo propio o desde la compra en ruta."
    },
    {
      "titulo": "Comparación.",
      "texto": "El sistema reúne los despachos por unidad y por período, y los compara con el consumo esperado de cada equipo."
    },
    {
      "titulo": "Revisión de diferencias.",
      "texto": "Cada diferencia aparece con su fecha, su unidad y su responsable. La investigación se hace con el registro completo, no con la memoria de nadie."
    }
  ],
  "beneficios": [
    {
      "titulo": "Menos pérdidas sin explicación",
      "texto": "Cuando cada galón tiene un responsable y una unidad, las diferencias dejan de ser un misterio. Se detectan las que vale la pena investigar y se descartan las que se explican con un registro."
    },
    {
      "titulo": "Liquidez protegida",
      "texto": "El combustible es capital de trabajo. Reducir la pérdida mensual libera recursos que la empresa puede destinar a otras necesidades de la operación."
    },
    {
      "titulo": "Decisiones por unidad y por conductor",
      "texto": "Con el historial ordenado se puede ver qué equipos consumen más de lo esperado y qué prácticas de manejo conviene corregir."
    },
    {
      "titulo": "Respaldo ante auditorías",
      "texto": "Cada cargo tiene su respaldo. Si la gerencia o un auditor preguntan por un consumo, la respuesta está en el sistema."
    }
  ],
  "practicas": [
    "Definir un consumo de referencia por tipo de unidad, para que las diferencias tengan un punto de comparación.",
    "Registrar cada carga el mismo día. Un registro atrasado pierde la capacidad de investigar.",
    "Revisar las diferencias cada semana, no solo al cierre del mes."
  ],
  "preguntas": [
    {
      "pregunta": "¿Solo sirve para grandes flotas?",
      "respuesta": "No. Cualquier operación que compre combustible y tenga más de una unidad se beneficia de saber cuánto se consume y en qué equipo."
    },
    {
      "pregunta": "¿Qué pasa con las compras en grifos de terceros?",
      "respuesta": "Se registran igual que las cargas propias, con el grifo, la unidad y el conductor. Así el control cubre toda la ruta, no solo el tanque de la empresa."
    },
    {
      "pregunta": "¿Es necesario tener señal para registrar?",
      "respuesta": "No. Los registros se guardan en el celular y se envían al recuperar la conexión. Ver la guía de trabajo sin señal."
    }
  ],
  "cierre": "Si quiere ver cómo se aplica este control en una operación como la suya, solicite una demostración."
} satisfies Guia
