import type { Guia } from './guias'

export default {
  "titulo": "Gestión del mantenimiento: de la orden de trabajo al plan preventivo",
  "resumen": "Cómo pasar de un mantenimiento reactivo a uno planificado, con historial por unidad y control de costos.",
  "descripcion": "Cómo pasar de un mantenimiento reactivo a uno planificado, con historial por unidad y control de costos.",
  "definicion": [
    "La gestión del mantenimiento organiza las tareas que mantienen los equipos operativos. Incluye las órdenes de trabajo, que se generan ante una falla o una tarea programada, y el mantenimiento preventivo, que se programa por kilómetros, horas o fecha.",
    "Su objetivo es que la unidad esté disponible cuando se la necesita, con un costo que pueda medirse y un historial que permita tomar decisiones."
  ],
  "antecedente": "El mantenimiento preventivo programado (MP1, MP2 y MP3) es la forma de evitar fallas mayores. Cuando se lleva en cuadernos, las revisiones se olvidan y las fallas se repiten.",
  "fuente": "Fuente por verificar",
  "contexto": "Una orden de trabajo que no queda registrada no se puede medir: no se sabe cuánto costó, quién la hizo, cuánto tiempo estuvo parada la unidad ni si la falla volvió a aparecer.",
  "problematica": [
    "¿Sabe qué unidad le toca mantenimiento esta semana?",
    "¿Cuántas fallas se repiten en la misma máquina?",
    "¿Quién autorizó el último trabajo y cuánto costó?",
    "¿Cuánto tiempo estuvo parada una unidad por una falla que se pudo prever?"
  ],
  "solucion": [
    "Cada falla se registra como orden de trabajo, con su descripción, fotos y comentarios desde el celular, y queda asignada a un mecánico. La orden sigue su estado hasta el cierre, y el trabajo realizado queda en el historial de la unidad.",
    "Las revisiones MP1, MP2 y MP3 se programan por kilómetros, horas o fecha, y avisan antes de vencer. Así el mantenimiento se planifica con anticipación, en lugar de improvisarse cuando la unidad ya falló."
  ],
  "pasos": [
    {
      "titulo": "Apertura de la orden.",
      "texto": "Una falla detectada en campo o en taller se registra con la unidad, el problema y la evidencia."
    },
    {
      "titulo": "Asignación y ejecución.",
      "texto": "La orden se asigna a un mecánico, que registra el trabajo, los repuestos usados y los comentarios."
    },
    {
      "titulo": "Cierre e historial.",
      "texto": "Al cerrar, la orden queda en el historial de la unidad, con su costo y su tiempo de parada."
    }
  ],
  "beneficios": [
    {
      "titulo": "Historial completo por unidad",
      "texto": "Cada equipo tiene su propia historia: fallas, reparaciones, repuestos y costos."
    },
    {
      "titulo": "Menos paradas no previstas",
      "texto": "Cuando las revisiones se programan, se hacen en el momento adecuado y las fallas inesperadas disminuyen."
    },
    {
      "titulo": "Costo de mantenimiento medible",
      "texto": "Se puede comparar el costo entre unidades y detectar cuáles consumen más recursos de lo esperado."
    },
    {
      "titulo": "Decisiones de reemplazo con datos",
      "texto": "Con el historial a la vista, se puede decidir cuándo reparar y cuándo reemplazar un equipo."
    }
  ],
  "practicas": [
    "Definir el plan de mantenimiento por tipo de equipo, con sus intervalos MP1, MP2 y MP3.",
    "Registrar cada orden cuando ocurre, no al final del día, para que el historial sea confiable.",
    "Revisar mensualmente las fallas repetidas y los costos por unidad."
  ],
  "preguntas": [
    {
      "pregunta": "¿Qué diferencia hay entre una orden correctiva y una preventiva?",
      "respuesta": "La correctiva responde a una falla que ya ocurrió. La preventiva es una tarea programada para evitarla."
    },
    {
      "pregunta": "¿Se puede usar sin mecánicos en oficina?",
      "respuesta": "Sí. El mecánico registra desde el celular, en campo o en taller, y la oficina sigue el avance."
    },
    {
      "pregunta": "¿Se conecta con los repuestos?",
      "respuesta": "Sí. Una orden de trabajo puede generar la salida de los repuestos que usa, con su costo ligado a la unidad."
    }
  ],
  "cierre": "Si quiere ordenar el mantenimiento de su flota, solicite una demostración."
} satisfies Guia
