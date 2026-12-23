// src/paginas/Proveedores.tsx
import { Link } from 'react-router'
import { enlacesSubnav, portada as p, preguntas, beneficios, evolucion, indicadores, cierre } from '../contenido/ProveedoresSecciones'
import rutas from '../contenido/rutas'
import BotonDemo from '../global/BotonDemo'
import Icono from '../global/Icono'
import Subnav from '../global/Subnav'
import FotoPortada from '../secciones/ecosistema/FotoPortada'
import { Beneficios, Contacto, Evolucion, Indicadores, Preguntas } from '../secciones/ecosistema/Listas'
import Hero from '../secciones/Hero'
import Documental from '../secciones/proveedores/Documental'
import Ecosistema from '../secciones/proveedores/Ecosistema'
import Recorrido from '../secciones/proveedores/Recorrido'
import { Categorias, Resuelve } from '../secciones/proveedores/Resuelve'

const base = rutas.Proveedores
const enlaces = enlacesSubnav.map(([texto, ancla]) => ({ texto, url: `${base}#${ancla}` }))

export default function Proveedores() {
  return (
    <>
      <Hero etiqueta={p.etiqueta} titulo={p.titulo} acento={p.acento} descripcion={p.descripcion} variante="producto" estiloMaqueta nota={p.nota}
        visual={<FotoPortada {...p.imagen} pie={p.imagen.pie} />}
        acciones={<>
          <BotonDemo texto={p.acciones.principal} url={`${base}#que-resuelve`} />
          <Link to={`${base}#contacto`} className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-[#aebdb3]/40 px-4 text-[13px] font-extrabold text-white hover:border-lima hover:bg-white/10">{p.acciones.secundaria}<Icono tipo="diagonal" clase="size-[15px]" /></Link>
        </>} />
      <Subnav compacto ruta="Nuestros productos / Mincore ERP / Proveedores" enlaces={enlaces} />
      <Resuelve />
      <Categorias />
      <Recorrido />
      <Documental />
      <Ecosistema />
      <Indicadores id="indicadores" {...indicadores} />
      <Beneficios id="perfiles" {...beneficios} />
      <Evolucion id="evolucion" {...evolucion} />
      <Preguntas id="faq" {...preguntas} />
      <Contacto {...cierre} />
    </>
  )
}
