import datos from '../contenido/TransporteDeCarga'
import RecomendacionTransporte from '../secciones/RecomendacionTransporte'
import AtajosIndustria from '../secciones/industria/AtajosIndustria'
import BeneficiosTransporte from '../secciones/industria/BeneficiosTransporte'
import CierreIndustria from '../secciones/industria/CierreIndustria'
import EvaluacionTransporte from '../secciones/industria/EvaluacionTransporte'
import FlujoTransporte from '../secciones/industria/FlujoTransporte'
import IntroduccionTransporte from '../secciones/industria/IntroduccionTransporte'
import ModulosTransporte from '../secciones/industria/ModulosTransporte'
import NavegacionIndustria from '../secciones/industria/NavegacionIndustria'
import PortadaIndustria from '../secciones/industria/PortadaIndustria'
import PreguntasIndustria from '../secciones/industria/PreguntasIndustria'
import { ancho } from '../secciones/industria/estilos'

export default function TransporteDeCarga() {
  return <div className="bg-[#f5f5ee]">
    <PortadaIndustria hero={datos.hero} acciones={datos.accionesPortada} pruebas={datos.pruebasPortada} transporte />
    <NavegacionIndustria datos={datos.navegacion} />
    <IntroduccionTransporte />
    <div className="border-y border-[#dbdfd5] py-[17px]"><AtajosIndustria {...datos.atajos} clase={ancho} /></div>
    <ModulosTransporte />
    <RecomendacionTransporte textos={datos.recomendacion} />
    <FlujoTransporte />
    <EvaluacionTransporte />
    <BeneficiosTransporte />
    <PreguntasIndustria datos={datos.faq} transporte />
    <CierreIndustria datos={datos.cierre} transporte />
  </div>
}
