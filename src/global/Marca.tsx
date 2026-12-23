// src/global/Marca.tsx
import { Link } from 'react-router'
import { cabecera } from '../contenido/global'
import rutas from '../contenido/rutas'

export default function Marca({ pie = false }: { pie?: boolean }) {
  return <Link to={rutas.Inicio} className={`inline-flex shrink-0 items-center whitespace-nowrap font-medium ${pie ? 'gap-3 text-[26px] tracking-[-.02em]' : 'gap-2.5 text-[22px] tracking-[-.04em]'}`}>
    <img src="/maqueta/2f6c7ab627-logo-mincore.png" alt="" className={`object-contain ${pie ? 'size-14' : 'size-[52px]'}`} />
    <span>{cabecera.marca} <strong className="font-semibold text-lima">{cabecera.erp}</strong></span>
  </Link>
}
