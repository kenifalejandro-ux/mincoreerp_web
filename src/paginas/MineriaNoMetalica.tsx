import datos from '../contenido/MineriaNoMetalica'
import BeneficiosMineria from '../secciones/industria/BeneficiosMineria'
import CierreIndustria from '../secciones/industria/CierreIndustria'
import EvaluacionMineria from '../secciones/industria/EvaluacionMineria'
import FlujoMineria from '../secciones/industria/FlujoMineria'
import IntroduccionMineria from '../secciones/industria/IntroduccionMineria'
import ModulosMineria from '../secciones/industria/ModulosMineria'
import NavegacionIndustria from '../secciones/industria/NavegacionIndustria'
import PortadaIndustria from '../secciones/industria/PortadaIndustria'
import PreguntasIndustria from '../secciones/industria/PreguntasIndustria'
import TiposOperacion from '../secciones/industria/TiposOperacion'
import useAparicion from '../secciones/industria/useAparicion'

export default function MineriaNoMetalica() {
  const pagina = useAparicion()
  return <div ref={pagina} className="bg-[#f5f5ee]">
    <PortadaIndustria hero={datos.hero} acciones={datos.accionesPortada} pruebas={datos.pruebasPortada} />
    <NavegacionIndustria datos={datos.navegacion} />
    <IntroduccionMineria />
    <ModulosMineria />
    <TiposOperacion datos={datos.operaciones} modulos={datos.modulos.fichas} />
    <FlujoMineria />
    <EvaluacionMineria />
    <BeneficiosMineria />
    <PreguntasIndustria datos={datos.faq} />
    <CierreIndustria datos={datos.cierre} />
  </div>
}
