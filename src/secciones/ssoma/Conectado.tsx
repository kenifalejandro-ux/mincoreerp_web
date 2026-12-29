// src/secciones/ssoma/Conectado.tsx
// «El trabajo ocurre en campo. La gestión continúa en la empresa»: tres puntos y escena conceptual celular + oficina.
import { conectado as c } from '../../contenido/SsomaSecciones'
import Etiqueta from '../Etiqueta'
import Celular from '../erp/Celular'
import IconoErp, { type TipoIconoErp } from '../erp/IconoErp'
import { CabeceraApp, PasoJornada, PieMovil } from '../erp/movil'
import { Aviso, Estado, Fila, Rotulo, Tarjeta, Titulo, type Tono } from '../erp/piezas'
import Ventana from '../erp/Ventana'

const mono = 'font-mono'
const e = c.escena

function Oficina() {
  const o = e.oficina
  return (
    <Ventana aviso={o.aviso}>
      <Titulo nota={o.texto}>{o.titulo}</Titulo>
      <Tarjeta clase="px-3">{o.filas.map(([icono, t, s, estado, tono]) => <Fila key={t} icono={icono as TipoIconoErp} titulo={t} nota={s} derecha={<Estado tono={tono as Tono}>{estado}</Estado>} />)}</Tarjeta>
      <p className="mt-2.5 text-[10px] text-e-tenue">{o.pie}</p>
    </Ventana>
  )
}

function EnCampo() {
  const p = e.celular
  return (
    <Celular sinSenal clase="max-w-[250px]">
      <CabeceraApp />
      <div className="grid gap-2 p-2.5">
        <Rotulo>{p.rotulo}</Rotulo>
        <Tarjeta clase="p-0">{p.pasos.map(([t, s, estado], i) => <PasoJornada key={t} numero={i + 1} titulo={t} nota={s} estado={estado} tono={i ? 'info' : 'ok'} hecho={!i} actual={!!i} />)}</Tarjeta>
        <Aviso icono="sinSenal">{p.sinConexion}</Aviso>
      </div>
      <PieMovil>{p.boton}</PieMovil>
    </Celular>
  )
}

export default function Conectado() {
  return (
    <section id="campo-oficina" aria-labelledby="conectado-titulo" className="scroll-mt-24 overflow-hidden bg-[#e9ede5] px-margen py-[clamp(76px,8vw,118px)]">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-[clamp(36px,4.6vw,64px)] grid items-end gap-4 min-[901px]:grid-cols-[minmax(0,1fr)_minmax(280px,.8fr)] min-[901px]:gap-[clamp(34px,6vw,92px)]">
          <div><Etiqueta>{c.etiqueta}</Etiqueta><h2 id="conectado-titulo" className="tipo-h2 mt-3.5 max-w-[720px] text-balance">{c.titulo} <em className="text-[#535f17] not-italic">{c.acento}</em></h2></div>
          <p className="tipo-p max-w-[490px] pb-1 text-[#546158]">{c.entrada}</p>
        </div>
        <div className="grid items-center gap-8 min-[1101px]:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] min-[1101px]:gap-[clamp(36px,6vw,86px)]">
          <div className="grid min-w-0 min-[901px]:grid-cols-3 min-[901px]:gap-[18px] min-[1101px]:block">
            {c.puntos.map(([t, h, p], i) => (
              <article key={t} className={`grid grid-cols-[78px_minmax(0,1fr)] gap-x-2.5 gap-y-1.5 border-t border-[#cbd4c9] py-[17px] min-[621px]:grid-cols-[98px_minmax(0,1fr)] min-[621px]:gap-x-4 min-[901px]:block min-[1101px]:grid min-[1101px]:grid-cols-[98px_minmax(0,1fr)] min-[1101px]:gap-y-[7px] ${i === 2 ? 'min-[1101px]:border-b' : ''}`}>
                <span className={`${mono} text-[9px] leading-normal tracking-[.06em] text-[#68786a]`}>{t}</span>
                <h3 className="tipo-h3 text-[#172522] min-[901px]:mt-2 min-[1101px]:col-start-2 min-[1101px]:mt-0">{h}</h3>
                <p className="tipo-p-chico col-start-2 text-[#5d6a62] min-[901px]:mt-[7px] min-[1101px]:mt-0">{p}</p>
              </article>
            ))}
            <div className="mt-5 border-l-2 border-[#aab88f] pl-3.5 text-[11px] leading-[1.6] text-[#647067] min-[901px]:col-span-full"><strong className="text-[#27382e]">{c.nota[0]}</strong> {c.nota[1]}</div>
          </div>
          <figure aria-label={e.aria} className="m-0 min-w-0 rounded-2xl bg-[#142021] bg-[radial-gradient(circle,#334155_1px,transparent_1px)] bg-size-[16px_16px] p-4 min-[621px]:p-6">
            <div className={`mb-5 flex flex-wrap justify-between gap-x-3.5 gap-y-1 ${mono} text-[10px] tracking-[.08em] text-[#94a3b8]`}><span>{e.etiqueta[0]}</span><span>{e.etiqueta[1]}</span></div>
            <div className="grid items-center gap-5 min-[621px]:grid-cols-[minmax(0,.72fr)_minmax(0,1fr)]">
              <EnCampo />
              <div className="grid min-w-0 gap-4 max-[620px]:contents">
                <div className="flex items-center gap-3 rounded-xl border border-erp/35 bg-oscuro px-3.5 py-3 text-white">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-erp text-erp-tinta"><IconoErp tipo="nube" clase="size-5" /></span>
                  <div className="min-w-0"><span className="block text-[11px] text-[#94a3b8]">{e.puente[0]}</span><strong className="block text-[13px] leading-snug">{e.puente[1]}</strong></div>
                </div>
                <Oficina />
              </div>
            </div>
            <figcaption className="mt-5 text-[11px] leading-snug text-[#94a3b8]">{e.pie}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
