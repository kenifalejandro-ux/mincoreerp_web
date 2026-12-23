// src/paginas/AcercaDeMincore.tsx
import t from '../contenido/AcercaDeMincore'
import { enlacesAcerca } from '../contenido/Contactanos'
import Subnav from '../global/Subnav'
import CierreLima from '../secciones/CierreLima'
import Hero from '../secciones/Hero'
import LineaDeTiempo from '../secciones/LineaDeTiempo'
import Seccion from '../secciones/Seccion'
import ValoresAcerca from '../secciones/ValoresAcerca'

export default function AcercaDeMincore() {
  return <>
    <Hero {...t.hero} variante="acerca" /><Subnav ruta={t.ruta} enlaces={enlacesAcerca} />
    <Seccion {...t.intro} disposicion="dos"><div className="space-y-3.5 text-[17px] leading-[1.7] text-[#3a4441]">{t.proposito.map(p => <p key={p}>{p}</p>)}</div></Seccion>
    <ValoresAcerca textos={t.valores} />
    <Seccion {...t.historia}><LineaDeTiempo eventos={t.historia.eventos} /></Seccion>
    <ValoresAcerca textos={t.metodologia} />
    <CierreLima {...t.cierre} />
  </>
}
