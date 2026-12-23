// src/secciones/BeneficiosPortada.tsx
export default function BeneficiosPortada({ etiqueta, elementos, clase = '' }: { etiqueta: string; elementos: readonly { titulo: string; descripcion: string }[]; clase?: string }) {
  return <div className={`${clase} mt-8 grid border-t border-blanco/14 md:absolute md:inset-x-0 md:bottom-0 md:mt-0 md:grid-cols-[1.2fr_repeat(3,minmax(0,1fr))] md:border-t-0 md:bg-oscuro/6 md:px-margen`}>
    <div className="flex items-center py-3 font-mono text-[10px] tracking-[.13em] text-blanco/70 uppercase md:min-h-[92px]">{etiqueta}</div>
    {elementos.map(({ titulo, descripcion }) => <div key={titulo} className="flex flex-col justify-center border-t border-blanco/14 py-3 md:min-h-[92px] md:border-t-0 md:border-l md:px-[30px]">
      <b className="font-mono text-[11px] tracking-[.08em] text-lima uppercase">{titulo}</b><span className="mt-[7px] text-[11px] text-blanco/72">{descripcion}</span>
    </div>)}
  </div>
}
