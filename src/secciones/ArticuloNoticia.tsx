// src/secciones/ArticuloNoticia.tsx
import { Link } from 'react-router'
import type { Guia } from '../contenido/guias'
import { noticia as t } from '../contenido/Noticias'
import rutas from '../contenido/rutas'
const subtitulo = 'tipo-h2 mt-11'
const cuerpo = 'tipo-p mt-3.5 text-[#3a4441]'
const lista = 'tipo-p mt-3.5 pl-[18px] text-[#54605a]'
export default function ArticuloNoticia({ guia }: { guia: Guia }) {
  return <article className="mx-auto w-[calc(100%-var(--spacing-margen)*2)] max-w-[820px] py-[clamp(56px,6vw,100px)]">
    <div className="mb-7"><span className="rounded-full bg-lima px-2.5 py-1 font-mono text-[11px] font-medium tracking-[.08em] uppercase">{t.etiqueta}</span></div>
    <h2 className={subtitulo}>{t.que}</h2>
    {guia.definicion.map(p => <p className={cuerpo} key={p}>{p}</p>)}
    <h2 className={subtitulo}>{t.antecedentes}</h2>
    <p className={cuerpo}>{guia.antecedente} <span className="rounded bg-[#fff4d6] px-1.5 py-0.5 font-mono text-[11px] font-medium tracking-[.08em] text-[#8a4b00] uppercase">{guia.fuente ?? t.fuente}</span></p>
    <p className={cuerpo}>{guia.contexto}</p>
    <h2 className={subtitulo}>{t.problematica}</h2>
    <ul className={`${lista} list-disc`}>{guia.problematica.map(p => <li key={p}>{p}</li>)}</ul>
    <h2 className={subtitulo}>{t.solucion}</h2>
    {guia.solucion.map(p => <p className={cuerpo} key={p}>{p}</p>)}
    <ol className={`${lista} list-decimal space-y-2`}>{guia.pasos.map(({ titulo, texto }) => <li key={titulo}><strong>{titulo}</strong> {texto}</li>)}</ol>
    <h2 className={subtitulo}>{t.beneficios}</h2>
    {guia.beneficios.map(({ titulo, texto }) => <section key={titulo}><h3 className="tipo-h3 mt-[26px]">{titulo}</h3><p className={cuerpo}>{texto}</p></section>)}
    <h2 className={subtitulo}>{t.practicas}</h2>
    <ul className={`${lista} list-disc`}>{guia.practicas.map(p => <li key={p}>{p}</li>)}</ul>
    <h2 className={subtitulo}>{t.faq}</h2>
    {guia.preguntas.map(({ pregunta, respuesta }) => <details className="border-t border-[#dbdfd5] py-4" key={pregunta}>
      <summary className="cursor-pointer text-[17px] font-semibold">{pregunta}</summary>
      <p className="tipo-p mt-2.5 text-[#3a4441]">{respuesta}</p>
    </details>)}
    <div className="mt-12 rounded-xl bg-fondo-claro p-7"><p className={cuerpo}>{guia.cierre}</p><p><a href={t.urlDemo} className="border-b border-current font-bold">{t.demo}</a></p></div>
    <p className="tipo-p mt-10"><Link to={rutas.Noticias} className="border-b border-current font-bold">{t.volver}</Link></p>
  </article>
}
