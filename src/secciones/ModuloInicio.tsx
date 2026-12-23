import t from '../contenido/Inicio'
import BarraCentral from '../global/BarraCentral'
import CarruselModulos from './CarruselModulos'
import Etiqueta from './Etiqueta'
import PanoramaInicio from './PanoramaInicio'

export default function ModuloInicio() {
  return <section id="modulos" className="relative isolate scroll-mt-24 bg-[#f9f9f9] px-margen py-[clamp(56px,6.3vw,90px)]">
    <BarraCentral superficie="neutral" portada />
    <div className="relative z-2">
      <div className="grid items-end gap-6 min-[901px]:grid-cols-2 min-[901px]:gap-12">
        <div><Etiqueta>{t.modulos.etiqueta}</Etiqueta><h2 className="mt-[26px] text-[clamp(43px,6vw,84px)] leading-[.98] font-medium tracking-[-.065em]">{t.carrusel.titulo[0]}<br />{t.carrusel.titulo[1]} <span className="text-[#8c958e]">{t.carrusel.titulo[2]}</span></h2></div>
        <p className="max-w-[36ch] text-base text-[#545756]">{t.modulos.entrada}</p>
      </div>
      <CarruselModulos /><PanoramaInicio />
    </div>
  </section>
}
