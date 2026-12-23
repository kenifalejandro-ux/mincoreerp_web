// src/paginas/Operaciones.tsx
import t from '../contenido/Operaciones'
import { permisos, sectores } from '../contenido/OperacionesSecciones'
import rutas from '../contenido/rutas'
import Subnav from '../global/Subnav'
import CierreLima from '../secciones/CierreLima'
import { Dividida, ListaRegla } from '../secciones/operaciones/Dividida'
import Editorial from '../secciones/operaciones/Editorial'
import Historia from '../secciones/operaciones/Historia'
import Jornada from '../secciones/operaciones/Jornada'
import Medicion from '../secciones/operaciones/Medicion'
import Portada from '../secciones/operaciones/Portada'
import SinSenal from '../secciones/operaciones/SinSenal'
import Preguntas from '../secciones/Preguntas'
import Seccion from '../secciones/Seccion'

const base = rutas.Operaciones
const enlaces = [['El sistema', 'capas'], ['Unidades', 'unidades'], ['Viajes', 'viajes'], ['Combustible', 'combustible'], ['Control TV', 'control-tv'], ['Qué mide', 'medicion'], ['Alcance', 'faq']]
  .map(([texto, ancla]) => ({ texto, url: `${base}#${ancla}` }))

export default function Operaciones() {
  return (
    <>
      <Portada />
      <Subnav ruta={t.ruta} enlaces={enlaces} />
      <Editorial />
      <Historia />
      <SinSenal />
      <Jornada />
      <Medicion />
      <Dividida id="sectores" etiqueta={sectores.etiqueta} titulo={sectores.titulo} acento={sectores.acento} entrada={sectores.entrada}>
        <ListaRegla items={sectores.lista} />
      </Dividida>
      <Dividida id="roles" borde etiqueta={permisos.etiqueta} titulo={permisos.titulo} acento={permisos.acento} entrada={permisos.entrada}>
        <ListaRegla items={permisos.lista} />
      </Dividida>
      <Seccion id="faq" tono="claro" familia="ecosistema" disposicion="fijo" etiqueta={t.faq.etiqueta} titulo="Qué incluye." segundaLinea="Y qué no." colorAcento="text-[#7e8b16]" entrada={t.faq.entrada}>
        <Preguntas preguntas={t.faq.preguntas} editorial />
      </Seccion>
      <CierreLima {...t.cierre} id="contacto" />
    </>
  )
}
