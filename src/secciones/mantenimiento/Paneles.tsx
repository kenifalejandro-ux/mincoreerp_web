// src/secciones/mantenimiento/Paneles.tsx
// Las cuatro pantallas del recorrido: centro de mantenimiento, checklist, orden de trabajo y preventivo.
import { paneles as d } from '../../contenido/MantenimientoSecciones'
import Panel from '../ecosistema/Panel'
import IconoErp, { type TipoIconoErp } from '../erp/IconoErp'
import { Aviso, Barra, Cifra, Estado, Fila, Placa, Rotulo, Tabla, Tarjeta, type Tono } from '../erp/piezas'

const tonoDe = (t: string) => t as Tono

export function PanelFlota() {
  const t = d.flota
  return (
    <Panel cabecera={t.cabecera} pie={t.pie} icono="panel">
      <div className="grid grid-cols-2 gap-2">{t.cifras.map(([titulo, valor, nota, icono, tono]) => <Cifra key={titulo} titulo={titulo} valor={valor} nota={nota} icono={icono as TipoIconoErp} tono={tonoDe(tono)} />)}</div>
      <Tarjeta clase="mt-2 px-3 pt-3 pb-1">
        <Rotulo>{t.titulo}</Rotulo>
        {t.filas.map(([placa, estado, motivo, tono]) => <Fila key={placa} titulo={<Placa>{placa}</Placa>} nota={<span className="mt-1 block">{motivo}</span>} derecha={<Estado tono={tonoDe(tono)}>{estado}</Estado>} />)}
      </Tarjeta>
    </Panel>
  )
}

export function PanelChecklist() {
  const t = d.checklist
  return (
    <Panel cabecera={t.cabecera} pie={t.pie} icono="checklist">
      <div className="mb-2 flex items-center justify-between gap-2"><Placa>{t.titulo[0]}</Placa><span className="text-[11px] text-e-tenue">{t.titulo[1]}</span></div>
      <Tarjeta clase="px-3 py-1">{t.lineas.map(([n, s, e, tono]) => <Fila key={n} icono={tono === 'ok' ? 'check' : tono === 'mal' ? 'camara' : 'alerta'} tono={tonoDe(tono)} titulo={n} nota={s} derecha={<Estado tono={tonoDe(tono)}>{e}</Estado>} />)}</Tarjeta>
      <div className="mt-2"><Aviso tono="mal"><strong className="block">{t.accion[0]}</strong>{t.accion[1]}</Aviso></div>
    </Panel>
  )
}

export function PanelOrden() {
  const t = d.orden
  return (
    <Panel cabecera={t.cabecera} pie={t.pie} icono="llave">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2"><div><Rotulo>{t.titulo[0]}</Rotulo><strong className="text-[15px]">{t.titulo[1]}</strong></div><Estado tono="info">{t.titulo[2]}</Estado></div>
      <Tarjeta clase="p-3">
        <ol>
          {t.flujo.map(([a, b, hecho], i) => (
            <li key={a} className="relative flex gap-2.5 pb-3 last:pb-0 not-last:before:absolute not-last:before:top-5 not-last:before:bottom-0 not-last:before:left-[9px] not-last:before:w-0.5 not-last:before:bg-e-linea">
              <span className={`relative grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-bold ${hecho ? 'bg-[#047857] text-white' : i === 3 ? 'bg-erp text-erp-tinta' : 'bg-e-hondo text-e-tenue'}`}>{hecho ? <IconoErp tipo="check" clase="size-3" /> : i + 1}</span>
              <span className="min-w-0"><strong className="block text-xs leading-snug">{a}</strong><span className="block text-[11px] leading-snug text-e-tenue">{b}</span></span>
            </li>
          ))}
        </ol>
      </Tarjeta>
      <div className="mt-2 grid grid-cols-2 gap-2">{t.celdas.map(([k, v], i) => <Tarjeta key={k} clase="flex items-center gap-2 p-2.5"><IconoErp tipo={i ? 'reloj' : 'usuario'} clase="size-4 text-e-lima" /><div className="min-w-0"><p className="text-[10px] text-e-tenue">{k}</p><strong className="text-xs">{v}</strong></div></Tarjeta>)}</div>
    </Panel>
  )
}

export function PanelPreventivo() {
  const t = d.preventivo
  return (
    <Panel cabecera={t.cabecera} pie={t.pie} icono="calendario">
      <div className="mb-2.5 flex flex-wrap gap-x-3 gap-y-1">{t.leyenda.map(([l, tono]) => <Estado key={l} tono={tonoDe(tono)}>{l}</Estado>)}</div>
      <Tabla etiqueta={t.cabecera[0]} columnas={t.columnas} filas={t.filas.map(([unidad, nivel, falta, avance, estado, tono]) => [<Placa key="u">{unidad}</Placa>, <b key="n">{nivel}</b>, <span key="f" className="block min-w-16">{falta}<Barra valor={Number(avance)} tono={tono === 'ok' ? 'lima' : tonoDe(tono)} clase="mt-1 h-1.5" /></span>, <Estado key="e" tono={tonoDe(tono)}>{estado}</Estado>])} />
      <div className="mt-2"><Aviso tono="neutro" icono="caja">{t.nota}</Aviso></div>
    </Panel>
  )
}
