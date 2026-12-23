import t from '../contenido/CentroDeSoporte'
import Icono from '../global/Icono'

const subtitulo = 'mt-4 text-[clamp(26px,2.6vw,38px)] leading-[1.1] font-semibold tracking-[-.035em]'
const ayudaIconos = ['documento', 'lupa'] as const

export default function CanalesCentroSoporte() {
  return <section className="grid gap-y-12 px-margen py-[clamp(48px,5vw,80px)] min-[721px]:grid-cols-2">
    <div className="min-[721px]:pr-[clamp(24px,4vw,64px)]">
      <h2 className={subtitulo}>{t.ayuda.titulo}</h2><p className="mt-[18px] text-[#54605a]">{t.ayuda.entrada}</p>
      <ol className="mt-[25px] max-w-[55ch] border-t border-[#dbdfd5]">{t.ayuda.tarjetas.map(({ titulo, descripcion }, i) => <li key={titulo} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 border-b border-[#dbdfd5] py-3"><span className="grid size-8 place-items-center rounded-md bg-lima"><Icono tipo={ayudaIconos[i]} /></span><div><h3 className="mb-[3px] font-bold tracking-[-.025em]">{titulo}</h3><p className="text-[13px] text-[#54605a]">{descripcion}</p></div></li>)}</ol>
    </div>
    <div className="min-[721px]:border-l min-[721px]:border-[#dbdfd5] min-[721px]:px-[clamp(24px,4vw,64px)]">
      <h2 className={subtitulo}>{t.contacto.titulo}</h2><p className="mt-[18px] text-[#54605a]">{t.contacto.entrada}</p>
      <dl className="mt-6 border-t border-[#dbdfd5]">{t.contacto.tarjetas.map(({ titulo, canal, horario, url }) => <div key={titulo} className="grid gap-1.5 border-b border-[#dbdfd5] py-[18px]"><dt className="font-mono text-xs leading-[1.4] font-medium tracking-widest uppercase">{titulo}</dt><dd className="text-[#54605a] [overflow-wrap:anywhere]"><a href={url} className="hover:underline">{canal}</a>{horario}</dd></div>)}</dl>
      <div className="mt-8 rounded-xl bg-fondo-claro p-[22px]"><h3 className="font-mono text-xs leading-[1.4] font-medium tracking-widest uppercase">{t.nuevo.titulo}</h3><p className="mt-2 text-[#54605a]">{t.nuevo.entrada}</p></div>
    </div>
  </section>
}
