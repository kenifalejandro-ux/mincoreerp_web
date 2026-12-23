import t from '../contenido/Inicio'

export default function CentroControlInicio() {
  const c = t.tablero
  return <div className="mt-[clamp(40px,6.25vw,90px)] grid bg-fondo-claro min-[801px]:min-h-[260px] min-[801px]:grid-cols-[.8fr_1.5fr_.7fr]">
    <div className="grid place-items-center py-8 min-[801px]:border-r min-[801px]:border-[#dbdfd5]">
      <div className="relative size-[150px] rounded-full border border-[#9fa7a0] before:absolute before:inset-6 before:rounded-full before:border before:border-[#c3c9c2] after:absolute after:inset-[52px] after:rounded-full after:border after:border-[#c3c9c2]">
        <span className="absolute top-1/2 left-1/2 h-px w-[68px] origin-left -rotate-[35deg] bg-[#758600]" />
        {['top-[45px] left-[38px]', 'top-[73px] right-[25px]', 'bottom-7 left-[67px]'].map(pos => <span key={pos} className={`absolute z-1 size-2.5 rounded-full border-[3px] border-lima bg-oscuro ${pos}`} />)}
        <strong className="absolute -bottom-[7px] left-1/2 z-2 -translate-x-1/2 bg-oscuro px-[9px] py-1 font-mono text-[8px] tracking-[.13em] text-lima">{c.vivo}</strong>
      </div>
    </div>
    <div className="self-center px-[8%] py-10"><span className="font-mono text-[9px] tracking-[.13em] text-[#54605a] uppercase">{c.etiqueta}</span><h2 className="mt-[18px] text-[clamp(22px,2.4vw,36px)] leading-tight font-medium tracking-[-.04em]">{c.titulo}</h2></div>
    <div className="flex flex-col items-center justify-center border-t border-[#dbdfd5] p-5 text-center min-[801px]:border-t-0 min-[801px]:border-l"><strong className="text-[clamp(38px,4vw,60px)] font-medium tracking-[-.06em]">{c.numero}</strong><span className="mt-1.5 text-[11px] text-[#54605a]">{c.indicador}</span></div>
  </div>
}
