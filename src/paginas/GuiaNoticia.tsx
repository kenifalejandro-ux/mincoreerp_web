// src/paginas/GuiaNoticia.tsx
import { useLocation } from 'react-router'
import guias, { type Guia } from '../contenido/guias'
import { enlacesRecursos, noticia } from '../contenido/Noticias'
import Subnav from '../global/Subnav'
import ArticuloNoticia from '../secciones/ArticuloNoticia'
import Hero from '../secciones/Hero'
import NoEncontrada from './NoEncontrada'
export default function GuiaNoticia() {
  const useLocationRuta = useLocation().pathname.replace(/\/$/, "").toLowerCase()
  const guia: Guia | undefined = guias.find(g => g.url === useLocationRuta)
  return guia ? <><Hero etiqueta={`${noticia.seccion} · ${guia.titulo}`} titulo={guia.titulo} descripcion={guia.descripcion} />
    <Subnav ruta={noticia.ruta} enlaces={enlacesRecursos} /><ArticuloNoticia key={guia.titulo} guia={guia} /></> : <NoEncontrada />
}
