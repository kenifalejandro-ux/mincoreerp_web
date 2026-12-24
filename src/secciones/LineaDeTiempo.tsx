// src/secciones/LineaDeTiempo.tsx
import BarraCentral from '../global/BarraCentral'
export default function LineaDeTiempo({ eventos }: { eventos: readonly { fecha: string; titulo: string; parrafos: readonly string[] }[] }) {
  return <ol className="relative mt-10 max-w-[860px] min-[721px]:pl-11">
    <BarraCentral lateral />
    {eventos.map(({ fecha, titulo, parrafos }) => <li key={fecha} className="relative pb-11"><p className="font-mono text-[13px] leading-[1.4] font-medium tracking-[.08em] text-[#54605a] uppercase">{fecha}</p>
      <h3 className="tipo-h3 mt-2">{titulo}</h3>
      {parrafos.map(p => <p key={p} className="tipo-p mt-3.5 text-[#3a4441]">{p}</p>)}</li>)}
  </ol>
}
