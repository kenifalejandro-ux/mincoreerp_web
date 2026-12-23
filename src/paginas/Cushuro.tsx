// src/paginas/Cushuro.tsx
import t from '../contenido/Cushuro'
import { enlacesRecursos } from '../contenido/Noticias'
import Subnav from '../global/Subnav'
import ColumnaEditorial from '../secciones/ColumnaEditorial'
import ColumnasCaso from '../secciones/ColumnasCaso'
import Hero from '../secciones/Hero'
import Indicadores from '../secciones/Indicadores'
import Seccion from '../secciones/Seccion'
import TablaIndicadores from '../secciones/TablaIndicadores'
import TarjetaRecurso from '../secciones/TarjetaRecurso'
export default function Cushuro() {
  return <><Hero {...t.hero} /><Subnav ruta={t.ruta} enlaces={enlacesRecursos} />
    <Seccion {...t.resultados} titulo={<>{t.resultados.titulo} <em className="text-lima not-italic">{t.resultados.acento}</em></>} tono="oscuro"><Indicadores cifras={t.resultados.cifras} /></Seccion>
    <ColumnasCaso><ColumnaEditorial {...t.cliente} /><ColumnaEditorial {...t.reto} referencia={t.referencial} /></ColumnasCaso>
    <ColumnasCaso claro><ColumnaEditorial {...t.web} /><ColumnaEditorial {...t.erp} /></ColumnasCaso>
    <ColumnasCaso><ColumnaEditorial {...t.antes} referencia={t.referencial} referenciaItem={1} /><ColumnaEditorial {...t.despues} /></ColumnasCaso>
    <Seccion {...t.indicadores}><TablaIndicadores cifras={t.indicadores.cifras} etiqueta={t.indicadores.etiqueta} /></Seccion>
    <Seccion {...t.cambios} tono="claro"><div className="mt-12 grid grid-cols-[repeat(auto-fill,minmax(min(100%,280px),1fr))] gap-6">{t.cambios.tarjetas.map(caso => <TarjetaRecurso key={caso.titulo} {...caso} referencial />)}</div></Seccion>
    <ColumnasCaso><ColumnaEditorial {...t.testimonio} /><ColumnaEditorial {...t.conversacion} /></ColumnasCaso>
  </>
}
