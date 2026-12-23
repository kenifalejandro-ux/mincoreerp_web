// src/paginas/Mantenimiento.tsx
import { Link } from 'react-router'
import { enlacesSubnav, portada as p, cierre, evolucion, indicadores, perfiles, preguntas } from '../contenido/MantenimientoSecciones'
import rutas from '../contenido/rutas'
import BotonDemo from '../global/BotonDemo'
import Icono from '../global/Icono'
import Subnav from '../global/Subnav'
import { Beneficios, Contacto, Evolucion, Indicadores, Preguntas } from '../secciones/ecosistema/Listas'
import Hero from '../secciones/Hero'
import Ecosistema from '../secciones/mantenimiento/Ecosistema'
import Experiencia from '../secciones/mantenimiento/Experiencia'
import { Empresas, Resuelve } from '../secciones/mantenimiento/Inicio'
import PortadaVisual from '../secciones/mantenimiento/Portada'
import Recorrido from '../secciones/mantenimiento/Recorrido'

const base = rutas.Mantenimiento
const enlaces = enlacesSubnav.map(([texto, ancla]) => ({ texto, url: `${base}#${ancla}` }))

export default function Mantenimiento() {
  return (
    <>
      <Hero etiqueta={p.etiqueta} titulo={p.titulo} acento={p.acento} descripcion={p.descripcion} variante="producto" estiloMaqueta visual={<PortadaVisual />}
        acciones={<>
          <BotonDemo texto={p.acciones.principal} url={`${base}#que-resuelve`} />
          <Link to={`${base}#contacto`} className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-[#aebdb3]/40 px-4 text-[13px] font-extrabold text-white hover:border-lima hover:bg-white/10">{p.acciones.secundaria}<Icono tipo="diagonal" clase="size-[15px]" /></Link>
        </>} />
      <Subnav compacto ruta="Nuestros productos / Mincore ERP / Mantenimiento" enlaces={enlaces} />
      <Resuelve />
      <Empresas />
      <Recorrido />
      <Experiencia />
      <Ecosistema />
      <Indicadores id="indicadores" {...indicadores} />
      <Beneficios id="perfiles" {...perfiles} />
      <Evolucion id="evolucion" {...evolucion} />
      <Preguntas id="faq" {...preguntas} />
      <Contacto {...cierre} />
    </>
  )
}
