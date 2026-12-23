// src/paginas/SoporteEmpresarial.tsx
import t from '../contenido/SoporteEmpresarial'
import DetalleServicio from '../secciones/DetalleServicio'
import { CuadernoSoporteEmpresarial, PortadaSoporteEmpresarial, ResumenSoporteEmpresarial } from '../secciones/servicios/EscenasSoporteEmpresarial'
import FiguraServicio from '../secciones/servicios/FiguraServicio'

export default function SoporteEmpresarial() {
  return <DetalleServicio textos={t} capa={<PortadaSoporteEmpresarial />}
    escena={<FiguraServicio leyenda="Del registro manual a un solo sistema"><ResumenSoporteEmpresarial /></FiguraServicio>}
    ilustracion={<div className="mt-7"><FiguraServicio leyenda="Del cuaderno al formulario en el celular"><CuadernoSoporteEmpresarial /></FiguraServicio></div>} />
}
