import t from '../contenido/Inicio'

export default function FranjaModulos() {
  return <div aria-hidden="true" className="group overflow-hidden bg-lima py-[18px] text-oscuro"><div className="flex w-max motion-safe:animate-cintillo group-hover:[animation-play-state:paused]">
    {[0, 1].map(n => <div key={n} className="flex items-center gap-[30px] pr-[30px] whitespace-nowrap">{t.modulos.tarjetas.map(({ titulo }) => <span key={titulo} className="flex items-center gap-[30px] text-[22px] font-semibold tracking-[-.01em] uppercase after:size-[9px] after:rotate-45 after:bg-oscuro">{titulo}</span>)}</div>)}
  </div></div>
}
