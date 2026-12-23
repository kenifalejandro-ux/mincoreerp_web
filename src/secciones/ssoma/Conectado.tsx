// src/secciones/ssoma/Conectado.tsx
// «El trabajo ocurre en campo. La gestión continúa en la empresa»: tres puntos y escena conceptual celular + oficina.
import { conectado as c } from '../../contenido/SsomaSecciones'
import Etiqueta from '../Etiqueta'

const mono = 'font-mono'
const e = c.escena

function Oficina() {
  const o = e.oficina
  return (
    <div className="absolute top-[70px] right-[25px] w-[min(78%,510px)] overflow-hidden rounded-[7px] border border-[#cbd4ca] bg-white shadow-[0_19px_45px_#17271c1c] max-[620px]:top-[62px] max-[620px]:right-3 max-[620px]:w-[calc(100%-24px)]">
      <div className="flex items-center justify-between border-b border-[#e3e8e1] bg-[#f9faf7] px-3.5 py-3"><span className={`${mono} text-[9px] tracking-[.04em] text-[#24342c]`}>{o.marca[0]} <i className="text-[#91a073] not-italic">/</i> {o.marca[1]}</span><span className="flex gap-1">{[0, 1, 2].map((n) => <i key={n} className="size-1.5 rounded-full bg-[#c6cfc2]" />)}</span></div>
      <div className="px-[18px] pt-[17px] pb-3 max-[620px]:px-3 max-[620px]:pt-3 max-[620px]:pb-2.5">
        <small className={`${mono} text-[9px] tracking-[.07em] text-[#7b8979]`}>{o.pequeno}</small>
        <h3 className="mt-1.5 text-[19px] tracking-[-.04em] text-[#1d2c25] max-[620px]:text-base">{o.titulo}</h3><p className="mt-1 text-[10px] text-[#748076]">{o.texto}</p>
        {o.filas.map(([i, t, s, n], k) => (
          <div key={t} className={`grid grid-cols-[32px_minmax(0,1fr)_auto] items-center gap-2.5 border-t border-[#edf0eb] py-3 max-[620px]:grid-cols-[27px_minmax(0,1fr)_auto] max-[620px]:gap-[7px] ${k ? '' : 'mt-3.5'}`}>
            <span className={`grid h-8 w-7 place-items-center rounded-[3px] border border-[#d6ded2] ${mono} text-[8px] text-[#6c8067]`}>{i}</span>
            <div><strong className="block text-[10px] text-[#2b3a30]">{t}</strong><small className="mt-[3px] block text-[9px] text-[#788479]">{s}</small></div><b className={`${mono} text-[9px] font-normal text-[#96a18e]`}>{n}</b>
          </div>
        ))}
        <div className={`mt-1 flex justify-between gap-2.5 border-t border-[#e8ede6] pt-2.5 ${mono} text-[8px] text-[#879286]`}><span>{o.pie[0]}</span><span>{o.pie[1]}</span></div>
      </div>
    </div>
  )
}

function Celular() {
  const p = e.celular
  return (
    <div className="absolute bottom-[18px] left-[15px] z-3 w-[164px] rounded-[22px] border border-[#89998b] bg-[#142426] p-2 shadow-[0_18px_38px_#17271c40] min-[621px]:bottom-[25px] min-[621px]:left-[25px] min-[621px]:w-[196px]">
      <div className="mx-auto mb-[7px] h-1 w-[42px] rounded-full bg-[#50605a]" />
      <div className="min-h-[265px] rounded-[14px] bg-[#fbfcf9] px-[9px] py-[11px] min-[621px]:min-h-[286px] min-[621px]:px-[11px] min-[621px]:py-[13px]">
        <div className="flex items-center justify-between gap-1.5 border-b border-[#e4e9e1] pb-[9px]"><strong className="text-[11px] text-[#27392c]">{p.titulo}</strong><span className={`${mono} text-[7px] text-[#7b887d]`}>{p.marca}</span></div>
        <div className="pt-[13px] pb-[11px]"><small className={`${mono} text-[7px] text-[#889381]`}>{p.tarea[0]}</small><strong className="mt-[5px] block text-[13px] text-[#213129]">{p.tarea[1]}</strong><p className="mt-[3px] text-[8px] text-[#829083]">{p.tarea[2]}</p></div>
        {p.filas.map(([i, t, s]) => (
          <div key={t} className="grid grid-cols-[23px_minmax(0,1fr)] items-center gap-2 border-t border-[#e9eee7] py-2.5">
            <span className="grid size-[21px] place-items-center rounded-[5px] bg-[#e9efe2] text-[11px] text-[#71845d]">{i}</span><div><strong className="block text-[8px] text-[#2e3c32]">{t}</strong><small className="mt-[3px] block text-[7px] text-[#879186]">{s}</small></div>
          </div>
        ))}
        <div className="mt-2.5 flex items-center gap-[7px] rounded-[4px] bg-[#edf2e8] px-[7px] py-[9px]"><span className="size-1.5 flex-none rounded-full bg-[#78946b]" /><div><strong className="block text-[8px] text-[#4f654a]">{p.sinConexion[0]}</strong><small className="mt-0.5 block text-[7px] leading-[1.35] text-[#778475]">{p.sinConexion[1]}</small></div></div>
      </div>
    </div>
  )
}

export default function Conectado() {
  return (
    <section id="campo-oficina" aria-labelledby="conectado-titulo" className="scroll-mt-24 overflow-hidden bg-[#e9ede5] px-margen py-[clamp(76px,8vw,118px)]">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-[clamp(36px,4.6vw,64px)] grid items-end gap-4 min-[901px]:grid-cols-[minmax(0,1fr)_minmax(280px,.8fr)] min-[901px]:gap-[clamp(34px,6vw,92px)]">
          <div><Etiqueta>{c.etiqueta}</Etiqueta><h2 id="conectado-titulo" className="mt-3.5 max-w-[720px] text-[clamp(36px,4.2vw,62px)] leading-[1.02] font-bold tracking-[-.064em] text-balance">{c.titulo} <em className="text-[#535f17] not-italic">{c.acento}</em></h2></div>
          <p className="max-w-[490px] pb-1 text-[15px] leading-[1.75] text-[#546158]">{c.entrada}</p>
        </div>
        <div className="grid items-center gap-8 min-[1101px]:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] min-[1101px]:gap-[clamp(36px,6vw,86px)]">
          <div className="grid min-w-0 min-[901px]:grid-cols-3 min-[901px]:gap-[18px] min-[1101px]:block">
            {c.puntos.map(([t, h, p], i) => (
              <article key={t} className={`grid grid-cols-[78px_minmax(0,1fr)] gap-x-2.5 gap-y-1.5 border-t border-[#cbd4c9] py-[17px] min-[621px]:grid-cols-[98px_minmax(0,1fr)] min-[621px]:gap-x-4 min-[901px]:block min-[1101px]:grid min-[1101px]:grid-cols-[98px_minmax(0,1fr)] min-[1101px]:gap-y-[7px] ${i === 2 ? 'min-[1101px]:border-b' : ''}`}>
                <span className={`${mono} text-[9px] leading-normal tracking-[.06em] text-[#68786a]`}>{t}</span>
                <h3 className="text-lg leading-tight tracking-[-.035em] text-[#172522] min-[901px]:mt-2 min-[1101px]:col-start-2 min-[1101px]:mt-0">{h}</h3>
                <p className="col-start-2 text-[13px] leading-[1.65] text-[#5d6a62] min-[901px]:mt-[7px] min-[1101px]:mt-0">{p}</p>
              </article>
            ))}
            <div className="mt-5 border-l-2 border-[#aab88f] pl-3.5 text-[11px] leading-[1.6] text-[#647067] min-[901px]:col-span-full"><strong className="text-[#27382e]">{c.nota[0]}</strong> {c.nota[1]}</div>
          </div>
          <div aria-label={e.aria} className="relative isolate min-h-[410px] min-w-0 overflow-hidden rounded-lg border border-[#cbd4c9] bg-[radial-gradient(ellipse_at_48%_48%,#dce5d9_0,transparent_64%),linear-gradient(135deg,#f8faf6,#e4eae2)] before:absolute before:top-5 before:-right-[100px] before:-z-1 before:size-[440px] before:rounded-full before:border before:border-[#bdcbbd] before:opacity-65 before:content-[''] after:absolute after:top-[75px] after:-right-[45px] after:-z-1 after:size-[330px] after:rounded-full after:border after:border-[#bdcbbd] after:opacity-65 after:content-[''] min-[621px]:min-h-[475px]">
            <div className={`absolute inset-x-5 top-[18px] flex justify-between gap-3.5 ${mono} text-[9px] leading-normal tracking-[.08em] text-[#5f705f]`}><span>{e.etiqueta[0]}</span><span className="text-[#8b9689]">{e.etiqueta[1]}</span></div>
            <Oficina />
            <Celular />
            <div className="absolute bottom-[125px] left-[158px] z-4 grid grid-cols-[auto_20px] items-center gap-x-[7px] gap-y-0.5 rounded-[5px] border border-[#c7d2c2] bg-[#fbfcf7ed] p-2 shadow-[0_5px_18px_#17271c12] min-[621px]:bottom-[150px] min-[621px]:left-[190px] min-[621px]:px-3 min-[621px]:py-2.5">
              <span className={`col-span-full ${mono} text-[7px] text-[#7a8978]`}>{e.puente[0]}</span><b className="text-base text-[#708a62]">↗</b><strong className="text-[9px] text-[#354438]">{e.puente[1]}</strong>
            </div>
            <div className={`absolute right-2.5 bottom-[9px] max-w-[calc(100%-205px)] text-right ${mono} text-[6.5px] leading-normal text-[#718073] min-[621px]:right-[18px] min-[621px]:bottom-4 min-[621px]:max-w-[calc(100%-245px)] min-[621px]:text-[8px]`}>{e.pie}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
