// src/secciones/ecosistema/Registro.tsx
// Tabla «problema → aporte del ecosistema» de la sección «Qué resuelve».
const mono = 'font-mono'
const cols = 'grid grid-cols-[23px_minmax(0,1fr)] gap-x-[9px] px-4 min-[621px]:grid-cols-[42px_minmax(0,1fr)_minmax(0,1fr)] min-[621px]:gap-x-[clamp(12px,1.55vw,24px)] min-[621px]:px-[clamp(16px,2.4vw,34px)]'

export type Problema = { tema: string; problema: string; clave: string; aporte: string; negrita?: string; cola?: string; nota?: string }

export default function Registro({ columnas, problemas }: { columnas: string[]; problemas: Problema[] }) {
  return (
      <div className="rounded-md border border-[#d6dad2] border-t-2 border-t-oscuro bg-white">
    <div className={`hidden rounded-t-sm bg-[#f0f0e9] py-3.5 ${mono} text-[11px] leading-[1.4] tracking-[.06em] text-[#4d5c55] min-[621px]:grid ${cols}`}>
      <span className="col-start-2">{columnas[0]}</span><span>{columnas[1]}</span>
    </div>
    {problemas.map((p, i) => (
      <article key={p.problema} className={`items-start border-t border-[#d6dad2] py-5 first:border-t-0 ${cols}`}>
        <span className={`${mono} text-[11px] leading-normal text-[#535f17] max-[620px]:row-span-2`}>{String(i + 1).padStart(2, '0')}</span>
        <div><small className={`block ${mono} text-[10px] leading-normal tracking-[.06em] text-[#4d5c55] uppercase`}>{p.tema}</small><h3 className="mt-[5px] text-[clamp(17px,1.55vw,21px)] leading-tight font-extrabold tracking-[-.03em]">{p.problema}</h3>{p.nota && <span className={`mt-2 block ${mono} text-[10px] leading-normal text-[#68736d]`}>{p.nota}</span>}</div>
        <div className="border-l-2 border-[#9daa57] pl-3.5 max-[620px]:col-start-2 max-[620px]:mt-2.5">
          <span className={`block ${mono} text-[10px] leading-normal tracking-[.06em] text-[#4d5c55] uppercase`}>{p.clave}</span>
          <p className="mt-[5px] text-sm leading-[1.6] text-[#4d5c55]">{p.aporte}{p.negrita && <> <strong className="text-oscuro">{p.negrita}</strong></>}{p.cola}</p>
        </div>
      </article>
    ))}
  </div>
  )
}
