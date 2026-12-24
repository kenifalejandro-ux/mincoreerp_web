import t from '../contenido/Inicio'
import BarraCentral from '../global/BarraCentral'
import CarruselModulos from './CarruselModulos'
import Etiqueta from './Etiqueta'
import PanoramaInicio from './PanoramaInicio'

export default function ModuloInicio() {
  return <section id="modulos" className="relative isolate scroll-mt-24 bg-[#f9f9f9] px-margen py-[clamp(56px,6.3vw,90px)]">
    <div className="relative z-2">
      {/* El eje acompaña solo al encabezado: no cruza las tarjetas ni la foto. */}
      <div className="relative grid items-end gap-6 min-[901px]:grid-cols-2 min-[901px]:gap-12">
        <BarraCentral superficie="neutral" portada />
        <div><Etiqueta>{t.modulos.etiqueta}</Etiqueta><h2 className="tipo-h2 mt-[26px]">{t.carrusel.titulo[0]}<br />{t.carrusel.titulo[1]} <span className="text-[#8c958e]">{t.carrusel.titulo[2]}</span></h2></div>
        <p className="tipo-p max-w-[36ch] text-[#545756]">{t.modulos.entrada}</p>
      </div>
      <CarruselModulos /><PanoramaInicio />
    </div>
  </section>
}
