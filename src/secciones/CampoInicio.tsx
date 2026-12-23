import t from '../contenido/Inicio'
import BarraCentral from '../global/BarraCentral'
import Etiqueta from './Etiqueta'
import ChecklistInicio from './escenas/ChecklistInicio'

export default function CampoInicio() {
  return <section id="campo" className="relative isolate grid scroll-mt-24 bg-oscuro text-blanco min-[901px]:min-h-[680px] min-[901px]:grid-cols-2">
    <div className="flex flex-col justify-center px-margen pt-20 pb-[70px]"><Etiqueta tono="oscuro">{t.campo.etiqueta}</Etiqueta>
      <h2 className="mt-[26px] text-[clamp(43px,6vw,84px)] leading-[.98] font-medium tracking-[-.065em]">{t.campoTitulo[0]}<em className="block text-lima not-italic">{t.campoTitulo[1]}</em></h2>
      <p className="mt-7 max-w-[520px] leading-[1.6] text-blanco/72">{t.campo.entrada}</p>
      <ol className="mt-12 border-t border-blanco/15">{t.campo.tarjetas.map(({ titulo, descripcion }, i) => <li key={titulo} className="grid grid-cols-[70px_1fr] border-b border-blanco/15 py-[22px]"><b className="font-mono text-[26px] font-medium text-lima">0{i + 1}</b><div><strong className="block text-[13px] tracking-[.08em] uppercase">{titulo}</strong><p className="mt-1.5 text-[13px] text-blanco/60">{descripcion}</p></div></li>)}</ol>
    </div>
    <ChecklistInicio /><BarraCentral superficie="oscuro" portada />
  </section>
}
