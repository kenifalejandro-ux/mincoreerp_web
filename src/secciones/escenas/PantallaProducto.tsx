import t from '../../contenido/Inicio'

const tarjeta = 'min-w-0 rounded-lg border border-blanco/8 bg-[#0f191b] px-3 py-[11px]'
const rotulo = 'mb-2.5 flex flex-wrap justify-between gap-x-2 font-mono text-[9px] font-medium tracking-[.12em] text-blanco/62 uppercase [&>span]:tracking-normal [&>span]:text-blanco/50 [&>span]:normal-case'
const coloresEventos = ['bg-[#38bdf8]', 'bg-[#a78bfa]', 'bg-[#ef4444]', 'bg-[#fbbf24]']
const erp = t.pantallaProducto.erp
const ana = t.pantallaProducto.analytics

function BarrasHorizontales({ filas }: { filas: { nombre: string; valor: string; porcentaje: number }[] }) {
  return <dl>{filas.map(({ nombre, valor, porcentaje }) => <div key={nombre} className="mt-2 grid grid-cols-[64px_minmax(0,1fr)_44px] items-center gap-2">
    <dt>{nombre}</dt><div aria-hidden="true" className="h-1 rounded-sm bg-blanco/10"><span className="block h-full rounded-sm bg-[#2dd4bf]" style={{ width: `${porcentaje}%` }} /></div><dd className="text-right font-semibold">{valor}</dd>
  </div>)}</dl>
}

function BarrasVerticales({ analytics }: { analytics: boolean }) {
  const datos = analytics ? [88, 92, 84, 94, 90, 96, 98] : [40, 62, 50, 80, 58, 92, 66, 84, 48, 72]
  return <div className={`flex items-end gap-[7px] ${analytics ? 'h-24 bg-[linear-gradient(to_top,transparent_calc(95%-1px),rgb(221_245_0/.55)_calc(95%-1px),rgb(221_245_0/.55)_95%,transparent_95%)]' : 'h-[84px]'}`} aria-hidden="true">
    {datos.map((valor, i) => <span key={i} className={`flex-1 rounded-t-sm ${(analytics ? i === 6 : i === 2 || i === 5) ? 'bg-lima' : 'bg-[#a78bfa]'}`} style={{ height: `${valor}%` }} />)}
  </div>
}

export default function PantallaProducto({ analytics }: { analytics: boolean }) {
  return <div className="grid min-w-0 overflow-hidden rounded-2xl border border-blanco/10 bg-[#121e21] text-[10px] text-blanco shadow-[0_24px_50px_rgb(13_23_25/.2)] min-[701px]:grid-cols-[102px_minmax(0,1fr)]">
    <aside className="hidden space-y-2 border-r border-blanco/8 bg-oscuro p-2.5 min-[701px]:block"><img src="/maqueta/2f6c7ab627-logo-mincore.png" alt="" className="mb-4 size-7 object-contain" />
      {t.pantallaProducto.menu.map((nombre, i) => <span className={`block rounded px-1.5 py-1 ${i === (analytics ? 3 : 0) ? 'bg-lima/12 text-lima' : 'text-blanco/60'}`} key={nombre}>{nombre}</span>)}
    </aside>
    <div className="grid min-w-0 gap-2.5 p-3">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1"><strong className="text-sm font-semibold tracking-[-.02em]">{analytics ? ana.titulo : erp.titulo}</strong><span className={`flex items-center gap-1.5 text-blanco/60 ${analytics ? '' : 'before:size-1.5 before:rounded-full before:bg-[#22c55e]'}`}>{analytics ? ana.periodo : erp.vivo}</span></div>
      <dl className="grid grid-cols-2 gap-2 min-[701px]:grid-cols-4">{(analytics ? ana.indicadores : t.tablero.cifras).map((dato, i) => <div key={dato.titulo} className="rounded-lg border border-blanco/8 bg-[#0f191b] p-2.5"><dt className="text-blanco/70">{dato.titulo}</dt><dd className={`mt-1.5 text-xl font-semibold tracking-[-.03em] ${i === 0 ? 'text-lima' : i === (analytics ? 3 : 2) ? 'text-[#ef4444]' : ''}`}>{dato.valor}</dd>{'nota' in dato && typeof dato.nota === 'string' && <dd className="text-[9px] text-blanco/50">{dato.nota}</dd>}</div>)}</dl>
      {analytics ? <>
        <div className={tarjeta}><h3 className={rotulo}>{ana.disponibilidad}<span>{ana.meta}</span></h3><BarrasVerticales analytics /><div className="mt-1.5 flex gap-[7px] text-center text-[9px] text-blanco/50">{ana.semanas.map(s => <span className="flex-1" key={s}>{s}</span>)}</div></div>
        <div className="grid gap-2.5 min-[701px]:grid-cols-2"><div className={tarjeta}><h3 className={rotulo}>{ana.fallas}</h3><BarrasHorizontales filas={ana.sistemas} /></div><div className={tarjeta}><h3 className={rotulo}>{ana.horas}</h3><BarrasHorizontales filas={ana.areas} /><p className="mt-2.5 text-[9px] text-blanco/50">{ana.nota}</p></div></div>
      </> : <>
        <div className="grid gap-2.5 min-[701px]:grid-cols-2"><div className={tarjeta}><h3 className={rotulo}>{erp.tanquetas}<span>{erp.total}</span></h3><BarrasHorizontales filas={erp.tanques} /><p className="mt-2.5 text-[9px] text-blanco/50">{erp.nota}</p></div>
          <div className={tarjeta}><h3 className={rotulo}>{erp.eventos}</h3><ul>{erp.lista.map(({ titulo, texto }, i) => <li className="mt-2 flex gap-2" key={titulo}><span className={`mt-1 size-[7px] shrink-0 rounded-full ${coloresEventos[i]}`} /><div><strong className="font-semibold">{titulo}</strong><p className="mt-px text-[9px] text-blanco/65">{texto}</p></div></li>)}</ul></div>
        </div>
        <div className={tarjeta}><h3 className={rotulo}>{erp.consumo}<span>{erp.periodo}</span></h3><BarrasVerticales analytics={false} /></div>
      </>}
    </div>
  </div>
}
