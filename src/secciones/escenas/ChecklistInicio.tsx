// src/secciones/escenas/ChecklistInicio.tsx
import t from '../../contenido/Inicio'
import Celular from '../erp/Celular'
import IconoErp from '../erp/IconoErp'
import { CabeceraPasos, PieMovil, Pregunta } from '../erp/movil'

export default function ChecklistInicio() {
  const c = t.checklist
  return <div aria-hidden="true" className="relative grid min-h-[620px] place-items-center overflow-hidden bg-[#142021] bg-[linear-gradient(rgb(255_255_255/.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.04)_1px,transparent_1px)] bg-size-[48px_48px] px-5 py-14">
    {['size-[760px]', 'size-[560px]', 'size-[360px]'].map(alto => <span key={alto} className={`absolute top-1/2 left-1/2 -translate-1/2 rounded-full border border-lima/16 ${alto}`} />)}
    <div className="relative z-1 w-full max-w-[300px]">
      <Celular>
        <CabeceraPasos titulo={c.titulo} nota={c.unidad} paso={2} total={4} />
        <div className="grid gap-2 p-3">
          <div className="flex items-baseline justify-between gap-2"><strong className="text-sm">{c.seccion}</strong><small className="text-[10px] text-e-tenue">{c.progreso}</small></div>
          {c.puntos.map(({ texto, critica, malo }) => <Pregunta key={texto} texto={texto} critica={critica ? c.critica : undefined} malo={malo} foto={malo ? c.foto : undefined} />)}
        </div>
        <PieMovil>{c.continuar}</PieMovil>
      </Celular>
      <div className="absolute right-0 -bottom-7 z-2 flex items-center gap-2.5 rounded-xl bg-lima px-4 py-3 text-oscuro shadow-[0_14px_30px_rgb(2_6_8/.4)] min-[1100px]:-right-24 min-[1100px]:bottom-20"><IconoErp tipo="nube" clase="size-6" /><div><strong className="block text-xs">{c.sincronizado}</strong><p className="text-[11px]">{c.cuando}</p></div></div>
    </div>
  </div>
}
