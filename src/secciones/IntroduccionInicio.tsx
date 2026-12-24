import { Link } from 'react-router'
import t from '../contenido/Inicio'
import BarraCentral from '../global/BarraCentral'
import Icono from '../global/Icono'

export default function IntroduccionInicio() {
  return <section id="intro-web" className="relative scroll-mt-24 bg-[#f9f9f9] px-margen pt-20 pb-16">
    <BarraCentral superficie="neutral" portada />
    <p className="font-mono text-[10px] font-medium tracking-[.13em] text-[#545756] uppercase">{t.intro.etiqueta}</p>
    <div className="mt-[26px] grid gap-8 min-[901px]:grid-cols-2 min-[901px]:gap-12">
      <h2 className="tipo-h2">{t.introTitulo[0]}<br /><span className="text-[#8c958e]">{t.introTitulo[1]}</span></h2>
      <div>
        <p className="tipo-p">{t.intro.entrada}</p>
        <p className="tipo-p-chico mt-4 text-[#545756]">{t.introDetalle}</p>
        <Link to="/#modulos" className="mt-7 inline-flex items-center gap-1.5 border-b border-[#9ba29d] text-sm font-medium">{t.introEnlace}<Icono tipo="derecha" clase="size-[18px]" /></Link>
      </div>
    </div>
  </section>
}
