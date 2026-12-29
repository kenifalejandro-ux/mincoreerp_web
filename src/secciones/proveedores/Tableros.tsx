// src/secciones/proveedores/Tableros.tsx
// Las cuatro pantallas del recorrido del proveedor (ficha, requisitos, directorio y compra), como en el ERP.
import { tableros as d } from '../../contenido/ProveedoresSecciones'
import IconoErp, { type TipoIconoErp } from '../erp/IconoErp'
import { Aviso, Barra, Estado, Fila, Rotulo, Tabla, Tarjeta } from '../erp/piezas'
import Panel from '../ecosistema/Panel'
import { CabeceraProveedor, Pestanas } from './Ficha'

export function PanelFicha() {
  const t = d.ficha
  return (
    <Panel cabecera={t.cabecera} pie={t.pie}>
      <CabeceraProveedor />
      <Pestanas textos={t.pestanas} />
      <div className="grid gap-2 @min-[380px]:grid-cols-2">
        {t.celdas.map(([icono, k, v, s]) => (
          <Tarjeta key={k} clase="flex items-start gap-2.5 p-2.5"><IconoErp tipo={icono as TipoIconoErp} clase="mt-0.5 size-4 text-e-lima" /><div className="min-w-0"><span className="block text-[10px] leading-snug text-e-tenue">{k}</span><strong className="block text-xs leading-snug">{v}</strong><span className="block text-[10px] leading-snug text-e-tenue">{s}</span></div></Tarjeta>
        ))}
      </div>
    </Panel>
  )
}

export function PanelRequisitos() {
  const t = d.requisitos
  return (
    <Panel cabecera={t.cabecera} pie={t.pie}>
      <Pestanas textos={t.pestanas} />
      <Tarjeta clase="px-3 py-0.5">
        {t.filas.map(([a, b, c, siempre]) => <Fila key={a} icono="documento" titulo={a} nota={b} derecha={<Estado tono={siempre ? 'info' : 'neutro'}>{c}</Estado>} />)}
      </Tarjeta>
      <Tarjeta clase="mt-2 p-3">
        <div className="flex items-center justify-between gap-2"><Rotulo>{t.flujo}</Rotulo><Estado tono="info">{t.proximo}</Estado></div>
        <ol className="mt-2 grid grid-cols-2 gap-1.5 @min-[440px]:grid-cols-4">{t.pasos.map((p, i) => <li key={p} className="flex items-center gap-1.5 text-[11px] leading-tight font-semibold"><i className="grid size-5 shrink-0 place-items-center rounded-full bg-e-hondo text-[10px] text-e-tenue not-italic">{i + 1}</i>{p}</li>)}</ol>
      </Tarjeta>
    </Panel>
  )
}

export function PanelConsulta() {
  const t = d.consulta
  return (
    <Panel cabecera={t.cabecera} pie={t.pie}>
      <div className="mb-2 grid grid-cols-2 gap-1.5 @min-[440px]:grid-cols-4">{t.areas.map(([icono, n], i) => <span key={n} className={`flex items-center gap-1.5 rounded-lg border px-2 py-1.5 text-[11px] font-semibold ${i ? 'border-e-linea bg-e-papel text-e-tenue' : 'border-erp bg-erp text-erp-tinta'}`}><IconoErp tipo={icono as TipoIconoErp} clase="size-3.5" />{n}</span>)}</div>
      <div className="mb-2 flex items-center gap-2 rounded-xl border border-e-linea bg-e-papel px-3 py-2 text-[11px] text-e-tenue"><IconoErp tipo="lupa" clase="size-3.5" />{t.buscar}</div>
      <Tabla etiqueta={t.cabecera[0]} columnas={t.columnas} ocultas={[1, 3]} filas={t.filas.map(([siglas, nombre, tipo, precio, lugar, estado]) => [
        <span key="n" className="flex items-center gap-2"><i className="grid size-7 shrink-0 place-items-center rounded-lg bg-erp text-[10px] font-extrabold text-erp-tinta not-italic">{siglas}</i><b className="font-semibold">{nombre}</b></span>,
        tipo, precio, lugar, <Estado key="e" tono={estado === 'Activo' ? 'ok' : 'neutro'}>{estado}</Estado>,
      ])} />
      <p className="mt-2 text-[11px] text-e-tenue">{t.extra}</p>
    </Panel>
  )
}

export function PanelSeguimiento() {
  const t = d.seguimiento
  return (
    <Panel cabecera={t.cabecera} pie={t.pie}>
      <div className="grid gap-2 @min-[400px]:grid-cols-2">
        {t.tarjetas.map(({ titulo, estado, listo, filas }) => (
          <Tarjeta key={titulo}>
            <div className="mb-1 flex items-center justify-between gap-2"><Rotulo>{titulo}</Rotulo><Estado tono={listo ? 'ok' : 'info'}>{estado}</Estado></div>
            {filas.map(([k, v]) => <div key={k} className="flex justify-between gap-2 border-e-linea py-1.5 text-[11px] not-last:border-b"><span className="text-e-tenue">{k}</span><strong className="text-right">{v}</strong></div>)}
          </Tarjeta>
        ))}
      </div>
      <div className="mt-3 mb-1.5 flex items-center justify-between gap-2"><Rotulo>{t.evaluacion}</Rotulo><Estado tono="info">{t.proximo}</Estado></div>
      <Tarjeta clase="grid gap-x-5 gap-y-2.5 p-3 @min-[400px]:grid-cols-2">{t.criterios.map(([c, v]) => <div key={c}><p className="mb-1 text-[11px] font-semibold">{c}</p><Barra valor={v} /></div>)}</Tarjeta>
      <div className="mt-2"><Aviso tono="neutro" icono="calendario"><b className="text-e-texto">{t.renovacion[0]}</b> {t.renovacion[1]}</Aviso></div>
    </Panel>
  )
}
