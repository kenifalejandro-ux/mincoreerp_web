// src/secciones/proveedores/Tableros.tsx
// Los cuatro paneles ilustrativos del recorrido del proveedor (ficha, requisitos, consulta y seguimiento).
import { tableros as d } from '../../contenido/ProveedoresSecciones'
import Panel from '../ecosistema/Panel'

const mono = 'font-mono'
const etiqueta = `${mono} text-xs leading-normal tracking-[.06em] text-[#899489]`

const celda = 'grid gap-1.5 border border-[#e5eae2] bg-[#fbfcf9] p-2.5'

export function PanelFicha() {
  const t = d.ficha
  return (
    <Panel cabecera={t.cabecera} pie={t.pie}>
      <div className="mb-3 flex items-end justify-between gap-2.5">
        <div className="grid gap-[5px]"><span className={etiqueta}>{t.titulo[0]}</span><strong className="text-[15px] tracking-[-.03em] text-[#24342a]">{t.titulo[1]}</strong></div>
        <span className="border border-[#d8dfcc] px-1.5 py-[3px] font-mono text-[9px] text-[#82934d]">{t.titulo[2]}</span>
      </div>
      <div className="grid gap-2 min-[621px]:grid-cols-2">
        {t.celdas.map(([k, v]) => <div key={k} className={`${celda} min-h-[65px]`}><small className={etiqueta}>{k}</small><strong className="text-sm text-[#344238]">{v}</strong></div>)}
        <div className={`${celda} min-h-[52px] min-[621px]:col-span-full`}><small className={etiqueta}>{t.ancha[0]}</small><strong className="text-sm text-[#344238]">{t.ancha[1]}</strong></div>
      </div>
      <div className="mt-3 flex justify-between gap-2 border-t border-[#e7ece5] pt-3 text-[9px] text-[#788478]"><span>{t.cierre[0]}</span><strong className="font-mono text-[#535f17]">{t.cierre[1]}</strong></div>
    </Panel>
  )
}

export function PanelRequisitos() {
  const t = d.requisitos
  return (
    <Panel cabecera={t.cabecera} pie={t.pie}>
      <div className="flex gap-[7px] border-b border-[#e6ebe4] pb-2.5">
        {t.pestanas.map((p, i) => <span key={p} className={`px-2 py-1.5 ${mono} text-[10px] ${i ? 'text-[#879287]' : 'bg-[#eef2e4] text-[#26372b]'}`}>{p}</span>)}
      </div>
      {t.filas.map(([a, b, c], i) => (
        <div key={a} className="grid grid-cols-[24px_1fr_auto] items-center gap-2 border-b border-[#edf0ea] py-2.5">
          <i className={`${mono} text-[10px] text-[#535f17] not-italic`}>{String(i + 1).padStart(2, '0')}</i>
          <span className="grid gap-[3px]"><strong className="text-sm text-[#344238]">{a}</strong><small className="text-xs text-[#4d5c55]">{b}</small></span>
          <b className={`${mono} text-[10px] font-normal text-[#6c7a5e]`}>{c}</b>
        </div>
      ))}
      <div className="mt-3 flex items-center justify-between gap-2.5 bg-[#f2f5e8] p-[11px]">
        <div className="grid gap-1"><small className={`${mono} text-[10px] text-[#535f17]`}>{t.flujo[0]}</small><strong className="text-sm text-[#354332]">{t.flujo[1]}</strong></div>
        <span className={`${mono} text-[10px] text-[#82632c]`}>{t.flujo[2]}</span>
      </div>
    </Panel>
  )
}

export function PanelConsulta() {
  const t = d.consulta
  return (
    <Panel cabecera={t.cabecera} pie={t.pie}>
      <div className="mb-3 grid gap-[5px]"><small className={etiqueta}>{t.titulo[0]}</small><strong className="text-[15px] tracking-[-.03em] text-[#24342a]">{t.titulo[1]}</strong></div>
      <div className="grid gap-2 min-[381px]:grid-cols-2">
        {t.areas.map(([s, n, x]) => (
          <div key={n} className="grid grid-cols-[27px_minmax(0,1fr)] items-center gap-x-2 gap-y-[3px] border border-[#e4eae2] bg-[#fbfcf9] p-2.5">
            <span className={`row-span-2 grid size-[26px] place-items-center rounded-[5px] bg-[#edf2e2] ${mono} text-[10px] text-[#647849]`}>{s}</span>
            <strong className="text-sm text-[#334237]">{n}</strong><small className="text-xs leading-[1.3] text-[#4d5c55]">{x}</small>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2.5 bg-[#142326] p-[11px] text-white">
        <span className="grid size-[26px] place-items-center rounded-[5px] bg-lima text-[#142326]">{t.fuente[0]}</span>
        <div className="grid min-w-0 flex-1 gap-1"><small className={`${mono} text-[10px] text-[#adbdad]`}>{t.fuente[1]}</small><strong className="text-xs [overflow-wrap:anywhere]">{t.fuente[2]}</strong></div>
        <span className={`${mono} text-[10px] text-lima`}>{t.fuente[3]}</span>
      </div>
      <p className="mt-[9px] text-xs text-[#4d5c55]">{t.extra}</p>
    </Panel>
  )
}

export function PanelSeguimiento() {
  const t = d.seguimiento
  return (
    <Panel cabecera={t.cabecera} pie={t.pie}>
      <div className="grid items-center gap-2 min-[621px]:grid-cols-[1fr_20px_1fr]">
        {t.tarjetas.flatMap(([k, v, ls], i) => [
          ...(i ? [<i key={`f${i}`} className={`${mono} text-center text-sm text-[#89977e] not-italic max-[620px]:rotate-90`}>→</i>] : []),
          <div key={k} className={`grid min-h-[110px] gap-[7px] border p-3 ${i ? 'border-[#d6e1bd] bg-[#f6f8ef]' : 'border-[#e0e6dc] bg-[#fbfcf9]'}`}>
            <small className={`${mono} text-[10px] text-[#535f17]`}>{k}</small><strong className="text-sm text-[#304034]">{v}</strong>
            {ls.map((l) => <span key={l} className="text-xs text-[#4d5c55]">{l}</span>)}
          </div>,
        ])}
      </div>
      <div className="mt-[17px] mb-[9px] grid gap-[5px]"><small className={etiqueta}>{t.evaluacion[0]}</small><strong className="text-[15px] tracking-[-.03em] text-[#24342a]">{t.evaluacion[1]}</strong></div>
      <div className="grid grid-cols-2 gap-1.5 min-[621px]:grid-cols-3">{t.criterios.map((c) => <span key={c} className="bg-[#f1f4eb] px-[7px] py-[9px] text-center text-sm text-[#56664a]">{c}</span>)}</div>
      <div className="mt-3 flex items-center gap-2.5 border-l-2 border-lima bg-[#f6f7f1] p-[11px]">
        <span className="text-lg text-[#718444]">{t.renovacion[0]}</span>
        <div className="grid gap-1"><small className={`${mono} text-[10px] text-[#535f17]`}>{t.renovacion[1]}</small><strong className="text-xs text-[#354332]">{t.renovacion[2]}</strong></div>
      </div>
    </Panel>
  )
}
