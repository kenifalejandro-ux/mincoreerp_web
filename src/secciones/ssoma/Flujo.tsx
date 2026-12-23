// src/secciones/ssoma/Flujo.tsx
// «Cómo funciona un día»: cinco pasos, cada uno con su pantalla ilustrativa.
import { flujo as f, type PasoFlujo } from '../../contenido/SsomaSecciones'
import Lectura from '../ecosistema/Lectura'

const mono = 'font-mono'

function Linea({ t, s, p, aviso }: { t: string; s: string; p: string; aviso: boolean }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2.5 border-b border-[#edf0eb] py-2.5 last:border-b-0">
      <div><strong className="text-[11px]">{t}</strong><small className="mt-[3px] block text-[10px] text-[#5d6a5f]">{s}</small></div>
      <span className={`inline-flex rounded-[3px] px-[7px] py-1 ${mono} text-[9px] leading-[1.3] ${aviso ? 'bg-[#f5f0e6] text-[#85642b]' : 'bg-[#eef2e9] text-[#64725c]'}`}>{p}</span>
    </div>
  )
}

function Pantalla({ p }: { p: PasoFlujo['pantalla'] }) {
  return (
    <div role="group" aria-label={p.aria} className="min-w-0 overflow-hidden rounded-[7px] border border-[#d4dbd1] bg-white shadow-[0_7px_22px_#0d17190d]">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-[7px] border-b border-[#e3e8e0] bg-[#f7f8f4] px-[13px] py-[11px]"><strong className="text-[11px]">{p.titulo}</strong><span className={`${mono} text-[9px] leading-[1.4] text-[#5d6a5f]`}>{p.marca}</span></div>
      <div className="p-3.5">
        {p.lineas?.slice(0, 1).map(([t, s, x, a]) => <Linea key={t} t={t} s={s} p={x} aviso={a} />)}
        {p.riesgo && <div className="grid grid-cols-[7px_minmax(0,1fr)_auto] items-center gap-2 border-b border-[#edf0eb] py-[9px] text-[11px]"><i className="size-1.5 rounded-full bg-[#bf795b]" /><span>{p.riesgo[0]}</span><small className={`${mono} text-[9px] text-[#5d6a5f]`}>{p.riesgo[1]}</small></div>}
        {p.lineas?.slice(1).map(([t, s, x, a]) => <Linea key={t} t={t} s={s} p={x} aviso={a} />)}
        {p.aprobacion && <div className="mt-[11px] grid gap-2 min-[621px]:grid-cols-2">{p.aprobacion.map(([k, v]) => <div key={k} className="min-w-0 border border-[#e0e6dc] bg-[#fafbf8] p-[9px]"><small className={`block ${mono} text-[9px] leading-[1.4] text-[#5d6a5f]`}>{k}</small><strong className="mt-[5px] block text-[11px]">{v}</strong></div>)}</div>}
        {!p.lineas && (
          <div className="grid items-center gap-2 max-[620px]:justify-items-stretch min-[621px]:grid-cols-[1fr_auto_1fr]">
            {f.dispositivos.flatMap(([t, s], i) => [
              ...(i ? [<div key="f" className="text-[19px] text-[#83927d] max-[620px]:rotate-90 max-[620px]:text-center">→</div>] : []),
              <div key={t} className="min-w-0 rounded-[5px] border border-[#dfe5dc] bg-[#fafbf8] px-[9px] py-3.5 text-center">
                <div className="mx-auto mb-[9px] grid h-[45px] w-[34px] place-items-center rounded-md border-2 border-[#71836c] text-[#71836c]"><svg viewBox="0 0 24 24" className="size-[15px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">{i ? <path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19h.01" /> : <path d="M6 3h12v18H6zM10 18h4" />}</svg></div>
                <strong className="block text-[10px]">{t}</strong><small className="mt-[5px] block text-[9px] leading-[1.4] text-[#5d6a5f]">{s}</small>
              </div>,
            ])}
          </div>
        )}
      </div>
      <div className={`flex flex-wrap justify-between gap-x-3 gap-y-[7px] border-t border-[#e4e8e1] bg-[#f7f8f4] px-[13px] py-[9px] ${mono} text-[9px] leading-normal text-[#5d6a5f]`}><span>{p.pie[0]}</span><span>{p.pie[1]}</span></div>
    </div>
  )
}

export default function Flujo() {
  return (
    <Lectura id="flujo" tono="crema" etiqueta={f.etiqueta} titulo={f.titulo} acento={f.acento} entrada={f.entrada}>
      {f.pasos.map((p) => (
        <article key={p.etiqueta} className="grid items-center gap-[clamp(16px,2.4vw,32px)] border-t border-[#d6dad2] py-[30px] last:border-b min-[1101px]:grid-cols-[minmax(0,.92fr)_minmax(0,1.08fr)] max-[620px]:py-6">
          <div className="min-w-0">
            <div className={`flex flex-wrap items-center gap-x-3 gap-y-2 ${mono} text-[10px] leading-normal tracking-[.06em] text-[#535f17] uppercase`}>{p.etiqueta}
              <span className={`inline-flex w-fit max-w-full rounded-[3px] border px-[7px] py-[3px] text-[9px] leading-[1.4] tracking-[.02em] normal-case ${p.pendiente ? 'border-[#d9c7a1] bg-[#f7f2e7] text-[#85642b]' : 'border-[#cbd4c6] text-[#596a57]'}`}>{p.estado}</span>
            </div>
            <h3 className="mt-2.5 text-[clamp(21px,2vw,28px)] leading-[1.12] font-bold tracking-[-.045em]">{p.titulo}</h3>
            <p className="mt-[11px] text-[13px] leading-[1.65] text-[#4d5c55]">{p.texto}</p>
            <ul className="mt-3 grid gap-[7px]">{p.puntos.map((x) => <li key={x} className="relative pl-3.5 text-xs leading-[1.55] text-[#4d5c55] before:absolute before:top-[.63em] before:left-0 before:size-[5px] before:rotate-45 before:bg-[#9daa57] before:content-['']">{x}</li>)}</ul>
          </div>
          <Pantalla p={p.pantalla} />
        </article>
      ))}
    </Lectura>
  )
}
