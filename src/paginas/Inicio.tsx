import t from '../contenido/Inicio'
import AdnInicio from '../secciones/AdnInicio'
import CampoInicio from '../secciones/CampoInicio'
import CentroControlInicio from '../secciones/CentroControlInicio'
import ControlInicio from '../secciones/ControlInicio'
import FranjaModulos from '../secciones/FranjaModulos'
import IntroduccionInicio from '../secciones/IntroduccionInicio'
import ModuloInicio from '../secciones/ModuloInicio'
import PanelProducto from '../secciones/PanelProducto'
import Portada from '../secciones/Portada'
import PreguntasInicio from '../secciones/PreguntasInicio'
import Seccion from '../secciones/Seccion'
import SolicitudDemo from '../secciones/SolicitudDemo'
import TableroInicio from '../secciones/TableroInicio'
import VentajasInicio from '../secciones/VentajasInicio'

export default function Inicio() {
  return <>
    <Portada textos={t.hero} explorar={t.explorar} destino="/#producto" destinoDemo="/#contacto" foto="mina" />
    <IntroduccionInicio />
    <CentroControlInicio />
    <TableroInicio textos={t.tablero} />
    <ModuloInicio />
    <FranjaModulos />
    <CampoInicio />
    <VentajasInicio />
    <ControlInicio />
    <PanelProducto />
    <AdnInicio />
    <PreguntasInicio />
    <Seccion id="contacto" {...t.cierre} familia="inicio" tono="lima" disposicion="dos" eje><SolicitudDemo textos={t.demo} /></Seccion>
  </>
}
