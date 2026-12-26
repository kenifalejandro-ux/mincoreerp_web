// src/secciones/FormularioContacto.tsx
import type { ReactNode } from 'react'
import type contenido from '../contenido/Contactanos'
import { useEnvioFormulario } from '../hooks/useEnvioFormulario'
import envio from '../contenido/envio'
import Etiqueta from './Etiqueta'
import EstadoFormulario from './EstadoFormulario'

const campo = 'mt-1.5 w-full min-w-0 rounded-[10px] border border-[#c9cec3] bg-blanco px-3.5 py-3 font-sans text-base normal-case tracking-normal text-oscuro'
function EtiquetaCampo({ texto, children }: { texto: string; children: ReactNode }) {
  return <label className="mt-4 block min-w-0 font-mono text-[11px] leading-[1.4] font-medium tracking-[.08em] text-[#54605a] uppercase">{texto}{children}</label>
}
export default function FormularioContacto({ textos: t }: { textos: typeof contenido.formulario }) {
  const { estado, enviar, preparar } = useEnvioFormulario()
  return <div className="rounded-2xl bg-[#e8ebe6] p-[clamp(24px,3vw,40px)]">
    <Etiqueta>{t.etiqueta}</Etiqueta>
    <form onSubmit={enviar} onFocus={preparar}>
      <div className="grid gap-x-3.5 min-[801px]:grid-cols-2">
        <EtiquetaCampo texto={t.nombre}><input required name="nombre" autoComplete="given-name" className={campo} /></EtiquetaCampo>
        <EtiquetaCampo texto={t.apellido}><input name="apellido" autoComplete="family-name" className={campo} /></EtiquetaCampo>
        <EtiquetaCampo texto={t.correo}><input required name="correo" type="email" autoComplete="email" className={campo} /></EtiquetaCampo>
        <EtiquetaCampo texto={t.celular}><input name="celular" type="tel" autoComplete="tel" className={campo} /></EtiquetaCampo>
        <EtiquetaCampo texto={t.empresa}><input name="empresa" autoComplete="organization" className={campo} /></EtiquetaCampo>
        <EtiquetaCampo texto={t.cargo}><input name="cargo" autoComplete="organization-title" className={campo} /></EtiquetaCampo>
      </div>
      <EtiquetaCampo texto={t.operacion}><select name="operacion" className={campo}>{t.operaciones.map(o => <option key={o}>{o}</option>)}</select></EtiquetaCampo>
      <EtiquetaCampo texto={t.motivo}><select name="motivo" className={campo}>{t.motivos.map(o => <option key={o}>{o}</option>)}</select></EtiquetaCampo>
      <EtiquetaCampo texto={t.mensaje}><textarea name="mensaje" className={`${campo} min-h-[110px] resize-y`} /></EtiquetaCampo>
      <button type="submit" disabled={estado === 'enviando'} className="mt-5 inline-flex h-[52px] cursor-pointer disabled:cursor-wait disabled:opacity-60 items-center rounded-full bg-oscuro px-6 font-semibold text-blanco">{estado === 'enviando' ? envio.enviando : t.enviar}</button>
      <EstadoFormulario estado={estado} clase="mt-3.5" />
      <p className="tipo-p-chico mt-3.5 text-[#54605a]">{t.nota}</p>
    </form>
  </div>
}
