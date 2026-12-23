// src/secciones/operaciones/Jornada.tsx
// «La jornada del volquete 12»: línea de tiempo de un caso ilustrativo.
import { jornada as j } from '../../contenido/OperacionesSecciones'
import { Dividida } from './Dividida'

export default function Jornada() {
  return (
    <Dividida id="jornada" etiqueta={j.etiqueta} titulo={j.titulo} acento={j.acento} entrada={j.entrada}>
      <ol>
        {j.momentos.map((m) => (
          <li key={m.hora} className="grid grid-cols-[minmax(95px,.35fr)_1fr] gap-4 border-t border-[#d7ded6] py-3 last:border-b max-[480px]:gap-2.5">
            <div className="grid content-start gap-1">
              {m.hora.includes(':') ? <time dateTime={m.hora} className="text-base font-extrabold tracking-[-.035em]">{m.hora}</time> : <strong className="text-base font-extrabold tracking-[-.035em]">{m.hora}</strong>}
              <span className="font-mono text-[9px] tracking-[.05em] text-[#546157]">{m.rol}</span>
            </div>
            <div>
              <h3 className="text-base tracking-[-.035em]">{m.titulo}</h3>
              <p className="mt-[3px] text-sm leading-[1.58] text-[#526056]">{m.texto}</p>
            </div>
          </li>
        ))}
      </ol>
    </Dividida>
  )
}
