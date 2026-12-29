// src/secciones/operaciones/Tableros.tsx
// Las cuatro pantallas del ERP de la historia operativa: unidades, viajes, combustible y Control TV.
import type { ReactNode } from 'react'
import { tableros as d } from '../../contenido/OperacionesSecciones'
import IconoErp, { type TipoIconoErp } from '../erp/IconoErp'
import { Aviso, Barra, Estado, Fila, Placa, Rotulo, Tabla, Tarjeta, type Tono } from '../erp/piezas'
import Ventana from '../erp/Ventana'
import { GraficoLecturas, MapaPeru } from './dibujos'

function Tablero({ id, demo, etiqueta, titulo, estado, tono, tema, children }: {
  id: string; demo: string; etiqueta: string; titulo: string; estado: string; tono: Tono; tema?: 'claro' | 'oscuro'; children: ReactNode
}) {
  return (
    <figure aria-labelledby={id} className="m-0 w-full max-w-[540px]">
      <Ventana aviso={demo} tema={tema}>
        <div className="mb-3 flex items-end justify-between gap-2">
          <div className="min-w-0"><Rotulo>{etiqueta}</Rotulo><figcaption id={id} className="mt-0.5 text-lg leading-tight font-bold tracking-[-.02em]">{titulo}</figcaption></div>
          <Estado tono={tono}>{estado}</Estado>
        </div>
        {children}
      </Ventana>
    </figure>
  )
}

export function TableroUnidades() {
  const t = d.unidades
  return (
    <Tablero id="tablero-unidades" tono="ok" {...t}>
      <Tarjeta clase="grid grid-cols-2 gap-x-3 gap-y-2.5 p-3">
        {t.campos.map(([icono, k, v]) => (
          <div key={k} className="flex min-w-0 items-start gap-2"><IconoErp tipo={icono as TipoIconoErp} clase="mt-0.5 size-3.5 text-e-lima" /><div className="min-w-0"><span className="block text-[10px] leading-snug text-e-tenue">{k}</span><strong className="block text-xs leading-snug">{v}</strong></div></div>
        ))}
      </Tarjeta>
      <Tarjeta clase="mt-2 p-3">
        <div className="flex items-start justify-between gap-2">
          <div><Rotulo>{t.grafico.etiqueta}</Rotulo><strong className="block text-xl leading-tight tabular-nums">{t.grafico.valor} <small className="text-[11px] font-medium text-e-tenue">{t.grafico.unidad}</small></strong></div>
          <span className="flex items-center gap-1.5 text-[10px] whitespace-nowrap text-e-tenue"><i className="size-2 rounded-full bg-erp" />{t.grafico.clave}</span>
        </div>
        <GraficoLecturas etiqueta="Lecturas de odómetro en ascenso del 14 al 17 de noviembre" />
        <div className="mt-1 flex justify-between text-[10px] text-e-tenue">{t.grafico.fechas.map((f) => <span key={f}>{f}</span>)}</div>
      </Tarjeta>
      <Rotulo clase="mt-3 mb-1">{t.historial.titulo}</Rotulo>
      <Tarjeta clase="px-3">{t.historial.filas.map(([siglas, nombre, nota, estado], i) => <Fila key={nombre} marca={siglas} titulo={nombre} nota={nota} clase="py-2" derecha={<Estado tono={i ? 'neutro' : 'ok'}>{estado}</Estado>} />)}</Tarjeta>
    </Tablero>
  )
}

export function TableroViajes() {
  const t = d.viajes
  return (
    <Tablero id="tablero-viajes" tono="info" {...t}>
      <Tarjeta>
        <div className="flex items-center gap-2.5"><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-erp text-erp-tinta"><IconoErp tipo="volquete" /></span><strong className="min-w-0 flex-1 text-[13px]">{t.tarjeta.conductor}</strong><Placa>{t.tarjeta.unidad}</Placa></div>
        <div role="group" aria-label="Recorrido del viaje" className="mt-3">
          <div className="flex justify-between text-[11px] font-semibold">{t.paradas.map((p) => <span key={p}>{p}</span>)}</div>
          <div className="relative mt-3 mb-2.5">
            <Barra valor={t.avance} clase="h-2" />
            <i className="absolute top-1/2 left-1/2 size-2.5 -translate-1/2 rounded-full border-2 border-e-papel bg-[#64748b]" />
            <span style={{ left: `${t.avance}%` }} className="absolute top-1/2 grid size-6 -translate-1/2 place-items-center rounded-lg border border-erp bg-oscuro text-erp"><IconoErp tipo="volquete" clase="size-3.5" /></span>
          </div>
          <div className="flex justify-between text-[10px] text-e-tenue"><span>{t.tarjeta.salio}</span><span>{t.tarjeta.llega}</span></div>
        </div>
      </Tarjeta>
      <Rotulo clase="mt-3 mb-1">{t.movimientos}</Rotulo>
      <Tarjeta clase="mb-2 px-3">
        {t.eventos.map((e) => <Fila key={e.hora} icono={e.icono as TipoIconoErp} tono={e.icono === 'alerta' ? 'alerta' : 'lima'} titulo={e.titulo} nota={e.detalle} clase="py-2" derecha={<span className="text-[11px] text-e-tenue tabular-nums">{e.hora}</span>} />)}
      </Tarjeta>
      <Aviso tono="neutro" icono="nube">{t.aviso}</Aviso>
    </Tablero>
  )
}

export function TableroCombustible() {
  const t = d.combustible
  return (
    <Tablero id="tablero-combustible" tono="info" {...t}>
      <div className="grid grid-cols-2 gap-2">
        {t.saldos.map((s, i) => (
          <Tarjeta key={s.texto}>
            <span className="block text-[11px] leading-snug text-e-tenue">{s.texto}</span>
            <strong className="mt-0.5 mb-2 block text-[22px] leading-tight tabular-nums">{s.valor} <small className="text-[11px] font-medium text-e-tenue">L</small></strong>
            <Barra valor={s.llenado} tono={i ? 'neutro' : 'lima'} />
          </Tarjeta>
        ))}
      </div>
      <div className="my-2"><Aviso><span className="flex justify-between gap-2"><span>{t.diferencia.texto}</span><strong>{t.diferencia.valor}</strong></span></Aviso></div>
      <Tabla etiqueta={t.tabla.aria} columnas={t.tabla.columnas} filas={t.tabla.filas.map(([mov, cant, ctrl, alerta]) => [<b key="m">{mov}</b>, cant, <Estado key="c" tono={alerta ? 'alerta' : 'ok'}>{ctrl}</Estado>])} />
    </Tablero>
  )
}

export function TableroControlTv() {
  const t = d.tv
  return (
    <Tablero id="tablero-tv" tono="neutro" tema="oscuro" {...t}>
      <div className="grid grid-cols-2 gap-2 @min-[420px]:grid-cols-[1.2fr_.8fr]">
        <div className="grid min-w-0 justify-items-center rounded-xl border border-e-linea bg-e-hondo bg-[radial-gradient(circle,#33415599_1px,transparent_1px)] bg-size-[12px_12px] px-1 pt-2 pb-2">
          <MapaPeru etiqueta="Mapa de Perú con unidades de ejemplo" /><span className="mt-1 text-center text-[10px] text-e-tenue">{t.mapa}</span>
        </div>
        <Tarjeta clase="grid content-center px-2.5">
          {t.estados.map(([texto, n, color]) => (
            <div key={texto} className="grid grid-cols-[8px_1fr_auto] items-center gap-2 border-e-linea py-2 text-[11px] not-last:border-b"><i className="size-2 rounded-full" style={{ background: color }} /><span>{texto}</span><strong className="text-sm tabular-nums">{n}</strong></div>
          ))}
        </Tarjeta>
      </div>
      <Tarjeta clase="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 px-3 py-2 text-[11px]"><Placa>{t.foco.unidad}</Placa><span className="text-e-tenue">{t.foco.detalle}</span><span className="ml-auto"><Estado tono="alerta">{t.foco.alerta}</Estado></span></Tarjeta>
    </Tablero>
  )
}
