// src/secciones/ssoma/Tecnologia.tsx
// «La conectividad puede variar» (tecnología) y los perfiles de acceso.
import { perfiles as p, tecnologia as t } from '../../contenido/SsomaSecciones'
import Etiqueta from '../Etiqueta'
import Lectura from '../ecosistema/Lectura'
import Celular from '../erp/Celular'
import IconoErp, { type TipoIconoErp } from '../erp/IconoErp'
import { CabeceraApp } from '../erp/movil'
import { Estado, Fila, Tarjeta, type Tono } from '../erp/piezas'
import Ventana from '../erp/Ventana'

const mono = 'font-mono'

const v = t.visual

function Registros({ datos: [estado, titulo, filas], tono, icono }: { datos: (string | string[])[]; tono: Tono; icono: TipoIconoErp }) {
  return (
    <>
      <Estado tono={tono}>{estado}</Estado>
      <strong className="mt-2 mb-1.5 block text-xs leading-snug">{titulo}</strong>
      <Tarjeta clase="px-2">{(filas as string[]).map((f) => <Fila key={f} icono={icono} tono={tono} titulo={f} clase="py-1.5" />)}</Tarjeta>
    </>
  )
}

export function Tecnologia() {
  return (
    <section id="tecnologia" aria-labelledby="tecnologia-titulo" className="scroll-mt-24 bg-[#fafaf6] px-margen py-[clamp(64px,7vw,108px)]">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-[clamp(36px,4.25vw,62px)] grid items-start gap-6 min-[900px]:grid-cols-2 min-[900px]:gap-[clamp(50px,6.5vw,100px)]">
          <div><Etiqueta>{t.etiqueta}</Etiqueta><h2 id="tecnologia-titulo" className="tipo-h2 mt-3.5 max-w-[825px] text-balance">{t.titulo} <em className="text-[#535f17] not-italic">{t.acento}</em></h2></div>
          <p className="tipo-p-chico max-w-[575px] text-[#4d5c55] min-[900px]:pt-[22px]">{t.entrada}</p>
        </div>
        <div className="grid items-start gap-6 min-[1101px]:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] min-[1101px]:gap-[clamp(24px,4vw,62px)]">
          <figure className="m-0 max-w-[620px] rounded-2xl bg-[#142021] bg-[radial-gradient(circle,#334155_1px,transparent_1px)] bg-size-[16px_16px] p-5 text-white min-[1101px]:max-w-none">
            <small className={`${mono} text-[10px] leading-normal tracking-[.06em] text-[#94a3b8]`}>{v.etiqueta}</small>
            <h3 className="tipo-h3 mt-[9px]">{v.titulo[0]}<br />{v.titulo[1]}</h3>
            <div className="mt-6 grid items-center gap-3 min-[480px]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
              <Celular sinSenal clase="max-w-[210px]"><CabeceraApp /><div className="p-2.5"><Registros datos={v.celular} tono="alerta" icono="sinSenal" /></div></Celular>
              <IconoErp tipo="flecha" clase="mx-auto size-6 text-erp max-[479px]:rotate-90" />
              <Ventana cuerpo="p-2.5"><Registros datos={v.oficina} tono="ok" icono="check" /></Ventana>
            </div>
            <div className="mt-5 grid gap-3 min-[480px]:grid-cols-2">{v.nodos.map(([a, b]) => <div key={a}><strong className="block text-[13px]">{a}</strong><span className="mt-1 block text-xs leading-normal text-[#cbd5e1]">{b}</span></div>)}</div>
            <figcaption className="mt-4 border-t border-[#334155] pt-2.5 text-[11px] text-[#94a3b8]">{v.pie}</figcaption>
          </figure>
          <div className="border-t border-oscuro">
            {t.filas.map(([a, s, x], i) => (
              <article key={a} className="grid grid-cols-[27px_minmax(0,1fr)_auto] items-start gap-x-3.5 gap-y-2.5 border-b border-[#d6dad2] py-[15px]">
                <span className={`${mono} text-[10px] text-[#535f17]`}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className="tipo-h3">{a}</h3><small className={`${mono} text-right text-[9px] leading-[1.4] text-[#5d6a5f] uppercase`}>{s}</small>
                <p className="tipo-p-chico col-span-full col-start-2 text-[#4d5c55]">{x}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Perfiles() {
  return (
    <Lectura id="perfiles" etiqueta={p.etiqueta} titulo={p.titulo} acento={p.acento} entrada={p.entrada}>
      <div className="border-t-2 border-oscuro">
        <p className={`pt-3 pb-1 ${mono} text-[11px] leading-normal tracking-[.08em] text-[#4d5c55] uppercase`}>{p.grupo}</p>
        {p.filas.map(([n, s, x], i) => (
          <article key={n} className="grid grid-cols-[23px_minmax(0,1fr)] items-start gap-x-[9px] gap-y-1 border-b border-[#d6dad2] py-3 min-[621px]:grid-cols-[20px_minmax(0,.72fr)_minmax(0,1.28fr)] min-[621px]:gap-[13px]">
            <span className={`${mono} pt-0.5 text-[11px] leading-normal text-[#535f17] max-[620px]:row-span-2`}>{String(i + 1).padStart(2, '0')}</span>
            <h3 className="tipo-h3">{n}{s && <small className={`ml-2 inline-block rounded-[3px] bg-[#f7f2e7] px-1.5 py-0.5 ${mono} text-[9px] font-normal text-[#85642b]`}>{s}</small>}</h3>
            <p className="tipo-p-chico text-[#4d5c55] max-[620px]:col-start-2">{x}</p>
          </article>
        ))}
        <p className="tipo-p-chico mt-[18px] text-[#4d5c55]">{p.nota}</p>
      </div>
    </Lectura>
  )
}
