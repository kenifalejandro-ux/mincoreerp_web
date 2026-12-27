type Panel = { titulo: string; etiqueta: string; filas: { nombre: string; estado: string }[]; pie: string; leyendas: string[] }

export default function PortadaCampoEcosistema({ imagen, descripcion, panel }: { imagen: string; descripcion: string; panel: Panel }) {
  return <figure className="min-w-0">
    <div className="relative rounded-lg border border-[#738078] bg-[#25312f] after:absolute after:top-3.5 after:left-3.5 after:size-[22px] after:border-t-2 after:border-l-2 after:border-lima">
      <div className="relative aspect-[1.12] overflow-hidden rounded-[7px] min-[721px]:aspect-[1.48]"><img src={imagen} alt={descripcion} fetchPriority="high" className="size-full object-cover object-[34%_48%]" /><span className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#0d17193b,transparent_60%),linear-gradient(0deg,#0d1719a8,transparent_58%)]" /></div>
      <div className="relative z-2 -mt-1 rounded-[7px] border border-blanco/21 bg-[#101d1e]/92 p-2.5 text-blanco shadow-[0_12px_30px_#0003] min-[381px]:absolute min-[381px]:right-[9px] min-[381px]:bottom-[9px] min-[381px]:w-[min(300px,calc(100%-18px))] min-[721px]:right-3.5 min-[721px]:bottom-3.5 min-[721px]:w-[min(330px,calc(100%-28px))] min-[721px]:p-[17px]">
        <div className="flex items-center justify-between gap-2.5 border-b border-blanco/17 pb-[9px]"><strong className="text-[13px]">{panel.titulo}</strong><span className="font-mono text-[9px] tracking-[.06em] text-lima">{panel.etiqueta}</span></div>
        <dl className="mt-2.5 grid gap-[7px]">{panel.filas.map(({ nombre, estado }, i) => <div key={nombre} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 text-[11px]"><dt className="flex items-center gap-2"><span className={`size-1.5 shrink-0 mr-px rounded-full ${i < 2 ? 'bg-[#a8bf78]' : 'bg-[#9eaa9e]'}`} />{nombre}</dt><dd className="font-mono text-[8px] text-[#bfc9bf] uppercase">{estado}</dd></div>)}</dl>
        <p className="mt-2.5 border-t border-blanco/15 pt-2 font-mono text-[8px] leading-normal text-[#bac6bc]">{panel.pie}</p>
      </div>
    </div>
    <figcaption className="mt-2.5 flex flex-wrap justify-between gap-x-4 font-mono text-[9px] tracking-[.07em] text-blanco/60">{panel.leyendas.map(o => <span key={o}>{o}</span>)}</figcaption>
  </figure>
}
