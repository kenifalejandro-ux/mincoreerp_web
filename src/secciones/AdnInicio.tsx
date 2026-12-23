import t from '../contenido/Inicio'
import Seccion from './Seccion'

export default function AdnInicio() {
  return <Seccion id="adn" etiqueta={t.adn.etiqueta} titulo={<>{t.adnTitulo[0]}<br /><em className="text-[#8c958e] not-italic">{t.adnTitulo[1]}</em></>} entrada={t.adn.entrada} familia="inicio" disposicion="dos" eje inversa>
    <div>{t.adn.tarjetas.map(({ titulo, descripcion }, i) => <details key={titulo} className="group border-b border-[#dbdfd5]" open={i === 0}><summary className="grid cursor-pointer list-none grid-cols-[30px_1fr_50px] items-center py-7 text-[clamp(20px,2.35vw,34px)] font-medium before:text-2xl before:content-['+'] group-open:before:content-['–'] [&::-webkit-details-marker]:hidden"><span>{titulo}</span><b className="justify-self-end font-mono text-[10px] font-medium text-[#8a918c]">0{i + 1}</b></summary><p className="mb-7 ml-[30px] max-w-[460px] text-sm leading-[1.6] text-[#545756]">{descripcion}</p></details>)}</div>
  </Seccion>
}
