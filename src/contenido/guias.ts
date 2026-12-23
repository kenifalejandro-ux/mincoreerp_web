// src/contenido/guias.ts
import ControlCombustible from './ControlCombustible'
import Urea from './Urea'
import TrabajoSinSenal from './TrabajoSinSenal'
import MantenimientoGuia from './MantenimientoGuia'
import ChecklistIperc from './ChecklistIperc'
import Documentos from './Documentos'
import LogisticaGuia from './LogisticaGuia'
import rutas from './rutas'

export type Guia = {
  titulo: string; resumen: string; descripcion?: string; definicion: string[]; antecedente: string; contexto: string; fuente?: string;
  problematica: string[]; solucion: string[]; pasos: { titulo: string; texto: string }[];
  beneficios: { titulo: string; texto: string }[]; practicas: string[];
  preguntas: { pregunta: string; respuesta: string }[]; cierre: string;
}
export default [
  { id: 'ControlCombustible', url: rutas.ControlCombustible, ...ControlCombustible },
  { id: 'Urea', url: rutas.Urea, ...Urea },
  { id: 'TrabajoSinSenal', url: rutas.TrabajoSinSenal, ...TrabajoSinSenal },
  { id: 'MantenimientoGuia', url: rutas.MantenimientoGuia, ...MantenimientoGuia },
  { id: 'ChecklistIperc', url: rutas.ChecklistIperc, ...ChecklistIperc },
  { id: 'Documentos', url: rutas.Documentos, ...Documentos },
  { id: 'LogisticaGuia', url: rutas.LogisticaGuia, ...LogisticaGuia },
] satisfies (Guia & { id: string; url: string })[]
