import datos from '../../contenido/TransporteDeCarga'
import type { TipoIconoErp } from '../erp/IconoErp'
import { Estado, Fila, Tabla, Tarjeta, type Tono } from '../erp/piezas'
import Ventana from '../erp/Ventana'

type Modulo = typeof datos.modulos.tarjetas[number]
type Grafico = Modulo['ejemplo']['grafico']
const tonos = ['bg-erp', 'bg-[#f59e0b]', 'bg-[#94a3b8]']
const iconos: Record<string, TipoIconoErp> = { flota: 'surtidor', viajes: 'ruta', mantenimiento: 'llave', ssoma: 'documento' }
const estados: Record<string, Tono> = { Disponible: 'ok', 'Al día': 'ok', Cerrado: 'ok', 'En viaje': 'info', 'En ruta': 'info', Programado: 'neutro', 'En revisión': 'neutro', 'En taller': 'alerta', 'Vence en 15 días': 'alerta', 'Con retraso': 'mal' }
const tonoDe = (estado: string) => estados[estado] ?? 'neutro'

function GraficoEjemplo({ grafico }: { grafico: Grafico }) {
  const total = 'valores' in grafico ? grafico.valores.reduce((suma, { cantidad }) => suma + cantidad, 0) : 0
  const casoAnillo = grafico.tipo === 'anillo'
  return <div className={`rounded-xl border border-e-linea bg-e-papel p-[clamp(12px,1.6vw,20px)] ${casoAnillo ? 'grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3' : ''}`}>
    <p className="col-span-full font-mono text-[10px] leading-[1.5] tracking-[.07em] text-[var(--e-tenue)] uppercase">{grafico.etiqueta}</p>
    {grafico.tipo === 'ruta' && <ol className="relative mt-[21px] grid grid-cols-3 text-center before:absolute before:top-1.5 before:inset-x-[16.67%] before:h-0.5 before:bg-[linear-gradient(90deg,var(--color-erp)_50%,#94a3b8_50%)]">{grafico.estaciones.map(([ciudad, estado], i) => <li key={ciudad} className="relative grid justify-items-center gap-[5px] leading-[1.3]"><i aria-hidden="true" className={`size-3.5 rounded-full border-2 ${i === 1 ? 'border-[var(--color-erp)] bg-[var(--color-erp)] ring-4 ring-[var(--e-papel)]' : 'border-[#94a3b8] bg-[var(--e-papel)]'}`} /><strong className="text-[13px]">{ciudad}</strong><span className="font-mono text-[10px] leading-[1.4] text-[var(--e-tenue)]">{estado}</span></li>)}</ol>}
    {grafico.tipo === 'barras' && <ul className="mt-3 grid grid-cols-4 gap-1.5 text-center font-mono text-[10px] leading-[1.4] text-[var(--e-tenue)]">{grafico.valores.map(({ nombre, cantidad }, i) => <li key={nombre} className="grid gap-1"><strong className="font-medium text-e-texto">{cantidad}</strong><div className="flex h-[54px] items-end justify-center border-b border-[#94a3b8] bg-[repeating-linear-gradient(to_top,transparent_0_17px,var(--e-linea)_17px_18px)]"><i aria-hidden="true" style={{ height: `${(cantidad / Math.max(...grafico.valores.map(valor => valor.cantidad))) * 100}%` }} className={`w-[min(52%,34px)] rounded-t-[3px] ${i === grafico.valores.length - 1 ? 'bg-[var(--color-erp)]' : 'bg-[#94a3b8]'}`} /></div>{nombre}</li>)}</ul>}
    {(casoAnillo || grafico.tipo === 'segmentos') && <>
      {casoAnillo ? <div className="grid aspect-square w-[clamp(76px,8.4vw,110px)] place-items-center rounded-full bg-[conic-gradient(#BADC1E_0_80%,#f59e0b_80%_93.333%,#94a3b8_93.333%_100%)]"><div className="grid aspect-square w-[77%] place-content-center place-items-center rounded-full bg-[var(--e-papel)]"><strong className="text-[clamp(22px,2.6vw,33px)] leading-none tracking-[-.06em]">{total}</strong><span className="font-mono text-[9px] text-[var(--e-tenue)]">{grafico.total}</span></div></div>
        : <><p className="mt-1.5 mb-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs"><strong className="text-[32px] leading-none tracking-[-.06em]">{total}</strong>{grafico.total}</p><div aria-hidden="true" className="flex h-3.5 gap-0.5 overflow-hidden rounded">{grafico.valores.map(({ nombre, cantidad }, i) => <i className={tonos[i]} style={{ flex: cantidad }} key={nombre} />)}</div></>}
      <ul className={`grid gap-[5px] ${casoAnillo ? '' : 'mt-3'}`}>{grafico.valores.map(({ nombre, cantidad }, i) => <li key={nombre} className="grid grid-cols-[8px_minmax(0,1fr)_auto] items-center gap-1.5 text-xs"><i aria-hidden="true" className={`${tonos[i]} size-2 rounded-[2px]`} />{nombre}<strong className="font-mono font-medium">{cantidad}</strong></li>)}</ul>
    </>}
  </div>
}

export default function EjemploTransporte({ modulo, oscuro }: { modulo: Modulo; oscuro: boolean }) {
  const { etiquetasModulo } = datos
  const { ejemplo } = modulo
  const icono = iconos[modulo.id] ?? 'camion'
  return <figure className={`min-w-0 ${oscuro ? 'min-[721px]:col-start-1 min-[721px]:row-start-1' : ''}`}>
    <Ventana tema={oscuro ? 'oscuro' : 'claro'} aviso={etiquetasModulo.datos}>
      <h4 className="mb-3 text-[clamp(19px,2vw,26px)] leading-[1.1] font-bold tracking-[-.03em]">{ejemplo.titulo}</h4>
      <GraficoEjemplo grafico={ejemplo.grafico} />
      <details className="mt-3">
        <summary className="w-fit cursor-pointer py-1 text-xs font-semibold text-e-tenue underline-offset-3 hover:underline">{etiquetasModulo.registros}</summary>
        <div className="mt-1.5"><Tabla etiqueta={ejemplo.titulo} columnas={[ejemplo.columna, etiquetasModulo.situacion]} filas={ejemplo.filas.map(([registro, estado]) => [<b key="r">{registro}</b>, <Estado key="e" tono={tonoDe(estado)}>{estado}</Estado>])} /></div>
      </details>
      <figcaption className="mt-3"><Tarjeta clase="px-3 py-0.5"><Fila icono={icono} tono="lima" titulo={ejemplo.registro[1]} nota={`${ejemplo.registro[0]} · ${ejemplo.registro[2]}`} /></Tarjeta></figcaption>
    </Ventana>
  </figure>
}
