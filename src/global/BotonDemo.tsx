// src/global/BotonDemo.tsx
import { Link } from 'react-router'
import { cabecera } from '../contenido/global'
import rutas from '../contenido/rutas'
import Icono from './Icono'

export default function BotonDemo({ texto = cabecera.demo, url = rutas.Contactanos }: { texto?: string; url?: string }) {
  return <Link to={url} className="group inline-flex min-h-10 max-w-full shrink-0 items-center gap-[18px] rounded-full bg-lima py-1 pr-1.5 pl-[18px] text-[15px] font-semibold text-oscuro shadow-[0_0_16px_rgb(221_245_0/.3)] motion-safe:transition-transform motion-safe:hover:-translate-y-0.5">
    {texto}<span className="grid size-7 shrink-0 place-items-center rounded-full bg-blanco group-hover:bg-oscuro group-hover:text-lima"><Icono tipo="derecha" /></span>
  </Link>
}
