import type { ReactNode } from 'react'
import { useLocation } from 'react-router'
import { soporte, type Servicio } from '../contenido/servicios'
import Subnav from '../global/Subnav'
import CierreLima from './CierreLima'
import ContenidoServicio from './ContenidoServicio'
import Portada from './Portada'
import Seccion from './Seccion'

export default function DetalleServicio({ textos: t, escena, ilustracion, capa }: { textos: Servicio; escena: ReactNode; ilustracion?: ReactNode; capa?: ReactNode }) {
  const ruta = useLocation().pathname
  return <>
    <Portada textos={t.hero} explorar={soporte.ver} destino={`${ruta}#descripcion`} demo={t.demo} destinoDemo={`${ruta}#cierre`} prueba={t.prueba} capa={capa} foto="servicios" familia="servicios" />
    <Subnav ruta={t.ruta} enlaces={[{ texto: soporte.descripcion, url: `${ruta}#descripcion` }, { texto: soporte.caracteristicas, url: `${ruta}#c1` }, { texto: soporte.faq, url: `${ruta}#faq` }]} />
    <Seccion {...t.detalle} disposicion="dos" id="resumen">{escena}</Seccion>
    <ContenidoServicio textos={t} ilustracion={ilustracion} />
    <CierreLima {...t.cierre} />
  </>
}
