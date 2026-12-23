// src/secciones/mantenimiento/iconos.tsx
// Íconos y radar ilustrativo de la página Gestión de mantenimiento.
import type { SVGProps } from 'react'

export type TipoMant = 'rejilla' | 'portapapeles' | 'llave' | 'calendario' | 'caja' | 'escudo' | 'alerta' | 'chevron'

export function IconoMant({ tipo, ...props }: { tipo: TipoMant } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" {...props}>
      {tipo === 'rejilla' && (<><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>)}
      {tipo === 'portapapeles' && (<><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V2h6v2M8 10h8M8 14h8M8 18h4" /></>)}
      {tipo === 'llave' && (<><path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4l-3 3-3-3 3-3Z" /><path d="m16 4 4 4" /></>)}
      {tipo === 'calendario' && (<><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18M8 14h2m4 0h2m-8 3h2" /></>)}
      {tipo === 'caja' && (<><path d="m12 3 9 5v8l-9 5-9-5V8l9-5Z" /><path d="m3 8 9 5 9-5M12 13v8M7.5 5.5l9 5" /></>)}
      {tipo === 'escudo' && (<><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>)}
      {tipo === 'alerta' && (<><path d="m10.3 3.9-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3.1l-8-14a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4m0 4h.01" /></>)}
      {tipo === 'chevron' && <path d="m9 5 7 7-7 7" />}
    </svg>
  )
}

export function Radar({ etiqueta, className }: { etiqueta: string; className?: string }) {
  return (
    <svg viewBox="0 0 180 154" role="img" aria-label={etiqueta} className={className}>
      <defs>
        <clipPath id="mant-radar-recorte"><circle cx="90" cy="76" r="62" /></clipPath>
        <linearGradient id="mant-radar-barrido" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ddf500" stopOpacity=".34" /><stop offset="1" stopColor="#ddf500" stopOpacity="0" /></linearGradient>
      </defs>
      <g fill="none" stroke="#d9e2d4" strokeOpacity=".45"><circle cx="90" cy="76" r="20" /><circle cx="90" cy="76" r="41" /><circle cx="90" cy="76" r="62" /><path d="M28 76h124M90 14v124M46 32l88 88M134 32 46 120" strokeOpacity=".25" /></g>
      <g clipPath="url(#mant-radar-recorte)"><path d="M90 76 145 45A62 62 0 0 1 151 76Z" fill="url(#mant-radar-barrido)" /><path d="M90 76 145 45" stroke="#ddf500" strokeWidth="1.5" /><path d="M90 76 90 14" stroke="#ddf500" strokeOpacity=".25" /></g>
      <g fill="#ddf500" stroke="#132426" strokeWidth="2"><circle cx="112" cy="52" r="4.5" /><circle cx="64" cy="86" r="4.5" /><circle cx="101" cy="108" r="4.5" /></g>
      <g fill="#f4f7ed" fontFamily="DM Mono, monospace" fontSize="6"><text x="119" y="50">EQ.</text><text x="43" y="99">ÁREA</text><text x="108" y="119">RUTA</text></g>
    </svg>
  )
}
