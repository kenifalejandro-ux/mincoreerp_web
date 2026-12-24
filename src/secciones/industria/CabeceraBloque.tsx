import { cuerpo, kicker, titulo } from './estilos'

export default function CabeceraBloque({ datos, id, transporte = false, oscuro = false }: { datos: { etiqueta: string; titulo: string; entrada: string }; id: string; transporte?: boolean; oscuro?: boolean }) {
  const color = oscuro ? 'text-[#bccac4]' : 'text-[#54605a]'
  return <div className={`grid items-end ${transporte ? 'gap-[25px] min-[721px]:grid-cols-[1.16fr_1fr] min-[721px]:gap-[clamp(26px,9.2vw,140px)]' : 'gap-3 min-[721px]:grid-cols-[minmax(0,1.4fr)_minmax(220px,.6fr)] min-[721px]:gap-[26px]'}`}>
    <div><p className={`${kicker} ${color}`}>{datos.etiqueta}</p><h2 id={id} className={`tipo-h2 ${titulo} text-balance ${transporte ? 'mt-[18px] max-w-[16ch]' : ''}`}>{datos.titulo}</h2></div>
    <p className={`${cuerpo} ${color} ${transporte ? 'max-w-[40ch]' : 'max-w-[360px] min-[721px]:justify-self-end'}`}>{datos.entrada}</p>
  </div>
}
