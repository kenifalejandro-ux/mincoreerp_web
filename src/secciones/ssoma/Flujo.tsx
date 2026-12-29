// src/secciones/ssoma/Flujo.tsx
// «Cómo funciona un día»: cinco pasos, cada uno con su pantalla ilustrativa.
import { flujo as f } from '../../contenido/SsomaSecciones'
import Lectura from '../ecosistema/Lectura'
import PantallaDia from './PantallasDia'

const mono = 'font-mono'

export default function Flujo() {
  return (
    <Lectura id="flujo" tono="crema" etiqueta={f.etiqueta} titulo={f.titulo} acento={f.acento} entrada={f.entrada}>
      {f.pasos.map((p, i) => (
        <article key={p.etiqueta} className="grid items-center gap-[clamp(16px,2.4vw,32px)] border-t border-[#d6dad2] py-[30px] last:border-b min-[1101px]:grid-cols-[minmax(0,.92fr)_minmax(0,1.08fr)] max-[620px]:py-6">
          <div className="min-w-0">
            <div className={`flex flex-wrap items-center gap-x-3 gap-y-2 ${mono} text-[10px] leading-normal tracking-[.06em] text-[#535f17] uppercase`}>{p.etiqueta}
              <span className={`inline-flex w-fit max-w-full rounded-[3px] border px-[7px] py-[3px] text-[9px] leading-[1.4] tracking-[.02em] normal-case ${p.pendiente ? 'border-[#d9c7a1] bg-[#f7f2e7] text-[#85642b]' : 'border-[#cbd4c6] text-[#596a57]'}`}>{p.estado}</span>
            </div>
            <h3 className="tipo-h3 mt-2.5">{p.titulo}</h3>
            <p className="tipo-p-chico mt-[11px] text-[#4d5c55]">{p.texto}</p>
            <ul className="mt-3 grid gap-[7px]">{p.puntos.map((x) => <li key={x} className="relative pl-3.5 text-xs leading-[1.55] text-[#4d5c55] before:absolute before:top-[.63em] before:left-0 before:size-[5px] before:rotate-45 before:bg-[#9daa57] before:content-['']">{x}</li>)}</ul>
          </div>
          <PantallaDia paso={i} {...p.pantalla} />
        </article>
      ))}
    </Lectura>
  )
}
