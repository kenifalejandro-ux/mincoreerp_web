// src/secciones/ssoma/Portada.tsx
// Foto de portada de SSOMA con el panel «Del campo a la gestión» y su pie.
import { portada as p } from '../../contenido/SsomaSecciones'

const mono = 'font-mono'

export default function PortadaVisual() {
  const { imagen: i, panel: a } = p
  return (
    <figure className="m-0 min-w-0">
      <div className="relative aspect-[1.12] overflow-hidden rounded-lg border border-[#738078] bg-[#25312f] after:absolute after:top-3.5 after:left-3.5 after:z-2 after:size-[22px] after:border-t-2 after:border-l-2 after:border-lima after:content-[''] min-[621px]:aspect-[1.48]">
        <img src={i.src} alt={i.alt} width={1500} height={1000} fetchPriority="high" className="size-full object-cover object-[34%_center] min-[621px]:object-[34%_48%]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#0d17193b,transparent_60%),linear-gradient(0deg,#0d1719a8,transparent_58%)]" />
        <div className="absolute right-[9px] bottom-[9px] z-2 w-[min(270px,calc(100%-18px))] rounded-[7px] border border-white/20 bg-[#101d1eea] p-2.5 text-white shadow-[0_12px_30px_#0003] min-[621px]:right-3.5 min-[621px]:bottom-3.5 min-[621px]:w-[min(300px,calc(100%-28px))] min-[621px]:p-3.5">
          <div className="flex items-center justify-between gap-2.5 border-b border-white/17 pb-[9px]"><strong className="text-xs">{a.titulo}</strong><span className={`${mono} text-[9px] tracking-[.06em] text-lima`}>{a.marca}</span></div>
          <div className="mt-2.5 grid gap-[7px]">
            {a.pasos.map(([t, s, listo]) => (
              <div key={t} className="grid grid-cols-[7px_minmax(0,1fr)_auto] items-center gap-2 text-[11px]">
                <i className={`size-1.5 rounded-full ${listo ? 'bg-[#a8bf78]' : 'bg-[#9eaa9e]'}`} /><span>{t}</span><small className={`${mono} text-[9px] text-[#bfc9bf] uppercase`}>{s}</small>
              </div>
            ))}
          </div>
          <div className={`mt-2.5 border-t border-white/15 pt-2 ${mono} text-[9px] leading-normal text-[#bac6bc]`}>{a.pie}</div>
        </div>
      </div>
      <figcaption className="mt-[13px] flex flex-wrap justify-between gap-x-3.5 gap-y-1.5 font-mono text-xs leading-normal text-[#c5cfca]"><span className="text-lima">{i.pie[0]}</span><span>{i.pie[1]}</span></figcaption>
    </figure>
  )
}
