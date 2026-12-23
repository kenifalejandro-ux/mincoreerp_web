// src/paginas/AlojamientoNube.tsx
import t from '../contenido/AlojamientoNube'
import DetalleServicio from '../secciones/DetalleServicio'
import { PortadaAlojamientoNube, ResumenAlojamientoNube } from '../secciones/servicios/EscenasAlojamientoNube'
import FiguraServicio from '../secciones/servicios/FiguraServicio'

export default function AlojamientoNube() {
  return <DetalleServicio textos={t} capa={<PortadaAlojamientoNube />}
    escena={<FiguraServicio leyenda="Tu ERP conectado desde la nube"><ResumenAlojamientoNube /></FiguraServicio>} />
}
