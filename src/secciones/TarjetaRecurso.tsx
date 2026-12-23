import { Link } from 'react-router'

export default function TarjetaRecurso({ titulo, descripcion, etiqueta, meta, enlace, referencial }: {
  titulo: string; descripcion: string; etiqueta: string; meta?: string; enlace?: { texto: string; url: string }; referencial?: boolean;
}) {
  return <article className="relative flex min-h-[230px] flex-col gap-3 rounded-[14px] border border-[#dbdfd5] bg-blanco p-[26px] focus-within:border-oscuro hover:border-oscuro">
    <span className={`self-start font-mono text-[11px] font-medium tracking-[.08em] uppercase ${referencial ? 'rounded bg-[#fff4d6] px-1.5 py-0.5 leading-[1.4] text-[#8a4b00]' : 'rounded-full bg-lima px-2.5 py-1 leading-normal'}`}>{etiqueta}</span>
    <h3 className="text-[22px] leading-[1.2] font-semibold tracking-[-.02em]">{titulo}</h3>
    <p className="text-[15px] leading-normal text-[#54605a]">{descripcion}</p>
    {meta && <span className="mt-auto font-mono text-[11px] leading-[1.4] font-medium tracking-[.08em] text-[#54605a] uppercase">{meta}</span>}
    {enlace && <Link to={enlace.url} className="w-fit border-b border-current font-bold after:absolute after:inset-0 after:rounded-[14px]">{enlace.texto}</Link>}
  </article>
}
