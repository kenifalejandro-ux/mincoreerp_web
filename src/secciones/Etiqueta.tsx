// src/secciones/Etiqueta.tsx
import type { ReactNode } from 'react'
export default function Etiqueta({ children, tono = 'normal' }: { children: ReactNode; tono?: 'normal' | 'oscuro' | 'lima' }) {
  return <p className={`flex items-center gap-2.5 font-mono text-[11px] leading-[1.5] font-medium tracking-[.12em] uppercase before:size-[7px] before:shrink-0 before:rotate-45 ${tono === 'oscuro' ? 'text-blanco/70 before:bg-lima' : tono === 'lima' ? 'text-[#263119] before:bg-oscuro' : 'text-[#54605a] before:bg-lima'}`}>{children}</p>
}
