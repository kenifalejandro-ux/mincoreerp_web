// src/secciones/ModuloConFoto.tsx
import Seccion from './Seccion'
export default function ModuloConFoto({ id, etiqueta, titulo, descripcion, foto }: { id: string; etiqueta: string; titulo: string; descripcion?: string; foto: string }) {
  return <Seccion id={id} etiqueta={etiqueta} titulo={titulo} entrada={descripcion} disposicion="dos" tono="claro"><img src={foto} alt="" className="aspect-video w-full rounded-xl object-cover" /></Seccion>
}
