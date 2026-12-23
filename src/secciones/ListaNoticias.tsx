import guias from '../contenido/guias'
import { noticia } from '../contenido/Noticias'
import TarjetaRecurso from './TarjetaRecurso'

export default function ListaNoticias() {
  return <div className="mt-12 grid grid-cols-[repeat(auto-fill,minmax(min(100%,280px),1fr))] gap-6">
    {guias.map(({ titulo, resumen, url }) => <TarjetaRecurso key={url} titulo={titulo} descripcion={resumen} etiqueta={noticia.etiqueta} meta={noticia.autor} enlace={{ texto: noticia.leer, url }} />)}
  </div>
}
