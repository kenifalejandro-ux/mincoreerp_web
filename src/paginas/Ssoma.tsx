// src/paginas/Ssoma.tsx
import { Link } from 'react-router'
import { enlacesSubnav, portada as p, cierre, evolucion, indicadores, preguntas } from '../contenido/SsomaSecciones'
import rutas from '../contenido/rutas'
import BotonDemo from '../global/BotonDemo'
import Icono from '../global/Icono'
import Subnav from '../global/Subnav'
import { Contacto, Evolucion, Indicadores, Preguntas } from '../secciones/ecosistema/Listas'
import Hero from '../secciones/Hero'
import Conectado from '../secciones/ssoma/Conectado'
import Flujo from '../secciones/ssoma/Flujo'
import { QueEs, Resuelve, Valor } from '../secciones/ssoma/Inicio'
import PortadaVisual from '../secciones/ssoma/Portada'
import { Pestanas, Previene } from '../secciones/ssoma/Previene'
import { Perfiles, Tecnologia } from '../secciones/ssoma/Tecnologia'

const base = rutas.Ssoma
const enlaces = enlacesSubnav.map(([texto, ancla]) => ({ texto, url: `${base}#${ancla}` }))

export default function Ssoma() {
  return (
    <>
      <Hero etiqueta={p.etiqueta} titulo={p.titulo} acento={p.acento} descripcion={p.descripcion} variante="producto" estiloMaqueta nota={p.nota} visual={<PortadaVisual />}
        acciones={<>
          <BotonDemo texto={p.acciones.principal} url={`${base}#campo-oficina`} />
          <Link to={`${base}#contacto`} className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-[#aebdb3]/40 px-4 text-[13px] font-extrabold text-white hover:border-lima hover:bg-white/10">{p.acciones.secundaria}<Icono tipo="diagonal" clase="size-[15px]" /></Link>
        </>} />
      <Valor />
      <Subnav compacto ruta="Nuestros productos / Mincore ERP / SSOMA" enlaces={enlaces} />
      <QueEs />
      <Conectado />
      <Resuelve />
      <Previene />
      <Flujo />
      <Pestanas />
      <Indicadores id="indicadores" {...indicadores} />
      <Tecnologia />
      <Perfiles />
      <Evolucion id="evolucion" dividido {...evolucion} />
      <Preguntas id="faq" {...preguntas} />
      <Contacto {...cierre} />
    </>
  )
}
