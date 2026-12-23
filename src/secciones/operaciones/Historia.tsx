// src/secciones/operaciones/Historia.tsx
// Recorrido operativo en 4 capítulos: eje central que avanza con el scroll y, en pantallas
// de 701 px o más, un tablero fijo a la derecha que cambia según el capítulo en pantalla.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { pasos, type Paso } from '../../contenido/OperacionesSecciones'
import { IconoOps } from './dibujos'
import { TableroCombustible, TableroControlTv, TableroUnidades, TableroViajes } from './Tableros'

const tableros: Record<string, ReactNode> = {
  unidades: <TableroUnidades />, viajes: <TableroViajes />, combustible: <TableroCombustible />, 'control-tv': <TableroControlTv />,
}

function useMedia(consulta: string) {
  return useSyncExternalStore(
    (aviso) => { const m = matchMedia(consulta); m.addEventListener('change', aviso); return () => m.removeEventListener('change', aviso) },
    () => matchMedia(consulta).matches,
    () => true,
  )
}

function Claves({ claves }: { claves: Paso['claves'] }) {
  return (
    <ul className="mt-[23px] grid max-w-[490px] border-t border-[#e1e7dc]">
      {claves.map((c) => (
        <li key={c.negrita} className="relative border-b border-[#e1e7dc] py-2.5 pl-[18px] text-[13px] leading-[1.57] text-[#414d45] before:absolute before:top-[18px] before:left-px before:size-[5px] before:rotate-45 before:border before:border-[#778620]">
          <strong className="text-oscuro">{c.negrita}</strong> {c.texto}
        </li>
      ))}
    </ul>
  )
}

function Detalles({ detalles }: { detalles: Paso['detalles'] }) {
  if (!detalles.length) return null
  return (
    <div className="mt-[19px] max-w-[490px] rounded-[10px] border border-[#dce2d8] bg-[#f7f8f3]">
      {detalles.map((d) => (
        <details key={d.titulo} className="group border-[#dce2d8] not-first:border-t">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-[13px] py-[11px] text-xs font-extrabold text-oscuro after:font-mono after:text-[15px] after:leading-none after:text-[#4f5e11] after:content-['+'] group-open:after:content-['−'] [&::-webkit-details-marker]:hidden">{d.titulo}</summary>
          {d.parrafos.map((p) => <p key={p} className="px-[13px] pb-[11px] text-[13px] leading-[1.62] text-[#46534a]">{p}</p>)}
        </details>
      ))}
    </div>
  )
}

function Capitulo({ paso, pasado, escritorio, refCapitulo }: { paso: Paso; pasado: boolean; escritorio: boolean; refCapitulo: (el: HTMLElement | null) => void }) {
  return (
    <section ref={refCapitulo} id={paso.id} aria-labelledby={`${paso.id}-titulo`}
      className="relative scroll-mt-0 border-t border-[#e6eae3] pt-[35px] pr-margen pb-[62px] pl-[51px] last:border-b min-[701px]:min-h-[690px] min-[701px]:p-0 min-[701px]:pt-[76px] min-[701px]:pb-[92px]">
      <span aria-hidden="true" data-pasado={pasado}
        className="absolute top-[37px] left-[19px] z-3 grid size-[34px] -translate-x-1/2 place-items-center rounded-full border border-[#a4afa4] bg-[#f7f8f3] font-mono text-[10px] text-[#455147] transition-all duration-250 data-[pasado=true]:border-oscuro data-[pasado=true]:bg-lima data-[pasado=true]:text-oscuro data-[pasado=true]:shadow-[0_0_0_7px_rgb(221_245_0/.16)] min-[701px]:top-[94px] min-[701px]:left-full min-[701px]:size-[39px]">
        {paso.numero}
      </span>
      <div className="flex min-w-0 flex-col justify-center min-[701px]:py-[30px] min-[701px]:pr-[clamp(22px,4vw,60px)]">
        <p className="mt-[22px] font-mono text-[15px] leading-[1.7] font-medium tracking-[.13em] text-[#545f57] uppercase">{paso.etiqueta}</p>
        <h3 id={`${paso.id}-titulo`} className="mt-[17px] max-w-[530px] text-[clamp(36px,10vw,49px)] leading-[.99] font-semibold tracking-[-.075em] min-[701px]:mt-[23px] min-[701px]:text-[clamp(34px,4.35vw,58px)]">
          {paso.titulo} <em className="text-[#7e8b16] not-italic">{paso.acento}</em>
        </h3>
        <p className="mt-[22px] max-w-[470px] text-[13px] leading-[1.7] text-[#545f57] min-[701px]:text-[15px]">{paso.entrada}</p>
        <Claves claves={paso.claves} />
        <Detalles detalles={paso.detalles} />
        {paso.nota && (
          <p className="mt-[22px] flex items-start gap-2.5 text-[13px] leading-[1.6] text-[#49554e]">
            <IconoOps tipo="tv" className="mt-px size-[21px] shrink-0 rounded-full bg-lima p-[3px] text-oscuro" />
            <span><strong className="text-oscuro">{paso.nota.negrita}</strong> {paso.nota.texto}</span>
          </p>
        )}
      </div>
      {!escritorio && <div className="mt-[29px]">{tableros[paso.id]}</div>}
    </section>
  )
}

export default function Historia() {
  const escritorio = useMedia('(min-width: 701px)')
  const pista = useRef<HTMLDivElement>(null)
  const capitulos = useRef<(HTMLElement | null)[]>([])
  const [progreso, setProgreso] = useState(0)
  const [pasados, setPasados] = useState<boolean[]>(() => pasos.map(() => false))
  const [activo, setActivo] = useState(0)

  useEffect(() => {
    const actualizar = () => {
      const caja = pista.current?.getBoundingClientRect()
      if (!caja) return
      const medio = innerHeight * 0.53, linea = innerHeight * 0.45
      setProgreso(Math.max(0, Math.min(1, (medio - caja.top) / caja.height)) * 100)
      const tops = capitulos.current.map((c) => c?.getBoundingClientRect().top ?? Infinity)
      setPasados(tops.map((t) => t < medio))
      setActivo(tops.reduce((a, t, i) => (t <= linea ? i : a), 0))
    }
    actualizar()
    addEventListener('scroll', actualizar, { passive: true })
    addEventListener('resize', actualizar)
    return () => { removeEventListener('scroll', actualizar); removeEventListener('resize', actualizar) }
  }, [])

  return (
    <div ref={pista} style={{ '--rail': 'clamp(22px,4vw,60px)' } as CSSProperties}
      className="relative isolate overflow-visible bg-white min-[701px]:grid min-[701px]:grid-cols-2 min-[701px]:overflow-clip min-[701px]:px-[calc((100%-min(100%-2*var(--spacing-margen),1320px))/2)]">
      <div aria-hidden="true" style={{ '--progreso': `${progreso}%` } as CSSProperties}
        className="pointer-events-none absolute inset-y-0 left-[19px] z-0 w-0.5 -translate-x-1/2 bg-[repeating-linear-gradient(to_bottom,#cad1c8_0_4px,transparent_4px_9px)] after:absolute after:top-0 after:-left-px after:h-(--progreso) after:w-1 after:rounded-[5px] after:bg-oscuro after:transition-[height] after:duration-100 after:ease-linear after:content-[''] min-[701px]:left-1/2" />
      <div className="min-w-0">
        {pasos.map((p, i) => (
          <Capitulo key={p.id} paso={p} pasado={pasados[i]} escritorio={escritorio} refCapitulo={(el) => { capitulos.current[i] = el }} />
        ))}
      </div>
      {escritorio && (
        <div className="relative min-w-0 pl-(--rail)">
          <div className="sticky top-[clamp(88px,22vh,176px)] grid pt-[clamp(14px,calc(19vh-78px),76px)] pb-[18px] min-[801px]:top-44 min-[801px]:pt-[76px]">
            {pasos.map((p, i) => (
              <div key={p.id} data-activo={i === activo}
                className="invisible col-start-1 row-start-1 w-[min(100%,520px)] translate-y-3.5 justify-self-end opacity-0 transition-[opacity,transform,visibility] duration-500 data-[activo=true]:visible data-[activo=true]:translate-y-0 data-[activo=true]:opacity-100">
                {tableros[p.id]}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
