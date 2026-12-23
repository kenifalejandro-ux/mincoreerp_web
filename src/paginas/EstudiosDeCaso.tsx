// src/paginas/EstudiosDeCaso.tsx
import t from '../contenido/EstudiosDeCaso'
import { enlacesRecursos } from '../contenido/Noticias'
import Subnav from '../global/Subnav'
import Hero from '../secciones/Hero'
import Seccion from '../secciones/Seccion'
import TarjetaRecurso from '../secciones/TarjetaRecurso'
export default function EstudiosDeCaso() {
  return <><Hero {...t.hero} /><Subnav ruta={t.ruta} enlaces={enlacesRecursos} />
    <Seccion {...t.lista}><div className="mt-12 grid grid-cols-[repeat(auto-fill,minmax(min(100%,280px),1fr))] gap-6"><TarjetaRecurso {...t.caso} /></div></Seccion>
  </>
}
