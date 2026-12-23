import datos from '../../contenido/TransporteDeCarga'
import BarraCentral from '../../global/BarraCentral'
import Icono from '../../global/Icono'
import { ancho, botonIndustria, columnasTransporte, cuerpo, iconoBotonIndustria, kicker, tramoTransporte } from './estilos'

export default function IntroduccionTransporte() {
  const { intro } = datos
  const rotulo = 'flex flex-wrap items-center justify-between gap-x-3 gap-y-[5px] px-[clamp(14px,1.5vw,22px)] py-3.5 font-mono text-[10px] leading-[1.5] tracking-[.06em] uppercase'
  return <section id="plataforma" aria-labelledby="transporte-intro" className={`${tramoTransporte} relative`}>
    <div className={`${ancho} ${columnasTransporte}`}>
      <div>
        <p className={`${kicker} text-[#54605a] before:border before:border-[#899143]`}>{intro.etiqueta}</p>
        <h2 id="transporte-intro" className="mt-[clamp(22px,3vw,40px)] text-[clamp(40px,11vw,78px)] leading-[.95] font-semibold tracking-[-.084em] min-[721px]:text-[clamp(46px,6.1vw,99px)]">{intro.titulo[0]}<br />{intro.titulo[1]}<span className="text-[#54624b]">{intro.titulo[2]}</span></h2>
        <p className="mt-[26px] max-w-[35ch] text-[clamp(17px,1.8vw,24px)] leading-[1.4] font-bold tracking-[-.035em]">{intro.subtitulo}</p>
        <p className={`${cuerpo} mt-2.5 max-w-[44ch] text-[#54605a]`}>{intro.entrada}</p>
        <a href="#modulos" className={`${botonIndustria} mt-[26px]`}>{intro.explorar}<Icono tipo="diagonal" clase={iconoBotonIndustria} /></a>
      </div>
      <figure className="min-w-0 overflow-hidden rounded-xl border border-[#dbdfd5] bg-oscuro text-white">
        <div className={rotulo}><span className="before:mr-[5px] before:inline-block before:size-[7px] before:rounded-full before:bg-lima">{intro.visual.etiqueta}</span><span>{intro.visual.indice}</span></div>
        <img src="/maqueta/fd4c85343e-camion-en-ruta.webp" className="aspect-video w-full object-cover min-[721px]:aspect-[6/4]" alt={intro.visual.alt} />
        <figcaption className={`${rotulo} bg-white text-[#54605a]`}><span className="font-medium text-oscuro">{intro.visual.titulo}</span><span>{intro.visual.pie}</span></figcaption>
      </figure>
    </div>
    <BarraCentral solucion superficie="claro" />
  </section>
}
