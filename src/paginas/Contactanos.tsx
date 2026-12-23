// src/paginas/Contactanos.tsx
import t, { enlacesAcerca } from '../contenido/Contactanos'
import Subnav from '../global/Subnav'
import DatosContacto from '../secciones/DatosContacto'
import FormularioContacto from '../secciones/FormularioContacto'
import Hero from '../secciones/Hero'
import Seccion from '../secciones/Seccion'
export default function Contactanos() {
  return <><Hero {...t.hero} variante="acerca" /><Subnav ruta={t.ruta} enlaces={enlacesAcerca} />
    <Seccion {...t.intro} disposicion="dos" bajoTitulo={<DatosContacto datos={t.datos} />}>
      <FormularioContacto textos={t.formulario} />
    </Seccion>
  </>
}
