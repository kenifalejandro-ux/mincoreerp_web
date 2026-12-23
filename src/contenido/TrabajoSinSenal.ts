import type { Guia } from './guias'

export default {
  "titulo": "Operación en campo sin conectividad: continuidad del registro",
  "resumen": "Qué ocurre cuando la operación no tiene red, cómo se pierden los datos y cómo el registro puede seguir sin detenerse.",
  "descripcion": "Qué ocurre cuando la operación no tiene red, cómo se pierden los datos y cómo el registro puede seguir sin detenerse.",
  "definicion": [
    "Operar sin conectividad significa que el personal registra su trabajo en un dispositivo local, sin depender de una red en ese momento. Los datos se guardan en el equipo y se envían al servidor cuando vuelve la conexión.",
    "En zonas de minería, canteras y rutas de transporte, la señal es intermitente o no existe. Por eso la continuidad del registro es una necesidad operativa, no un detalle técnico."
  ],
  "antecedente": "En zonas de operación alejadas, la señal de internet es intermitente o no existe.",
  "fuente": "Fuente por verificar",
  "contexto": "Para no detenerse, muchas operaciones anotan en papel y esperan la señal para pasar los datos a Excel o a un sistema. Ese paso duplica el trabajo, retrasa la información y abre la puerta a errores, extravíos y pérdidas de papel.",
  "problematica": [
    "¿Cuántas horas al mes se pierden esperando señal para pasar los datos?",
    "¿Qué pasa con un registro que se anota en papel y se extravía o se moja?",
    "¿Quién carga esos datos al sistema, y cuándo se hace?",
    "¿Cuánto tiempo pasa entre una incidencia y que alguien en la oficina la conoce?"
  ],
  "solucion": [
    "El registro se guarda en la app del celular en el mismo momento en que se hace, sin depender de la señal. El personal sigue trabajando con normalidad: una carga, una inspección o una incidencia se registran igual que con conexión.",
    "Cuando el equipo recupera la conexión, los datos se envían al servidor de forma automática y en el orden en que se hicieron. Nadie tiene que repetir la información ni pasarla a Excel."
  ],
  "pasos": [
    {
      "titulo": "Registro local.",
      "texto": "La app guarda cada registro en el celular, incluso si no hay señal."
    },
    {
      "titulo": "Envío automático.",
      "texto": "Al recuperar la conexión, los registros pendientes se envían solos, sin intervención del personal."
    },
    {
      "titulo": "Información al día.",
      "texto": "La oficina recibe los datos completos en cuanto llegan, y las incidencias se atienden sin esperar al cierre del turno."
    }
  ],
  "beneficios": [
    {
      "titulo": "El trabajo no se detiene",
      "texto": "La operación sigue su ritmo aunque no haya señal, y la productividad no depende de la cobertura."
    },
    {
      "titulo": "Datos completos y a tiempo",
      "texto": "Cada registro llega con su fecha y hora de ejecución, no con la fecha en que alguien pudo transcribirlo."
    },
    {
      "titulo": "Menos errores y menos pérdidas",
      "texto": "Se eliminan la transcripción manual y el papel extraviado, que son fuentes frecuentes de error."
    },
    {
      "titulo": "Respuesta más rápida",
      "texto": "Las incidencias llegan a la oficina en el momento de la conexión, y se atienden antes de que la falla se agrave."
    }
  ],
  "practicas": [
    "Iniciar sesión con red al menos una vez antes de salir a campo, para tener los datos del usuario en el equipo.",
    "Mantener el celular cargado y con espacio suficiente para guardar los registros pendientes.",
    "Revisar al volver de campo que los registros pendientes se hayan enviado."
  ],
  "preguntas": [
    {
      "pregunta": "¿Qué se puede registrar sin señal?",
      "respuesta": "Depende del módulo. En la plataforma, las cargas de combustible, los checklists y las incidencias se registran sin conexión; el detalle de cada módulo se revisa al implementarlo."
    },
    {
      "pregunta": "¿Cada cuánto debe conectarse el usuario?",
      "respuesta": "El primer ingreso requiere red. Después, puede trabajar sin señal, pero si pasan 7 días sin conectarse, debe volver a entrar con red una vez."
    },
    {
      "pregunta": "¿Qué pasa si el celular se daña antes de enviar?",
      "respuesta": "Por eso conviene que la conexión llegue pronto. Los registros pendientes viven en el equipo hasta que se envían; por ello se recomienda enviar al volver de campo."
    }
  ],
  "cierre": "Si su operación trabaja en zonas sin señal, solicite una demostración y revisemos su caso."
} satisfies Guia
