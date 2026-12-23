// src/secciones/ColumnaEditorial.tsx
import Etiqueta from './Etiqueta'
export default function ColumnaEditorial({ etiqueta, titulo, entrada, lista, enlace, nota, referencia, referenciaItem }: { etiqueta: string; titulo: string; entrada?: string; lista?: string[]; enlace?: { texto: string; url: string; nuevaPestana?: boolean }; nota?: string; referencia?: string; referenciaItem?: number }) {
  const marca = referencia ? <span className="rounded bg-[#fff4d6] px-1.5 py-0.5 font-mono text-[11px] leading-[1.4] font-medium tracking-[.08em] text-[#8a4b00] uppercase">{referencia}</span> : null
  return <div><Etiqueta>{etiqueta}</Etiqueta><h3 className="text-[26px] font-semibold tracking-[-.02em]">{titulo}</h3>
    {entrada && <p className="mt-3 leading-[1.6] text-[#54605a]">{entrada}{referenciaItem === undefined && marca && <> {marca}</>}</p>}
    {lista && <ul className="mt-3.5 list-disc pl-[18px] leading-[1.7] text-[#54605a]">{lista.map((item, i) => <li key={item}>{item}{referenciaItem === i && marca && <> {marca}</>}</li>)}</ul>}
    {nota && <p className="mt-3.5 text-[#54605a]">{nota}</p>}
    {!entrada && !lista && marca && <p className="mt-3">{marca}</p>}
    {enlace && <p className="mt-3 leading-[1.6] text-[#54605a]"><a href={enlace.url} target={enlace.nuevaPestana ? '_blank' : undefined} rel={enlace.nuevaPestana ? 'noopener' : undefined}>{enlace.texto}</a></p>}
  </div>
}
