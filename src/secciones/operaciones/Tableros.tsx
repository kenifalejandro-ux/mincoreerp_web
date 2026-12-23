// src/secciones/operaciones/Tableros.tsx
// Las cuatro tarjetas «pantalla del ERP» de la historia operativa.
import type { CSSProperties, ReactNode } from 'react'
import Icono from '../../global/Icono'
import { tableros as d } from '../../contenido/OperacionesSecciones'
import { GraficoLecturas, IconoOps, MapaPeru, type TipoIconoOps } from './dibujos'

const mono = 'font-mono'

function Pildora({ aviso, oscuro, children }: { aviso?: boolean; oscuro?: boolean; children: ReactNode }) {
  const color = aviso ? 'bg-[#faead0] text-[#734719]' : oscuro ? 'bg-[#26392b] text-lima' : 'bg-[#e8efdc] text-[#34431b]'
  return <span className={`inline-block rounded-[4px] px-1.5 py-[3px] ${mono} text-[9px] leading-[1.35] ${color}`}>{children}</span>
}

function Tablero({ id, icono, ruta, demo, etiqueta, titulo, estado, oscuro, children }: {
  id: string; icono: TipoIconoOps; ruta: string[]; demo: string; etiqueta: string; titulo: string; estado: string; oscuro?: boolean; children: ReactNode
}) {
  const marco = oscuro ? 'border-[#314943] bg-[#132322] text-white' : 'border-[#c8d2c7] bg-[#f7f9f4] text-oscuro'
  return (
    <figure aria-labelledby={id} className={`m-0 w-full max-w-[520px] overflow-hidden rounded-2xl border shadow-[0_19px_44px_rgb(13_23_25/.10)] ${marco}`}>
      <div className={`flex items-center justify-between gap-[5px] bg-oscuro px-[13px] py-2.5 ${mono} text-[10px] text-[#e8eee6] max-[480px]:px-2 ${oscuro ? 'border-b border-[#334944]' : ''}`}>
        <span className="flex items-center gap-1.5"><IconoOps tipo={icono} className="size-3.5 text-lima" />{ruta[0]} <i className="not-italic text-[#a2b0a6]">/</i> {ruta[1]}</span>
        <span className="whitespace-nowrap text-[#bfcdc1]">{demo}</span>
      </div>
      <div className="p-[13px] max-[480px]:px-2">
        <div className="mb-[13px] flex items-center justify-between gap-2">
          <div>
            <span className={`${mono} text-[9px] tracking-[.07em] ${oscuro ? 'text-[#b4c5bc]' : 'text-[#566259]'}`}>{etiqueta}</span>
            <figcaption id={id} className="mt-[3px] text-[clamp(17px,2.1vw,25px)] leading-[1.1] font-extrabold tracking-[-.06em]">{titulo}</figcaption>
          </div>
          <Pildora oscuro={oscuro}>{estado}</Pildora>
        </div>
        {children}
      </div>
    </figure>
  )
}

const caja = 'rounded-md border border-[#dce3d8] bg-white'
const aviso = 'mt-[9px] flex items-center gap-1.5 rounded-md border border-[#dce3d8] bg-[#eef2e8] px-2 py-1.5 text-[10px] leading-[1.3] text-[#47544b]'

export function TableroUnidades() {
  const t = d.unidades
  return (
    <Tablero id="tablero-unidades" icono="unidad" {...t}>
      <div className="grid grid-cols-3 gap-1.5 max-[480px]:gap-1">
        {t.campos.map(([k, v]) => (
          <div key={k} className={`${caja} p-[7px] max-[480px]:p-1`}>
            <span className={`mb-[3px] block ${mono} text-[9px] leading-[1.3] text-[#556257]`}>{k}</span>
            <strong className="block text-[11px] leading-[1.3]">{v}</strong>
          </div>
        ))}
      </div>
      <div className={`mt-2 rounded-[7px] border border-[#dce3d8] bg-white p-2`}>
        <div className="flex items-start justify-between gap-1">
          <div>
            <span className={`${mono} text-[9px] tracking-[.07em] text-[#566259]`}>{t.grafico.etiqueta}</span>
            <strong className="block text-xl tracking-[-.06em]">{t.grafico.valor} <small className={`${mono} text-[10px] font-normal tracking-normal text-[#4e5a51]`}>{t.grafico.unidad}</small></strong>
          </div>
          <span className={`whitespace-nowrap ${mono} text-[8px] text-[#4e5a51]`}><i className="inline-block size-[7px] rounded-full bg-[#73801d]" /> {t.grafico.clave}</span>
        </div>
        <GraficoLecturas etiqueta="Lecturas de odómetro en ascenso del 14 al 17 de noviembre" />
        <div className={`flex justify-between ${mono} text-[8px] text-[#59645b]`}>{t.grafico.fechas.map((f) => <span key={f}>{f}</span>)}</div>
      </div>
      <div className="flex items-center gap-2 pt-2">
        <IconoOps tipo="cola" className="size-[15px] text-[#616f16]" />
        <div className="min-w-0 flex-1"><strong className="block text-[11px] leading-[1.32]">{t.historial.titulo}</strong><small className="block text-[10px] leading-[1.32] text-[#546055]">{t.historial.detalle}</small></div>
        <span className={`${mono} text-[9px] whitespace-nowrap text-[#4e5a51]`}>{t.historial.fecha}</span>
      </div>
    </Tablero>
  )
}

export function TableroViajes() {
  const t = d.viajes
  return (
    <Tablero id="tablero-viajes" icono="ruta" {...t}>
      <div role="group" aria-label="Recorrido del viaje" className="grid grid-cols-3 rounded-[7px] border border-[#dce3d8] bg-white px-[7px] py-[9px]">
        {t.paradas.map(([lugar, hora], i) => (
          <div key={lugar} className={`relative grid justify-items-center gap-[3px] text-center ${i < 2 ? `after:absolute after:top-[5px] after:left-1/2 after:w-full after:border-t after:border-[#7c8a2f] ${i === 1 ? 'after:border-dashed' : ''}` : ''}`}>
            <i className={`z-1 size-[11px] rounded-full border border-[#667425] ${i === 2 ? 'bg-white' : 'bg-lima'}`} />
            <strong className="text-[11px]">{lugar}</strong>
            <small className={`${mono} text-[8px] leading-[1.3] text-[#4e5a51]`}>{hora}</small>
          </div>
        ))}
      </div>
      <div className="mt-1">
        {t.eventos.map((e) => (
          <div key={e.hora + e.titulo} className="flex items-center gap-2 border-b border-[#dce3d8] py-2">
            <span className={`${mono} text-[9px] whitespace-nowrap text-[#4e5a51]`}>{e.hora}</span>
            <div className="min-w-0 flex-1"><strong className="block text-[11px] leading-[1.32]">{e.titulo}</strong><small className="block text-[10px] leading-[1.32] text-[#546055]">{e.detalle}</small></div>
            {e.pildora ? <Pildora aviso>{e.pildora}</Pildora> : <span className={`${mono} text-[9px] whitespace-nowrap text-[#4e5a51]`}>{e.marca}</span>}
          </div>
        ))}
      </div>
      <div className={aviso}><Icono tipo="check" clase="size-[13px]" />{t.aviso}</div>
    </Tablero>
  )
}

export function TableroCombustible() {
  const t = d.combustible
  return (
    <Tablero id="tablero-combustible" icono="combustible" {...t}>
      <div className="grid grid-cols-2 gap-1.5">
        {t.saldos.map((s, i) => (
          <div key={s.texto} className={`${caja} p-[7px]`}>
            <span className={`mb-[3px] block ${mono} text-[9px] leading-[1.3] text-[#556257]`}>{s.texto}</span>
            <strong className="block text-[21px] leading-[1.05] tracking-[-.06em]">{s.valor} <small className={`${mono} text-[10px] font-normal tracking-normal text-[#4e5a51]`}>L</small></strong>
            <div aria-hidden="true" className="mt-1.5 h-1 overflow-hidden rounded-sm bg-[#e5ebdf]"><i className={`block h-full ${i ? 'bg-[#56655c]' : 'bg-[#72801a]'}`} style={{ width: `${s.llenado}%` } as CSSProperties} /></div>
          </div>
        ))}
      </div>
      <div className={`mt-[7px] flex items-center justify-between gap-1.5 rounded-md bg-[#faead0] px-[7px] py-1.5 ${mono} text-[9px] text-[#70471b]`}>
        <span>{t.diferencia.texto}</span><strong className="text-[11px]">{t.diferencia.valor}</strong>
      </div>
      <table aria-label={t.tabla.aria} className="mt-[7px] w-full border-collapse text-left">
        <thead><tr>{t.tabla.columnas.map((c) => <th key={c} scope="col" className={`px-[3px] py-[5px] ${mono} text-[9px] font-normal text-[#526055]`}>{c}</th>)}</tr></thead>
        <tbody>
          {t.tabla.filas.map(([mov, cant, ctrl, alerta]) => (
            <tr key={mov}>
              <td className="border-t border-[#dce3d8] px-[3px] py-[5px] text-[10px] font-extrabold">{mov}</td>
              <td className="border-t border-[#dce3d8] px-[3px] py-[5px] text-[10px]">{cant}</td>
              <td className="border-t border-[#dce3d8] px-[3px] py-[5px] text-[10px]"><Pildora aviso={alerta}>{ctrl}</Pildora></td>
            </tr>
          ))}
        </tbody>
      </table>
    </Tablero>
  )
}

export function TableroControlTv() {
  const t = d.tv
  const panel = 'rounded-md border border-[#334944] bg-[#101e1e]'
  return (
    <Tablero id="tablero-tv" icono="tv" oscuro {...t}>
      <div className="grid grid-cols-[1.2fr_.8fr] gap-[7px]">
        <div className={`grid min-w-0 justify-items-center px-1 pt-1 pb-1.5 ${panel} bg-[radial-gradient(circle,#2a403a_1px,transparent_1px)] bg-size-[12px_12px]`}>
          <MapaPeru etiqueta="Mapa esquemático de Perú con marcas de ejemplo" />
          <span className={`${mono} text-center text-[8px] text-[#b3c5bb]`}>{t.mapa}</span>
        </div>
        <div className={`grid content-center px-[7px] max-[480px]:px-1 ${panel}`}>
          {t.estados.map(([texto, n, color], i) => (
            <div key={texto} className={`grid grid-cols-[6px_1fr_auto] items-center gap-[5px] py-1.5 text-[10px] text-[#d7e3db] ${i ? 'border-t border-[#334944]' : ''}`}>
              <i className="size-1.5 rounded-full" style={{ background: color }} /><span>{texto}</span><strong className={`${mono} text-[10px] font-normal text-white`}>{n}</strong>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-[9px] flex flex-wrap items-center gap-1.5 rounded-md border border-[#334944] bg-[#1c302b] px-2 py-1.5 text-[10px] leading-[1.3] text-[#d7e3db]">
        <strong className="text-white">{t.foco.unidad}</strong> <span>{t.foco.detalle}</span><small className={`ml-auto ${mono} text-[9px] text-[#efbf78]`}>{t.foco.alerta}</small>
      </div>
    </Tablero>
  )
}
