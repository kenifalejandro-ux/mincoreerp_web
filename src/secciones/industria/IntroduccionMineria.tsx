import datos from '../../contenido/MineriaNoMetalica'
import BarraCentral from '../../global/BarraCentral'
import Icono from '../../global/Icono'
import AtajosIndustria from './AtajosIndustria'
import { ancho, cuerpo, diagonal, enlace, kicker } from './estilos'

export default function IntroduccionMineria() {
  const { intro, modulos } = datos
  return <section id="plataforma" aria-labelledby="mineria-intro" className="relative scroll-mt-[98px] pt-[clamp(64px,8vw,122px)] pb-[clamp(48px,5vw,72px)] min-[721px]:scroll-mt-[72px]">
    <div className={ancho}>
      <p className={`${kicker} text-[#54605a]`}>{intro.etiqueta}</p>
      <div className="relative mt-6 grid items-end gap-[26px] min-[721px]:grid-cols-2 min-[721px]:gap-x-[calc(max(12px,4.6vw)+2*clamp(9px,1.8vw,24px))]">
        <BarraCentral solucion superficie="claro" />
        <h2 id="mineria-intro" className="tipo-h2">{intro.titulo[0]} <em className="block text-[#54624b] not-italic">{intro.titulo[1]}</em> {intro.titulo[2]}</h2>
        <div className="max-w-[420px] py-1">
          <h3 className="tipo-h3">{intro.subtitulo}</h3>
          <p className={`tipo-p ${cuerpo} mt-3 text-[#54605a]`}>{intro.entrada}</p>
          <a href="#modulos" className={`${enlace} mt-[22px]`}>{intro.explorar}<Icono tipo="diagonal" clase={diagonal} /></a>
        </div>
      </div>
      <AtajosIndustria etiqueta={intro.atajos} enlaces={modulos.fichas} clase="relative z-2 mt-[clamp(40px,5vw,72px)]" />
    </div>
  </section>
}
