import type { ReactNode } from 'react'

export default function ColumnasCaso({ children, claro = false }: { children: ReactNode; claro?: boolean }) {
  return <section className={`px-margen py-[clamp(56px,6vw,100px)] ${claro ? 'bg-fondo-claro' : 'bg-white'}`}>
    <div className="mx-auto mt-10 grid max-w-[1320px] grid-cols-1 gap-[clamp(32px,5vw,80px)] min-[721px]:grid-cols-2">{children}</div>
  </section>
}
