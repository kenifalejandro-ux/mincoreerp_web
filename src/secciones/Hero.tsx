// src/secciones/Hero.tsx
import type { ReactNode } from 'react'
import Etiqueta from './Etiqueta'

export default function Hero({ etiqueta, titulo, acento, descripcion, fondo, debajo, acciones, visual, nota, variante = 'editorial', estiloMaqueta, capa }: {
  etiqueta: string; titulo: string; acento?: string; descripcion?: string; fondo?: string; debajo?: ReactNode; acciones?: ReactNode; visual?: ReactNode; nota?: string;
  variante?: 'editorial' | 'acerca' | 'portada' | 'producto' | 'servicios' | 'activos'; estiloMaqueta?: boolean; capa?: ReactNode;
}) {
  const portada = variante === 'portada' || variante === 'servicios'
  const producto = variante === 'producto'
  const tituloClase = producto ? 'mt-[25px] text-[clamp(40px,5.65vw,86px)] leading-[.98] font-bold tracking-[-.075em]'
    : portada ? `mt-[23px] leading-[.97] font-medium tracking-[-.07em] min-[721px]:leading-[.88] ${variante === 'servicios' ? 'text-[clamp(40px,6.1vw,84px)]' : 'text-[clamp(42px,7.4vw,98px)]'}`
    : `mt-3.5 leading-[1.05] font-semibold tracking-[-.04em] ${variante === 'editorial' ? 'max-w-[22ch]' : 'max-w-[24ch]'} ${variante === 'activos' ? 'text-[clamp(40px,6.3vw,92px)]' : 'text-[clamp(36px,4.6vw,62px)]'}`;
  return <section className={`relative isolate overflow-clip bg-oscuro text-blanco ${portada ? 'flex min-h-[620px] flex-col justify-end px-margen pt-[140px] pb-0 before:pointer-events-none before:absolute before:top-[6%] before:-left-[205px] before:size-[410px] before:rounded-full before:border before:border-blanco/16 min-[721px]:min-h-[max(620px,100svh)] min-[721px]:pb-[150px]' : producto ? 'bg-[radial-gradient(ellipse_at_78%_90%,#263324,transparent_59%)] bg-[#101b1c] px-margen pt-[clamp(126px,13vw,178px)] pb-[clamp(38px,4vw,60px)]' : variante === 'activos' ? 'px-margen pt-[clamp(145px,14vw,193px)] pb-[clamp(54px,8vw,115px)]' : 'px-margen pt-[clamp(150px,15vw,176px)] pb-[clamp(44px,5vw,64px)]'}`}>
    {fondo && <div className={`absolute inset-0 -z-10 bg-cover ${fondo}`} />}
    {capa}
    <div className={`relative w-full ${variante === 'servicios' ? 'max-w-[900px]' : portada ? 'max-w-[780px]' : 'mx-auto max-w-[1320px]'} ${visual ? 'grid items-center gap-[clamp(32px,4vw,64px)] lg:grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)]' : ''}`}>
      <div className="min-w-0">
        {producto && !estiloMaqueta ? <p className="font-mono text-[11px] leading-[1.4] font-medium tracking-[.1em] text-blanco/80">{etiqueta}</p> : <Etiqueta tono="oscuro">{etiqueta}</Etiqueta>}
        <h1 className={tituloClase}>
          {producto ? <><em className="text-lima not-italic">{titulo.trim()}</em>{acento && <>{' '}<br />{acento}</>}</> : <>{titulo}{acento && <>{portada && <>{' '}<br /></>}<em className="text-lima not-italic">{acento}</em></>}</>}
        </h1>
        {descripcion && <p className={portada ? 'mt-[30px] max-w-[590px] text-[clamp(16px,1.4vw,20px)] leading-[1.6] text-blanco/76' : producto ? 'mt-6 max-w-[520px] text-[clamp(15px,1.23vw,18px)] leading-[1.72] text-[#c8d0cb]' : 'mt-4 max-w-[60ch] text-[clamp(16px,1.4vw,19px)] text-blanco/80'}>{descripcion}</p>}
        {acciones && <div className={`flex flex-wrap items-center ${producto ? 'mt-[27px] gap-3' : 'mt-[34px] gap-x-7 gap-y-4'}`}>{acciones}</div>}
        {nota && <p className={estiloMaqueta ? "mt-8 flex items-center gap-2.5 font-mono text-xs tracking-[.08em] text-[#c5cfca] uppercase before:h-px before:w-7 before:bg-lima before:content-['']" : "mt-8 font-mono text-[11px] tracking-[.08em] text-[#c5cfca]"}>{nota}</p>}
      </div>
      {visual}
    </div>
    {debajo}
  </section>
}
