// src/global/Subnav.tsx
import { NavLink } from 'react-router'
import { cabecera } from '../contenido/global'
export default function Subnav({ ruta, enlaces, compacto }: { ruta: string; enlaces: readonly { texto: string; url: string }[]; compacto?: boolean }) {
  return <nav aria-label={cabecera.subnav} className="sticky top-0 z-20 border-b border-[#dbdfd5] bg-[#f9faf4] px-margen">
    <div className="mx-auto flex min-h-[60px] max-w-[1320px] flex-wrap items-center justify-between gap-x-4 gap-y-0 py-2 sm:gap-y-4 sm:py-0">
      <span className="font-mono text-[11px] leading-[1.4] font-medium tracking-[.08em] text-[#54605a] uppercase">{ruta}</span>
      <div className={`flex flex-wrap ${compacto ? 'gap-x-[clamp(13px,2vw,28px)]' : 'gap-x-[26px]'}`}>{enlaces.map(({ texto, url }) => <NavLink key={url} end to={url} className={`py-2 font-bold hover:underline sm:py-3 ${compacto ? 'text-[11px]' : 'text-[13px]'}`}>{texto}</NavLink>)}</div>
    </div>
  </nav>
}
