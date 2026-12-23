import t from '../contenido/Inicio'
import Seccion from './Seccion'

export default function PreguntasInicio() {
  const [a, b, c, d] = t.faqTitulo
  return <Seccion id="faq" etiqueta={t.faq.etiqueta} titulo={<>{a}<br />{b} <em className="text-[#8c958e] not-italic">{c}<br />{d}</em></>} familia="inicio" tono="claro" disposicion="dos" eje>
    <div className="border-t border-[#dbdfd5]">{t.faq.preguntas.map(({ pregunta, respuesta }, i) => <details key={pregunta} className="group border-b border-[#dbdfd5]" open={i === 0}><summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 font-semibold after:text-[22px] after:leading-none after:content-['+'] group-open:after:content-['–'] [&::-webkit-details-marker]:hidden">{pregunta}</summary><p className="mb-6 text-sm leading-[1.6] text-[#545756]">{respuesta}</p></details>)}</div>
  </Seccion>
}
