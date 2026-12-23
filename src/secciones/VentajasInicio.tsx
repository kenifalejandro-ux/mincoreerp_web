import t from '../contenido/Inicio'
import Icono from '../global/Icono'

const iconos = ['pulso', 'wifi', 'diana', 'corazon', 'nube'] as const

export default function VentajasInicio() {
  return <section id="ventajas" className="scroll-mt-24 bg-oscuro px-margen pt-20 pb-[70px] text-blanco">
    <div className="grid items-start gap-7 min-[1101px]:grid-cols-2 min-[1101px]:gap-12">
      <h2 className="max-w-[560px] text-[clamp(32px,3.6vw,52px)] leading-[1.12] tracking-[-.04em] text-lima">{t.ventajas.titulo}</h2>
      <div className="max-w-[620px] space-y-[22px] text-[clamp(16px,1.5vw,20px)] leading-[1.45] text-blanco/90"><p>{t.ventajas.entrada}</p><p>{t.ventajaDetalle}</p></div>
    </div>
    <div className="mt-[50px] grid min-[621px]:grid-cols-2 min-[1101px]:mt-20 min-[1101px]:grid-cols-5">{t.ventajas.tarjetas.map(({ titulo, descripcion }, i) => {
      const limite = descripcion.search(/[.?!] /) + 1
      return <article key={titulo} className="border-t border-dashed border-blanco/28 py-7 pr-6 min-[1101px]:border-t-0 min-[1101px]:border-l min-[1101px]:px-6 min-[1101px]:py-0 min-[1101px]:first:border-l-0 min-[1101px]:first:pl-0"><Icono tipo={iconos[i]} clase="size-6 text-lima" /><h3 className="mt-[18px] mb-[26px] text-[clamp(19px,1.6vw,22px)] leading-tight tracking-[-.02em]">{titulo}</h3><p className="text-sm leading-[1.6] text-blanco/74"><strong className="text-blanco">{descripcion.slice(0, limite)}</strong>{descripcion.slice(limite)}</p></article>
    })}</div>
  </section>
}
