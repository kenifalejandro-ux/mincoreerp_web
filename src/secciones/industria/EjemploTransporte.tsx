import datos from '../../contenido/TransporteDeCarga'
import Icono from '../../global/Icono'

type Modulo = typeof datos.modulos.tarjetas[number]
type Grafico = Modulo['ejemplo']['grafico']
const tonos = ['bg-lima', 'bg-[#8c9c79]', 'bg-[#536660]']

function GraficoEjemplo({ grafico }: { grafico: Grafico }) {
  const total = 'valores' in grafico ? grafico.valores.reduce((suma, { cantidad }) => suma + cantidad, 0) : 0
  const casoAnillo = grafico.tipo === 'anillo'
  return <div className={`rounded-lg border border-[var(--linea)] bg-[color-mix(in_srgb,var(--papel)_91%,currentColor_9%)] p-[clamp(12px,1.6vw,20px)] ${casoAnillo ? 'grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3' : ''}`}>
    <p className="col-span-full font-mono text-[10px] leading-[1.5] tracking-[.07em] text-[var(--muted)] uppercase">{grafico.etiqueta}</p>
    {grafico.tipo === 'ruta' && <ol className="relative mt-[21px] grid grid-cols-3 text-center before:absolute before:top-1.5 before:inset-x-[16.67%] before:h-0.5 before:bg-[linear-gradient(90deg,var(--accent)_50%,#8c9c79_50%)]">{grafico.estaciones.map(([ciudad, estado], i) => <li key={ciudad} className="relative grid justify-items-center gap-[5px] leading-[1.3]"><i aria-hidden="true" className={`size-3.5 rounded-full border-2 ${i === 1 ? 'border-[var(--accent)] bg-[var(--accent)] ring-4 ring-[var(--papel)]' : 'border-[#8c9c79] bg-[var(--papel)]'}`} /><strong className="text-[13px]">{ciudad}</strong><span className="font-mono text-[10px] leading-[1.4] text-[var(--muted)]">{estado}</span></li>)}</ol>}
    {grafico.tipo === 'barras' && <ul className="mt-3 grid grid-cols-4 gap-1.5 text-center font-mono text-[10px] leading-[1.4] text-[var(--muted)]">{grafico.valores.map(({ nombre, cantidad }, i) => <li key={nombre} className="grid gap-1"><strong className="font-medium text-oscuro">{cantidad}</strong><div className="flex h-[54px] items-end justify-center border-b border-[#8c9c79] bg-[repeating-linear-gradient(to_top,transparent_0_17px,var(--linea)_17px_18px)]"><i aria-hidden="true" style={{ height: `${(cantidad / Math.max(...grafico.valores.map(valor => valor.cantidad))) * 100}%` }} className={`w-[min(52%,34px)] rounded-t-[3px] ${i === grafico.valores.length - 1 ? 'bg-[var(--accent)]' : 'bg-[#8c9c79]'}`} /></div>{nombre}</li>)}</ul>}
    {(casoAnillo || grafico.tipo === 'segmentos') && <>
      {casoAnillo ? <div className="grid aspect-square w-[clamp(76px,8.4vw,110px)] place-items-center rounded-full bg-[conic-gradient(var(--color-lima)_0_80%,#8c9c79_80%_93.333%,#536660_93.333%_100%)]"><div className="grid aspect-square w-[77%] place-content-center place-items-center rounded-full bg-[var(--papel)]"><strong className="text-[clamp(22px,2.6vw,33px)] leading-none tracking-[-.06em]">{total}</strong><span className="font-mono text-[8px] text-[var(--muted)]">{grafico.total}</span></div></div>
        : <><p className="mt-1.5 mb-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs"><strong className="text-[32px] leading-none tracking-[-.06em]">{total}</strong>{grafico.total}</p><div aria-hidden="true" className="flex h-3.5 gap-0.5 overflow-hidden rounded">{grafico.valores.map(({ nombre, cantidad }, i) => <i className={tonos[i]} style={{ flex: cantidad }} key={nombre} />)}</div></>}
      <ul className={`grid gap-[5px] ${casoAnillo ? '' : 'mt-3'}`}>{grafico.valores.map(({ nombre, cantidad }, i) => <li key={nombre} className="grid grid-cols-[8px_minmax(0,1fr)_auto] items-center gap-1.5 text-xs"><i aria-hidden="true" className={`${tonos[i]} size-2 rounded-[2px]`} />{nombre}<strong className="font-mono font-medium">{cantidad}</strong></li>)}</ul>
    </>}
  </div>
}

export default function EjemploTransporte({ modulo, oscuro }: { modulo: Modulo; oscuro: boolean }) {
  const { etiquetasModulo } = datos
  const { ejemplo, icono } = modulo
  return <figure className={`min-w-0 overflow-hidden rounded-xl border border-[var(--linea)] bg-[var(--papel)] ${oscuro ? 'min-[721px]:col-start-1 min-[721px]:row-start-1' : ''}`}>
    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-[5px] border-b border-[var(--linea)] px-[clamp(14px,2vw,26px)] py-3.5 font-mono text-[10px] leading-[1.5] font-medium tracking-[.06em] text-[var(--muted)] uppercase"><span className="before:mr-[5px] before:inline-block before:size-[7px] before:rounded-full before:bg-lima">{etiquetasModulo.marca}</span><span>{etiquetasModulo.datos}</span></div>
    <div className="px-[clamp(14px,2vw,26px)] pt-[clamp(16px,2.1vw,28px)]">
      <h4 className="mb-4 text-[clamp(21px,2.45vw,34px)] leading-[1.1] font-bold tracking-[-.05em]">{ejemplo.titulo}</h4>
      <GraficoEjemplo grafico={ejemplo.grafico} />
      <details className="mt-3">
        <summary className="w-fit cursor-pointer py-1 text-xs font-semibold text-[var(--muted)] underline-offset-3 hover:underline">{etiquetasModulo.registros}</summary>
        <table className="w-full border-collapse text-left text-[13px] leading-[1.35]">
          <thead className="font-mono text-[10px] leading-[1.4] tracking-[.06em] text-[var(--muted)] uppercase"><tr className="border-b border-[var(--linea)]"><th scope="col" className="py-3 font-normal">{ejemplo.columna}</th><th scope="col" className="py-3 pl-2 text-right font-normal">{etiquetasModulo.situacion}</th></tr></thead>
          <tbody>{ejemplo.filas.map(([registro, estado], i) => <tr key={registro} className="border-b border-[var(--linea)]"><th scope="row" className="py-3 font-bold">{registro}</th><td className="py-3 pl-2 text-right"><span className={`inline-block rounded border px-2 py-1 font-semibold ${i === 0 ? 'border-lima bg-lima text-oscuro' : 'border-[var(--linea)]'}`}>{estado}</span></td></tr>)}</tbody>
        </table>
      </details>
    </div>
    <figcaption className="mx-[clamp(14px,2vw,26px)] mt-[18px] mb-[clamp(16px,2.1vw,28px)] flex items-center gap-3 text-xs text-[var(--muted)]"><span className={`grid size-[38px] shrink-0 place-items-center rounded-[7px] ${oscuro ? 'bg-lima text-oscuro' : 'bg-oscuro text-white'}`}><Icono tipo={icono} /></span><div><span className="block font-mono text-[9px] leading-[1.5] font-medium tracking-[.06em]">{ejemplo.registro[0]}</span><strong className={`block text-[13px] ${oscuro ? 'text-white' : 'text-oscuro'}`}>{ejemplo.registro[1]}</strong>{ejemplo.registro[2]}</div></figcaption>
  </figure>
}
