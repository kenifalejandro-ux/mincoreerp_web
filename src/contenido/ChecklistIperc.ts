import type { Guia } from './guias'

export default {
  "titulo": "Matrices de seguridad trazables: checklist e IPERC en la operación diaria",
  "resumen": "Por qué el checklist de la unidad y la evaluación de riesgos deben poder mostrarse en cualquier momento, y qué cambia cuando están digitalizados.",
  "descripcion": "Por qué el checklist de la unidad y la evaluación de riesgos deben poder mostrarse en cualquier momento, y qué cambia cuando están digitalizados.",
  "definicion": [
    "El checklist es la lista de verificación que el operador aplica a la unidad antes de iniciar su turno. El IPERC (identificación de peligros, evaluación y control de riesgos) es la matriz que identifica los peligros de cada tarea y define sus controles.",
    "Ambas son matrices de control de seguridad. Sirven para prevenir accidentes y para demostrar, ante una inspección, que la empresa identificó sus riesgos y actuó sobre ellos."
  ],
  "antecedente": "La evaluación de riesgos y el registro de inspecciones forman parte de la gestión de seguridad y salud en el trabajo. Su exigencia está en la Ley 29783 y su reglamento.",
  "fuente": "Fuente por verificar",
  "contexto": "Muchas empresas los tienen en papel y los archivan por separado. Cuando hace falta encontrar el checklist de una fecha o de una unidad, la búsqueda tarda o no tiene resultado.",
  "problematica": [
    "¿Puede mostrar hoy el checklist de la unidad de ayer?",
    "¿Cuál es el IPERC vigente de cada tarea, y quién lo revisó?",
    "¿Qué pasa con una observación del checklist que nadie atendió?",
    "¿Cuánto tardaría en responder a un inspector si se lo pidiera ahora?"
  ],
  "solucion": [
    "El checklist se llena por turno desde la app, con la misma lista para cada unidad. Cada respuesta queda registrada con el operador, la fecha y la hora. Las observaciones no quedan en un papel: se convierten en órdenes de trabajo asignadas a quien debe resolverlas.",
    "El IPERC queda vinculado a la tarea y a la unidad que la ejecuta, con su fecha de revisión y su responsable. Así la matriz vigente siempre está a la vista, y los cambios de procedimiento se reflejan en las tareas que se realizan."
  ],
  "pasos": [
    {
      "titulo": "Inspección por turno.",
      "texto": "El operador completa el checklist antes de salir. Cada ítem tiene su respuesta y, si hay observación, su evidencia."
    },
    {
      "titulo": "Atención de observaciones.",
      "texto": "Cada observación genera una orden de trabajo, con responsable y plazo, hasta su cierre."
    },
    {
      "titulo": "Matriz vigente.",
      "texto": "El IPERC de cada tarea se revisa con fecha y responsable, y queda disponible para el personal y para los inspectores."
    }
  ],
  "beneficios": [
    {
      "titulo": "Trazabilidad completa",
      "texto": "Cualquier checklist o IPERC se encuentra por fecha, unidad o tarea, sin buscar en carpetas."
    },
    {
      "titulo": "Observaciones atendidas a tiempo",
      "texto": "Ninguna observación queda sin responsable. El seguimiento evita que un problema pequeño termine en accidente."
    },
    {
      "titulo": "Respaldo en inspecciones y accidentes",
      "texto": "La evidencia ordenada reduce el riesgo de sanciones y facilita la investigación de un incidente."
    },
    {
      "titulo": "Cultura de prevención",
      "texto": "Cuando el personal ve que sus observaciones se atienden, reporta más y mejor."
    }
  ],
  "practicas": [
    "Definir un checklist estándar por tipo de unidad y revisarlo cada cierto tiempo.",
    "Asignar un responsable por matriz IPERC, con fecha de revisión.",
    "Revisar mensualmente las observaciones abiertas y su tiempo de atención."
  ],
  "preguntas": [
    {
      "pregunta": "¿El checklist reemplaza al IPERC?",
      "respuesta": "No. Son matrices distintas. El checklist revisa el estado de la unidad antes de operar; el IPERC identifica los riesgos de cada tarea."
    },
    {
      "pregunta": "¿Qué pasa si una inspección pide un registro antiguo?",
      "respuesta": "Se busca por fecha o unidad en el sistema, sin revisar archivos físicos."
    },
    {
      "pregunta": "¿Se puede usar sin señal?",
      "respuesta": "Sí. El checklist se llena en el celular y se envía al recuperar la conexión. Ver la guía de operación sin conectividad."
    }
  ],
  "cierre": "Si quiere revisar cómo se digitalizan estas matrices en su operación, solicite una demostración."
} satisfies Guia
