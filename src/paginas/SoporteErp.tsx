// src/paginas/SoporteErp.tsx
import t from '../contenido/SoporteErp'
import DetalleServicio from '../secciones/DetalleServicio'
import { IncidenciaSoporteErp, PortadaSoporteErp, ResumenSoporteErp } from '../secciones/servicios/EscenasSoporteErp'
import FiguraServicio from '../secciones/servicios/FiguraServicio'

export default function SoporteErp() {
  return <DetalleServicio textos={t} capa={<PortadaSoporteErp />}
    escena={<FiguraServicio leyenda="Soporte conectado a tu operación"><ResumenSoporteErp /></FiguraServicio>}
    ilustracion={<div className="mt-7"><FiguraServicio leyenda="Reporte de una incidencia desde el celular"><IncidenciaSoporteErp /></FiguraServicio></div>} />
}
