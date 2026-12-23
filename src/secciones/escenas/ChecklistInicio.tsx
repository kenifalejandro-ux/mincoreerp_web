import t from '../../contenido/Inicio'
import Icono from '../../global/Icono'

export default function ChecklistInicio() {
  const c = t.checklist
  return <div aria-hidden="true" className="relative grid min-h-[490px] place-items-center overflow-hidden bg-[#151f21] bg-[linear-gradient(rgb(255_255_255/.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.04)_1px,transparent_1px)] bg-size-[48px_48px] min-[901px]:min-h-[620px]">
    {['size-[760px]', 'size-[560px]', 'size-[360px]'].map(alto => <span key={alto} className={`absolute top-1/2 left-1/2 -translate-1/2 rounded-full border border-lima/16 ${alto}`} />)}
    <div className="relative z-1 h-[450px] w-[min(260px,90%)] rounded-[44px] border-8 border-[#1d2a2d] bg-[#f4f5f2] px-[22px] pt-14 text-oscuro shadow-[0_40px_80px_rgb(0_0_0/.5)] before:absolute before:top-3.5 before:left-1/2 before:h-[22px] before:w-24 before:-translate-x-1/2 before:rounded-xl before:bg-[#1d2a2d] min-[901px]:h-[600px] min-[901px]:w-[300px]">
      <h3 className="text-[17px] font-bold">{c.titulo}</h3><small className="mt-1.5 block text-[11px] text-[#545756]">{c.unidad}</small>
      <div className="mt-[22px] mb-2 h-1 overflow-hidden rounded bg-[#dbdfd5]"><span className="block h-full w-[72%] bg-oscuro" /></div>
      <small className="block text-[11px] text-[#545756]">{c.progreso}</small>
      {c.puntos.map((punto, i) => <div key={punto} className="mt-3 flex items-center justify-between gap-2 border border-[#dbdfd5] bg-blanco p-4 text-xs"><span>{punto}</span><i className={`grid size-[26px] shrink-0 place-items-center rounded-full font-bold not-italic ${i === 2 ? 'bg-oscuro text-lima' : 'bg-lima'}`}>{i === 2 ? '!' : <Icono tipo="calidad" clase="size-3" />}</i></div>)}
      <p className="mt-7 bg-lima p-3.5 text-center text-xs font-bold">{c.continuar}</p>
    </div>
    <div className="absolute right-[5%] bottom-[6%] z-2 flex items-center gap-3 bg-lima px-[18px] py-3.5 text-oscuro min-[901px]:right-[8%] min-[901px]:bottom-[14%]"><Icono tipo="nube" clase="size-[26px]" /><div><strong className="block text-xs">{c.sincronizado}</strong><p className="text-[11px]">{c.cuando}</p></div></div>
  </div>
}
