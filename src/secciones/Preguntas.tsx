// src/secciones/Preguntas.tsx
import { useId, useState } from 'react'
import Icono from '../global/Icono'
export default function Preguntas({ preguntas, editorial = false, abrirPrimera = false }: { preguntas: { pregunta: string; respuesta: string }[]; editorial?: boolean; abrirPrimera?: boolean }) {
  const [abiertas, setAbiertas] = useState<number[]>(abrirPrimera ? [0] : [])
  const id = useId()
  return <div className="border-b border-[#dbdfd5]">{preguntas.map(({ pregunta, respuesta }, i) => {
    const abierta = abiertas.includes(i)
    return <div className="border-t border-[#dbdfd5]" key={pregunta}>
      <button type="button" className={`flex w-full cursor-pointer items-center gap-3 py-4 text-left ${editorial ? 'text-[17px] font-semibold' : 'text-[15px] font-bold'}`} aria-expanded={abierta} aria-controls={`${id}-${i}`} onClick={() => setAbiertas(prev => abierta ? prev.filter(n => n !== i) : [...prev, i])}>
        {!editorial && <span className="font-mono text-[10px] text-[#54605a]">{String(i + 1).padStart(2, '0')}</span>}
        <span className="flex-1">{pregunta}</span><span className={`grid size-[30px] shrink-0 place-items-center rounded-full border ${abierta ? 'border-lima bg-lima' : 'border-[#dbdfd5]'}`}><Icono tipo={abierta ? 'menos' : 'mas'} /></span>
      </button><p id={`${id}-${i}`} hidden={!abierta} className="pb-4 text-[15px] leading-relaxed text-[#54605a]">{respuesta}</p>
    </div>
  })}</div>
}
