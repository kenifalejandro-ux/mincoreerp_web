import t from '../contenido/Inicio'
import Icono from '../global/Icono'
import Seccion from './Seccion'

const iconos = ['integridad', 'documento', 'wifi', 'caja'] as const

export default function ControlInicio() {
  const [a, b, c, d] = t.controlTitulo
  return <Seccion id="control" etiqueta={t.control.etiqueta} titulo={<>{a}<br />{b}<br /><em className="text-[#8c958e] not-italic">{c}<br />{d}</em></>} entrada={t.control.entrada} familia="inicio" tono="neutral" disposicion="dos" eje>
    <dl className="mt-2.5 border-t border-[#dbdfd5]">{t.control.tarjetas.map(({ titulo, descripcion }, i) => <div key={titulo} className="grid grid-cols-[56px_1fr] gap-x-3.5 gap-y-1.5 border-b border-[#dbdfd5] py-7"><Icono tipo={iconos[i]} clase="row-span-2 size-11 bg-lima p-2.5" /><dt className="text-[17px] font-medium">{titulo}</dt><dd className="text-[13px] text-[#545756]">{descripcion}</dd></div>)}</dl>
  </Seccion>
}
