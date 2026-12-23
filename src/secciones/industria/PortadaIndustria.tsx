import Icono from '../../global/Icono'
import BeneficiosPortada from '../BeneficiosPortada'

type Textos = { etiqueta: string; titulo: string; acento: string; descripcion: string }
type Pruebas = { etiqueta: string; elementos: readonly { titulo: string; descripcion: string }[] }

export default function PortadaIndustria({ hero, acciones, pruebas, transporte = false }: { hero: Textos; acciones: { demo: string; explorar: string }; pruebas: Pruebas; transporte?: boolean }) {
  return <section className={`relative isolate flex min-h-[620px] flex-col justify-end overflow-clip bg-oscuro bg-cover px-margen pt-[140px] text-white before:pointer-events-none before:absolute before:top-[6%] before:-left-[205px] before:-z-10 before:size-[410px] before:rounded-full before:border before:border-white/16 min-[768px]:min-h-[max(620px,100svh)] min-[768px]:pb-[150px] ${transporte ? 'bg-[linear-gradient(90deg,#0a0e0cdb_0%,#0a0e0c8c_42%,#0a0e0c14_72%),linear-gradient(180deg,#090d0b4d,transparent_35%,#090d0b8a),url(/maqueta/f827841bc0-portada-camion.webp)] bg-[position:74%_50%]' : 'bg-[linear-gradient(90deg,#0a0e0cdb_0%,#0a0e0c8c_42%,#0a0e0c14_72%),linear-gradient(180deg,#090d0b4d,transparent_35%,#090d0b8a),url(/maqueta/bfd3529eab-agregados.webp)] bg-[position:center_40%]'}`}>
    <div className="relative max-w-[780px]">
      <p className="flex items-center gap-2.5 font-mono text-[10px] font-medium tracking-[.14em] text-white/64 uppercase before:size-[7px] before:rotate-45 before:bg-lima motion-safe:animate-[industria-entrada_.6s_ease_.1s_both]">{hero.etiqueta}</p>
      <h1 className="mt-[23px] text-[clamp(42px,7.4vw,98px)] leading-[.97] font-medium tracking-[-.07em] motion-safe:animate-[industria-titulo_.9s_cubic-bezier(.2,.7,.2,1)_.25s_both] min-[721px]:leading-[.88]">{hero.titulo}<br /><em className="text-lima not-italic motion-safe:inline-block motion-safe:animate-[industria-titulo_.9s_cubic-bezier(.2,.7,.2,1)_.45s_both]">{hero.acento}</em></h1>
      <p className="mt-[30px] max-w-[590px] text-[clamp(16px,1.4vw,20px)] leading-[1.6] text-white/76 motion-safe:animate-[industria-entrada_.7s_ease_.7s_both]">{hero.descripcion}</p>
      <div className="mt-[34px] flex flex-wrap items-center gap-x-7 gap-y-4 motion-safe:animate-[industria-entrada_.7s_ease_.9s_both]">
        <a href="#cierre" className="group inline-flex min-h-10 items-center gap-[18px] rounded-full bg-lima pr-1.5 pl-[18px] text-[15px] font-semibold text-oscuro shadow-[0_0_16px_rgb(221_245_0/.3)] motion-safe:transition-transform motion-safe:hover:-translate-y-0.5">{acciones.demo}<Icono tipo="chevron" clase="size-7 shrink-0 rounded-full bg-white p-1.5 group-hover:bg-oscuro group-hover:text-lima" /></a>
        <a href="#plataforma" className="inline-flex items-center border-b border-white text-sm">{acciones.explorar}<Icono tipo="derecha" clase="size-[18px]" /></a>
      </div>
    </div>
    <BeneficiosPortada {...pruebas} clase="motion-safe:animate-[industria-entrada_.8s_ease_1.1s_both]" />
  </section>
}
