// src/secciones/CierreLima.tsx
import { Link } from 'react-router'
import type { ReactNode } from 'react'
import Seccion from './Seccion'
export default function CierreLima({ etiqueta, titulo, entrada, acciones, id, formulario, eje }: {
  etiqueta?: string; titulo: string; entrada?: string; acciones: readonly { texto: string; url: string }[]; id?: string; formulario?: ReactNode; eje?: boolean | 'lateral';
}) {
  return <Seccion tono="lima" etiqueta={etiqueta} titulo={titulo} entrada={entrada} id={id} eje={eje} disposicion={formulario ? 'dos' : 'normal'}>
    {formulario ?? <div className="mt-7 flex flex-wrap gap-3.5">{acciones.map(({ texto, url }, i) => <Link key={texto} to={url} className={`inline-flex min-h-[52px] items-center gap-2.5 rounded-full border border-oscuro px-6 font-semibold ${i === 0 ? 'bg-oscuro text-blanco' : 'hover:bg-oscuro hover:text-blanco'}`}>{texto}</Link>)}</div>}
  </Seccion>
}
