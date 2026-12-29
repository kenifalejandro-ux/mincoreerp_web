// src/secciones/ssoma/PantallasDia.tsx
// Las cinco pantallas de «Cómo funciona un día»: fatiga, checklist, IPERC, resumen por perfil y trabajo sin señal.
import { pantallasDia as d } from '../../contenido/SsomaSecciones'
import Celular from '../erp/Celular'
import IconoErp, { type TipoIconoErp } from '../erp/IconoErp'
import MatrizRiesgo from '../erp/MatrizRiesgo'
import { CabeceraApp, CabeceraPasos, PieMovil, Pregunta } from '../erp/movil'
import { Aviso, Boton, Estado, Fila, Rotulo, Tabla, Tarjeta, type Tono } from '../erp/piezas'
import Ventana from '../erp/Ventana'

function Firma({ datos: [titulo, nota, estado] }: { datos: string[] }) {
  return <Tarjeta clase="px-2.5"><Fila icono="huella" titulo={titulo} nota={nota} derecha={<Estado>{estado}</Estado>} clase="py-2" /></Tarjeta>
}

function Fatiga() {
  const t = d.fatiga
  return (
    <Celular hora="06:30">
      <CabeceraPasos titulo={t.titulo} nota={t.nota} paso={1} total={8} />
      <div className="grid gap-2.5 p-3">
        <Rotulo>{t.avance}</Rotulo>
        <strong className="text-[15px] leading-snug">{t.pregunta}</strong>
        {t.opciones.map((o, i) => <span key={o} className={`rounded-2xl border-2 bg-e-papel py-3.5 text-center text-base font-bold ${i ? 'border-e-linea' : 'border-erp bg-erp/15'}`}>{o}</span>)}
        <Firma datos={t.firma} />
      </div>
      <PieMovil>{t.boton}</PieMovil>
    </Celular>
  )
}

function Checklist() {
  const t = d.checklist
  return (
    <Celular>
      <CabeceraPasos titulo={t.titulo} nota={t.nota} paso={2} total={4} />
      <div className="grid gap-2 p-3">
        <Pregunta texto={t.preguntas[0]} />
        <Pregunta texto={t.preguntas[1]} critica={t.critica} malo foto={t.foto} />
        <Aviso tono="mal">{t.aviso}</Aviso>
        <Firma datos={t.firma} />
      </div>
      <PieMovil>{t.boton}</PieMovil>
    </Celular>
  )
}

function Iperc() {
  const t = d.iperc
  return (
    <Celular hora="06:50">
      <CabeceraPasos titulo={t.titulo} nota={t.nota} paso={3} total={4} />
      <div className="grid gap-2 p-3">
        <Tarjeta><p className="mb-2 text-xs font-bold">{t.matriz}</p><MatrizRiesgo elegida={8} /></Tarjeta>
        <Tarjeta clase="px-2.5">{t.peligros.map(([n, texto, banda, tono]) => <Fila key={n} marca={n} tono={tono as Tono} titulo={texto} derecha={<Estado tono={tono as Tono}>{banda}</Estado>} clase="py-2" />)}</Tarjeta>
        <div className="grid grid-cols-2 gap-2">{t.firmas.map(([k, v]) => <Tarjeta key={k} clase="p-2"><span className="block text-[10px] leading-tight text-e-tenue">{k}</span><strong className="block text-[11px] leading-snug">{v}</strong></Tarjeta>)}</div>
      </div>
      <PieMovil>{t.boton}</PieMovil>
    </Celular>
  )
}

function Resumen() {
  const t = d.resumen
  return (
    <Ventana aviso={t.aviso}>
      <strong className="mb-3 block text-[17px] leading-tight">{t.titulo}</strong>
      <Tabla etiqueta={t.titulo} columnas={t.columnas} filas={t.filas.map(([a, b, c]) => [<b key="a">{a}</b>, b, <Estado key="c">{c}</Estado>])} />
      <div className="mt-3 text-right"><Boton tipo="borde" icono="documento">{t.boton}</Boton></div>
    </Ventana>
  )
}

function SinSenal() {
  const t = d.sinSenal
  return (
    <Celular hora="06:52" sinSenal>
      <CabeceraApp />
      <div className="grid gap-2.5 p-3">
        <Aviso icono="sinSenal">{t.aviso}</Aviso>
        <Rotulo>{t.rotulo}</Rotulo>
        <Tarjeta clase="px-2.5">{t.filas.map(([icono, titulo, nota]) => <Fila key={titulo} icono={icono as TipoIconoErp} titulo={titulo} nota={nota} derecha={<Estado tono="alerta">{t.estado}</Estado>} />)}</Tarjeta>
        <IconoErp tipo="flecha" clase="mx-auto size-4 rotate-90 text-e-tenue" />
        <Tarjeta clase="mb-1 px-2.5"><Fila icono="nube" tono="ok" titulo={t.vuelta[0]} nota={t.vuelta[1]} /></Tarjeta>
      </div>
    </Celular>
  )
}

const pantallas = [Fatiga, Checklist, Iperc, Resumen, SinSenal]

export default function PantallaDia({ paso, aria, marca }: { paso: number; aria: string; marca: string }) {
  const Pantalla = pantallas[paso]
  return (
    <figure aria-label={aria} className="m-0 min-w-0 rounded-2xl bg-[#142021] bg-[radial-gradient(circle,#334155_1px,transparent_1px)] bg-size-[16px_16px] px-4 pt-7 pb-4">
      <Pantalla />
      <figcaption className="mt-4 text-center text-[11px] text-[#94a3b8]">{marca}</figcaption>
    </figure>
  )
}
