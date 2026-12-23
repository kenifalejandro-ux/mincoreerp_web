// src/paginas/Noticias.tsx
import t, { enlacesRecursos, noticia } from '../contenido/Noticias'
import Subnav from '../global/Subnav'
import Hero from '../secciones/Hero'
import ListaNoticias from '../secciones/ListaNoticias'
import Seccion from '../secciones/Seccion'
export default function Noticias() {
  return <><Hero {...t.hero} /><Subnav ruta={noticia.ruta} enlaces={enlacesRecursos} />
    <Seccion {...t.lista}><ListaNoticias /></Seccion>
  </>
}
