// src/secciones/mantenimiento/Paneles.tsx
// Los cuatro tableros ilustrativos del recorrido: flota, checklist, orden de trabajo y preventivo.
import { paneles as d } from '../../contenido/MantenimientoSecciones'
import Panel from '../ecosistema/Panel'
import { IconoMant, type TipoMant } from './iconos'

const mono = 'font-mono'
const marco = (icono: TipoMant) => <IconoMant tipo={icono} className="size-4 text-[#7a8c46]" />
const rotulo = `${mono} text-[9px] uppercase`

export function PanelFlota() {
  const t = d.flota
  const colores = ['bg-[#819d59]', 'bg-[#c39146]', 'bg-[#c76a58]']
  return (
    <Panel cabecera={t.cabecera} pie={t.pie} icono={marco('rejilla')}>
      <div className="mb-[15px] flex items-end justify-between gap-3"><div><span className={`${mono} text-[10px] text-[#4d5c55]`}>{t.titulo[0]}</span><br /><strong className="text-[19px] tracking-[-.04em] text-[#1c2a24]">{t.titulo[1]}</strong></div><small className={`${rotulo} text-[#79857a]`}>{t.titulo[2]}</small></div>
      <div className="grid gap-[9px]">
        {t.filas.map(([n, s], i) => (
          <div key={n} className="grid grid-cols-[8px_minmax(0,1fr)_auto] items-center gap-2.5 rounded-[9px] border border-[#e6ebe4] bg-[#fbfcf9] px-3 py-[13px] min-[381px]:grid-cols-[8px_minmax(0,1fr)_minmax(0,1fr)_auto]">
            <i className={`size-[7px] rounded-full ${colores[i]}`} /><strong className="text-xs text-[#27352d]">{n}</strong><small className="text-[10px] text-[#5d6a5f] max-[380px]:col-span-2 max-[380px]:col-start-2 max-[380px]:row-start-2">{s}</small><em className={`${mono} text-[9px] text-[#657064] not-italic`}>{t.estado}</em>
          </div>
        ))}
      </div>
      <div className="mt-[13px] grid grid-cols-[1fr_auto] gap-2.5 border-l-[3px] border-lima bg-[#f3f5eb] p-3.5">
        <div><strong className="text-[11px] text-[#26332b]">{t.motivo[0]}</strong><p className="mt-1 text-[10px] leading-normal text-[#5d6a5f]">{t.motivo[1]}</p></div><span className={`self-center ${mono} text-[9px] text-[#657064]`}>{t.motivo[2]}</span>
      </div>
    </Panel>
  )
}

export function PanelChecklist() {
  const t = d.checklist
  return (
    <Panel cabecera={t.cabecera} pie={t.pie} icono={marco('portapapeles')}>
      <div className="mb-3.5 flex items-center justify-between gap-3"><strong className="text-sm text-[#24322a]">{t.titulo[0]}</strong><span className={`${rotulo} text-[#5d6a5f]`}>{t.titulo[1]}</span></div>
      <div className="border-t border-[#e6ebe4]">
        {t.lineas.map(([n, s, e, aviso]) => (
          <div key={n} className="grid grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-2.5 border-b border-[#e6ebe4] px-0.5 py-[13px]">
            <span className={`grid size-6 place-items-center rounded-full ${aviso ? 'bg-[#fbefe7] text-[#bb6947]' : 'bg-[#edf2e4] text-[#637d3d]'}`}><svg viewBox="0 0 24 24" className="size-[13px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d={aviso ? 'M12 9v4m0 4h.01M10.3 3.9l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3.1l-8-14a2 2 0 0 0-3.4 0Z' : 'm5 12 4 4L19 6'} /></svg></span>
            <div><strong className="text-[11px] text-[#2e3b32]">{n}</strong><small className="mt-[3px] block text-[9px] text-[#5d6a5f]">{s}</small></div>
            <span className={`${rotulo} ${aviso ? 'text-[#af5e40]' : 'text-[#6e7b70]'}`}>{e}</span>
          </div>
        ))}
      </div>
      <div className="mt-[15px] flex items-center justify-between gap-3.5 rounded-[9px] bg-[#142326] p-3.5 text-white">
        <div className="grid gap-1"><small className={`${rotulo} text-[#c0ccb9]`}>{t.accion[0]}</small><strong className="text-xs">{t.accion[1]}</strong></div><span className={`${rotulo} text-lima`}>{t.accion[2]}</span>
      </div>
    </Panel>
  )
}

export function PanelOrden() {
  const t = d.orden
  return (
    <Panel cabecera={t.cabecera} pie={t.pie} icono={marco('llave')}>
      <div className="flex items-center justify-between gap-3 border-b border-[#e7ebe5] pb-[15px]">
        <div className="grid gap-1"><small className={`${rotulo} text-[#5d6a5f]`}>{t.titulo[0]}</small><strong className="text-lg tracking-[-.04em] text-[#1d2b24]">{t.titulo[1]}</strong></div>
        <span className={`rounded-[4px] bg-[#eef2e6] px-2 py-1.5 ${rotulo} text-[#687d3e]`}>{t.titulo[2]}</span>
      </div>
      <ol className="mt-[17px] mb-[15px] ml-2 grid">
        {t.flujo.map(([a, b, hecho]) => (
          <li key={a} className={`relative min-h-[43px] pb-3.5 pl-[27px] text-[10px] leading-[1.45] text-[#4d5c55] before:absolute before:top-0.5 before:left-0 before:size-[11px] before:rounded-full before:border-2 before:content-[''] after:absolute after:top-[15px] after:bottom-0 after:left-1.5 after:w-px after:bg-[#dce3d9] after:content-[''] last:after:hidden ${hecho ? 'before:border-[#91a45e] before:bg-lima' : 'before:border-[#c9d3c7] before:bg-white'}`}>
            <strong className="block text-[10px] text-[#29372e]">{a}</strong>{b}
          </li>
        ))}
      </ol>
      <div className="grid grid-cols-2 gap-2">
        {t.celdas.map(([k, v]) => <div key={k} className="rounded-lg border border-[#e6ebe4] bg-[#fafbf8] p-[11px]"><small className={`block ${mono} text-[8px] text-[#5d6a5f] uppercase`}>{k}</small><strong className="mt-[5px] block text-[10px] text-[#2d3a31]">{v}</strong></div>)}
      </div>
    </Panel>
  )
}

const estados: Record<string, string> = { '': 'bg-[#a4bc6a]', soon: 'bg-[#d6ad65]', overdue: 'bg-[#c87561]' }

export function PanelPreventivo() {
  const t = d.preventivo
  return (
    <Panel cabecera={t.cabecera} pie={t.pie} icono={marco('calendario')}>
      <div className="mb-3.5 flex items-end justify-between gap-3"><div><span className={`${mono} text-[10px] text-[#4d5c55]`}>{t.titulo[0]}</span><br /><strong className="text-lg tracking-[-.04em] text-[#1d2b24]">{t.titulo[1]}</strong></div><span className={`${rotulo} text-[#5d6a5f]`}>{t.titulo[2]}</span></div>
      <div className="mb-[13px] flex flex-wrap gap-3">{t.leyenda.map((l, i) => <span key={l} className="flex items-center gap-1.5 text-[9px] text-[#5d6a5f]"><i className={`block size-[7px] rounded-xs ${Object.values(estados)[i]}`} />{l}</span>)}</div>
      <table className="w-full border-collapse">
        <thead><tr>{t.columnas.map((c) => <th key={c} className={`border-b border-[#e4eae2] px-[5px] py-[9px] text-left ${mono} text-[8px] font-normal text-[#5d6a5f] uppercase`}>{c}</th>)}</tr></thead>
        <tbody>
          {t.filas.map(([n, e, k]) => (
            <tr key={n}><td className="border-b border-[#edf0eb] px-[5px] py-3 text-[10px] font-extrabold text-[#25332a]">{n}</td><td className="border-b border-[#edf0eb] px-[5px] py-3 text-[10px] text-[#4d594f]"><span className="inline-flex items-center gap-[5px] whitespace-nowrap"><i className={`size-1.5 rounded-xs ${estados[k]}`} />{e}</span></td></tr>
          ))}
        </tbody>
      </table>
      <div className="mt-3.5 border-l-[3px] border-lima bg-[#f3f5eb] px-[13px] py-3 text-[10px] leading-[1.6] text-[#4d5c55]">{t.nota}</div>
    </Panel>
  )
}
