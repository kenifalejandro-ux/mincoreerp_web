// src/secciones/TableroInicio.tsx — el Control TV del ERP, dibujado como en la maqueta (#30).
// Es una ilustración: solo «Pantalla completa» y «Salir» son botones. Los gráficos se llenan al entrar en pantalla.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import t from '../contenido/TableroInicio'

const tarjeta = 'min-w-0 rounded-xl border border-blanco/8 bg-[#0e1618]/92 px-4 py-3.5'
const nota = 'text-[11px] text-blanco/60'
const boton = 'cursor-pointer rounded-[9px] border border-blanco/14 px-3.5 py-2 text-xs font-semibold hover:border-lima hover:text-lima'
const curva = 'ease-[cubic-bezier(.2,.7,.2,1)] motion-safe:transition-all'
const mapaDigital = {
  background: 'radial-gradient(60% 70% at 55% 55%, transparent 30%, #0a1314 100%), radial-gradient(rgb(221 245 0 / .22) 1px, transparent 1.4px) 0 0 / 9px 9px, linear-gradient(rgb(255 255 255 / .04) 1px, transparent 1px) 0 0 / 54px 54px, linear-gradient(90deg, rgb(255 255 255 / .04) 1px, transparent 1px) 0 0 / 54px 54px, #0a1314',
}

function Titulo({ children }: { children: ReactNode }) {
  return <h4 className="font-mono text-[10px] font-medium tracking-[.14em] text-blanco/65 uppercase">{children}</h4>
}
function Cabecera({ titulo, children }: { titulo: string; children: ReactNode }) {
  return <div className="flex items-baseline justify-between gap-3"><Titulo>{titulo}</Titulo><div className="shrink-0 text-lg font-semibold">{children}</div></div>
}
function Opciones({ lista, activa }: { lista: string[]; activa: number }) {
  return <div className="flex rounded-[10px] border border-blanco/12 bg-blanco/3 p-[3px]">{lista.map((o, i) => <span key={o} className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${i === activa ? 'bg-lima text-oscuro' : 'text-blanco/60'}`}>{o}</span>)}</div>
}
function Leyenda({ lista }: { lista: { nombre: string; color: string }[] }) {
  return <div className={`mt-3 flex flex-wrap gap-x-3.5 gap-y-1 ${nota}`}>{lista.map(l => <span key={l.nombre} className="flex items-center gap-1.5"><i className="size-[7px] rounded-xs" style={{ background: l.color }} />{l.nombre}</span>)}</div>
}
function Anillo({ parte, color, lleno, grande = false, children }: { parte: number; color: string; lleno: boolean; grande?: boolean; children: ReactNode }) {
  return <div className={`relative grid shrink-0 place-items-center font-semibold ${grande ? 'size-28 text-xl' : 'size-[76px] text-sm'}`}>
    <svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90" fill="none" strokeWidth="10" aria-hidden="true">
      <circle cx="50" cy="50" r="45" stroke="rgb(255 255 255 / .1)" />
      <circle cx="50" cy="50" r="45" stroke={color} pathLength="100" className={`${curva} duration-[1300ms]`} style={{ strokeDasharray: `${lleno ? parte : 0} 100` }} />
    </svg>
    <b className="relative font-semibold">{children}</b>
  </div>
}
// Cuenta de 0 al valor cuando el tablero entra en pantalla. En reposo (y en el HTML publicado) muestra el valor final.
function Cuenta({ valor, decimales = 0, fase }: { valor: number; decimales?: number; fase: Fase }) {
  const [n, setN] = useState(valor)
  useEffect(() => {
    if (fase !== 'llenando') return
    let id = 0
    const inicio = performance.now()
    const paso = (ahora: number) => {
      const p = Math.min(1, (ahora - inicio) / 1200)
      setN(valor * (1 - (1 - p) ** 3))
      if (p < 1) id = requestAnimationFrame(paso)
    }
    id = requestAnimationFrame(paso)
    return () => cancelAnimationFrame(id)
  }, [fase, valor])
  return <>{(fase === 'vacio' ? 0 : fase === 'quieto' ? valor : n).toFixed(decimales)}</>
}

type Fase = 'quieto' | 'vacio' | 'llenando'

function Pantalla({ fase, accion }: { fase: Fase; accion: ReactNode }) {
  const lleno = fase !== 'vacio'
  const { flota, tanquetas, tanque } = t
  return <div className="rounded-[14px] border border-blanco/10 bg-[radial-gradient(120%_90%_at_50%_0%,#112023_0%,#0a1011_70%)] p-3.5 text-[13px] text-[#e8eeee] shadow-[0_40px_90px_rgb(0_0_0/.5)]">
    <div className="flex flex-wrap items-center justify-between gap-x-[18px] gap-y-3">
      <div className="flex items-center gap-3">
        <span className="size-[26px] shrink-0 rounded-full bg-[radial-gradient(circle,#0a1011_30%,var(--color-lima)_34%_100%)]" />
        <b className="text-xs font-semibold text-blanco/60">{t.marca}</b>
        <div className="ml-2 border-l border-blanco/12 pl-4"><h3 className="text-[17px] leading-tight font-semibold tracking-[-.02em]">{t.empresa}</h3><span className={nota}>{t.alcance}</span></div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Opciones lista={t.vistas} activa={0} /><Opciones lista={t.periodos} activa={0} />
        <span className={`flex items-center gap-[7px] ${nota}`}><i className="size-1.5 rounded-full bg-[#22c55e]" />{t.vivo}</span>
        <span className="text-lg font-semibold tracking-[-.03em] sm:text-[22px]">{t.hora}</span>
        {accion}
      </div>
    </div>
    <div className="mt-3.5 flex flex-wrap gap-2">{t.fichas.map(f => <span key={f.titulo} className="rounded-full border border-blanco/12 bg-blanco/4 px-3 py-1.5 text-xs font-semibold">{f.titulo}<b className={`ml-1.5 font-semibold ${f.alerta ? 'text-[#ff6b6b]' : 'text-lima'}`}><Cuenta valor={f.valor} fase={fase} /></b></span>)}</div>

    <div className="mt-3 grid gap-3 min-[561px]:grid-cols-2 min-[1001px]:grid-cols-4">
      <div className={tarjeta}><Titulo>{t.autonomia.titulo}</Titulo>
        <div className="mt-2.5 flex justify-around text-center">{t.autonomia.anillos.map(a => <div key={a.nombre} className={`grid justify-items-center gap-1.5 ${nota}`}><Anillo parte={a.parte} color={a.color} lleno={lleno}><span className="text-blanco">{a.valor} {a.unidad && <small className="text-[11px] font-normal">{a.unidad}</small>}</span></Anillo>{a.nombre}</div>)}</div>
      </div>
      <div className={tarjeta}><Titulo>{t.consumo.titulo}</Titulo>
        <p className="mt-1.5 text-xl font-semibold tracking-[-.03em]">{t.consumo.valor} <small className={`font-normal tracking-normal ${nota}`}>{t.consumo.unidad}</small></p>
        <div className="relative mt-3 h-[70px] bg-[repeating-linear-gradient(to_bottom,rgb(255_255_255/.07)_0_1px,transparent_1px_22px)]"><i className={`absolute inset-x-0 bottom-1.5 h-0.5 origin-left bg-[#38bdf8] ${curva} duration-[1600ms] ${lleno ? '' : 'scale-x-0'}`} /></div>
        <Leyenda lista={t.consumo.leyenda} />
      </div>
      <div className={tarjeta}><Titulo>{t.duracion.titulo}</Titulo>
        <p className="mt-1.5 text-xl font-semibold tracking-[-.03em]"><Cuenta valor={t.duracion.valor} decimales={1} fase={fase} /> <small className={`font-normal tracking-normal ${nota}`}>{t.duracion.unidad}</small></p>
        <div className="mt-2.5 flex h-[78px] items-end gap-[7px] px-3">{t.duracion.barras.map((h, i) => <i key={i} className={`flex-1 rounded-t-xs ${i === 1 || i === 6 ? 'bg-[#7b68c4]' : 'bg-[#a78bfa]'} ${curva} duration-1000`} style={{ height: lleno ? `${h}%` : 0, transitionDelay: `${i * 70}ms` }} />)}</div>
        <p className={`mt-2.5 ${nota}`}>{t.duracion.nota}</p>
      </div>
      <div className={`${tarjeta} flex flex-col`}><Titulo>{t.desvios.titulo}</Titulo><p className="grid min-h-24 flex-1 place-items-center text-center text-xs text-blanco/65">{t.desvios.vacio}</p><p className={nota}>{t.desvios.nota}</p></div>
    </div>

    <div className="mt-3 grid gap-3 min-[1001px]:grid-cols-[1fr_2.1fr_1.1fr]">
      <div className={tarjeta}>
        <div className="flex items-baseline justify-between gap-3"><Titulo>{flota.titulo}</Titulo><small className={nota}>{flota.total}</small></div>
        <div className="mt-3.5 flex items-center gap-4">
          <Anillo grande parte={flota.porcentaje} color="#38bdf8" lleno={lleno}><Cuenta valor={flota.porcentaje} fase={fase} />%</Anillo>
          <ul className="grid min-w-0 flex-1 gap-2 text-xs">{flota.estados.map(e => <li key={e.nombre} className="flex items-center gap-2"><i className="size-2 shrink-0 rounded-xs" style={{ background: e.color }} />{e.nombre}<b className="ml-auto font-semibold">{e.valor}</b></li>)}</ul>
        </div>
        <p className="mt-4 flex justify-between border-t border-blanco/10 pt-3 text-xs text-blanco/65">{flota.tipo}<b className="font-semibold">{flota.cantidad}</b></p>
      </div>
      <div className={tarjeta}>
        <div className="flex flex-wrap items-center justify-between gap-2"><Titulo>{t.mapa.titulo}</Titulo><Opciones lista={t.mapa.modos} activa={1} /></div>
        <div className="relative mt-3 h-[270px] overflow-hidden max-[560px]:h-[330px] rounded-[10px] border border-blanco/8" style={mapaDigital}>
          {[{ n: t.mapa.destino, c: 'top-[42%] left-[58%] text-[#fbbf24]' }, { n: t.mapa.origen, c: 'top-1/2 left-[42%] text-[#2dd4bf]' }].map(p => <span key={p.n} className={`absolute flex items-center gap-1.5 text-xs font-medium ${p.c}`}><i className="size-2.5 rounded-full border-2 border-current" /><span className="text-blanco">{p.n}</span></span>)}
          <span className="absolute top-[62%] left-[47%] rounded-md border border-[#38bdf8] px-2 py-0.5 text-[10px] text-[#38bdf8]">{t.mapa.unidad}</span>
          <div className="absolute right-2 bottom-2 left-2 flex w-fit flex-wrap gap-x-2.5 gap-y-1 rounded-[9px] border border-blanco/12 bg-[#0a1011]/85 px-2.5 py-[7px] text-[11px] font-semibold">{[t.mapa.todas, ...flota.estados].map(e => <span key={e.nombre} className="flex items-center gap-1.5"><i className="h-[3px] w-3 rounded-xs" style={{ background: e.color }} />{e.nombre} {e.valor}</span>)}</div>
        </div>
      </div>
      <div className={`${tarjeta} flex flex-col`}>
        <div className="flex items-baseline justify-between gap-3"><Titulo>{tanquetas.titulo}</Titulo><small className={nota}><Cuenta valor={tanquetas.saldo} fase={fase} /> {tanquetas.capacidad}</small></div>
        <ul className="mt-3 grid gap-3">{tanquetas.lista.map(q => <li key={q.nombre} className="grid grid-cols-[14px_1fr_70px_52px] items-center gap-2.5 text-xs">
          <i className={`h-6 w-3.5 rounded-[3px] ${q.medio ? 'bg-[#fbbf24]' : 'bg-[#a3c61e]'}`} /><span className="leading-tight"><b className="block font-semibold">{q.nombre}</b><small className="text-[10px] text-blanco/60">{q.base}</small></span>
          <span className="h-1 rounded-xs bg-blanco/10"><i className={`block h-full rounded-xs bg-[#2dd4bf] ${curva} duration-[1200ms]`} style={{ width: lleno ? `${q.parte}%` : 0 }} /></span><b className="text-right font-semibold whitespace-nowrap"><Cuenta valor={q.galones} fase={fase} /> gal</b>
        </li>)}</ul>
        <p className={`mt-6 mb-6 ${nota}`}>{tanquetas.nota}</p>
        <div className={`mt-auto grid grid-cols-2 gap-3.5 border-t border-blanco/10 pt-3 ${nota}`}>{[tanquetas.cisternas, tanquetas.llegar].map(d => <div key={d.titulo}>{d.titulo}<b className="mt-1 block text-base font-semibold text-blanco"><Cuenta valor={d.valor} fase={fase} /> gal</b></div>)}</div>
      </div>
    </div>

    <div className="mt-3 grid gap-3 min-[1001px]:grid-cols-[1.5fr_1fr]">
      <div className={tarjeta}><Cabecera titulo={tanque.titulo}><Cuenta valor={tanque.saldo} fase={fase} /> <small className={`font-normal ${nota}`}>{tanque.capacidad}</small></Cabecera>
        <div className="mt-2.5 flex items-start gap-4"><div className="relative h-24 w-16 shrink-0 overflow-hidden rounded-xl border border-blanco/20"><i className={`absolute inset-x-0 bottom-0 bg-lima/50 ${curva} duration-[1400ms]`} style={{ height: lleno ? `${tanque.nivel}%` : 0 }} /></div><Leyenda lista={tanque.leyenda} /></div>
      </div>
      <div className={tarjeta}><Cabecera titulo={t.urea.titulo}>{t.urea.valor} <small className={`font-normal ${nota}`}>{t.urea.unidad}</small></Cabecera><p className={`mt-2.5 ${nota}`}>{t.urea.nota}</p></div>
    </div>

    <div className="mt-3 grid rounded-xl border border-blanco/8 bg-[#0e1618]/92 min-[1001px]:grid-cols-[150px_repeat(5,minmax(0,1fr))]">
      <div className="flex items-center px-4 py-3.5"><Titulo>{t.eventos.titulo}</Titulo></div>
      {t.eventos.lista.map((e, i) => <div key={i} className={`border-t border-blanco/10 px-4 py-3.5 min-[1001px]:border-t-0 min-[1001px]:border-l ${nota}`}><time>{e.hora}</time><b className="my-1 flex items-center gap-2 text-[13px] leading-tight font-semibold text-blanco"><i className="size-2 shrink-0 rounded-full" style={{ background: e.color }} />{e.titulo}</b>{e.detalle}</div>)}
    </div>
  </div>
}

export default function TableroInicio() {
  const [fase, setFase] = useState<Fase>('quieto')
  const marco = useRef<HTMLDivElement>(null)
  const ampliar = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setFase('vacio')
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setFase('llenando'); obs.disconnect() } }, { threshold: 0.15 })
    obs.observe(marco.current!)
    return () => obs.disconnect()
  }, [])
  return <section id="vista-general" aria-label={t.etiqueta} className="scroll-mt-24 bg-oscuro px-margen pt-14 pb-11 text-blanco">
    <div ref={marco} className="mx-auto max-w-[1280px]"><Pantalla fase={fase} accion={<button type="button" className={boton} onClick={() => ampliar.current?.showModal()}>{t.ampliar}</button>} /></div>
    <p className="mt-14 text-center font-mono text-[13px] tracking-[.1em] text-blanco/60 uppercase"><b className="font-medium text-lima">{t.pie.acento}</b> {t.pie.resto}</p>
    <dialog ref={ampliar} aria-label={t.etiqueta} className="m-auto max-h-dvh w-full max-w-none bg-oscuro p-3 text-blanco backdrop:bg-oscuro/80">
      <Pantalla fase="quieto" accion={<button type="button" className={boton} onClick={() => ampliar.current?.close()}>{t.salir}</button>} />
    </dialog>
  </section>
}
