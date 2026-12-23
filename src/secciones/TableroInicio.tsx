// src/secciones/TableroInicio.tsx
import { useRef, useState } from 'react'
import type contenido from '../contenido/Inicio'

export default function TableroInicio({ textos: t }: { textos: typeof contenido.tablero }) {
  const [vista, setVista] = useState(0)
  const [periodo, setPeriodo] = useState(0)
  const ampliar = useRef<HTMLDialogElement>(null)
  const panel = () => <div className="rounded-xl border border-blanco/12 bg-[#101e21] p-4 md:p-6">
    <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-blanco/15 pb-4"><div className="text-sm"><span className="text-blanco/60">{t.empresa}</span><h3 className="mt-1 font-bold">{t.principal}</h3></div>
      <div className="flex flex-wrap gap-1">{t.vistas.map((opcion, i) => <button key={opcion} type="button" aria-pressed={vista === i} onClick={() => setVista(i)} className="cursor-pointer rounded-full px-3 py-1.5 text-xs aria-pressed:bg-lima aria-pressed:text-oscuro">{opcion}</button>)}</div></div>
    <div className="mb-3 flex gap-1">{t.periodos.map((opcion, i) => <button key={opcion} type="button" aria-pressed={periodo === i} onClick={() => setPeriodo(i)} className="cursor-pointer rounded-full border border-blanco/15 px-3 py-1 text-xs aria-pressed:bg-lima aria-pressed:text-oscuro">{opcion}</button>)}</div>
    <dl className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">{t.cifras.map(c => <div key={c.titulo} className="rounded-lg border border-blanco/12 bg-oscuro p-3"><dt className="text-xs text-blanco/70">{c.titulo}</dt><dd className="mt-1 font-mono text-2xl text-lima">{c.valor}</dd></div>)}</dl>
    <div className="mt-4 grid gap-3 md:grid-cols-[3fr_2fr]">
      <div className="rounded-lg border border-blanco/12 bg-oscuro p-3"><span className="font-mono text-xs uppercase">{vista ? t.detalle : t.panel}</span><img src="/maqueta/298839d08b-mapa-mincore.webp" alt="" className="mt-3 aspect-video w-full rounded object-cover" /></div>
      <div className="rounded-lg border border-blanco/12 bg-oscuro p-3"><span className="font-mono text-xs uppercase">{t.flota}</span><div className="mx-auto mt-8 grid size-28 place-items-center rounded-full border-[12px] border-lima font-mono">100%</div><p className="mt-4 text-center text-xs">{t.activo}</p></div>
    </div>
  </div>
  return <section id="vista-general" className="scroll-mt-24 bg-oscuro px-margen pt-14 pb-11 text-blanco"><div className="mx-auto max-w-[1280px]">
    <button className="mb-2 cursor-pointer text-xs underline underline-offset-4" type="button" onClick={() => ampliar.current?.showModal()}>{t.ampliar}</button>{panel()}
    <dialog className="m-auto max-h-dvh w-full max-w-[1320px] bg-oscuro p-5 text-blanco backdrop:bg-oscuro/80" ref={ampliar}><button className="mb-2 cursor-pointer text-xs underline" type="button" onClick={() => ampliar.current?.close()}>{t.salir}</button>{panel()}</dialog>
  </div></section>
}
