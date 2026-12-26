import t from '../contenido/envio'
import type { EstadoEnvio } from '../hooks/useEnvioFormulario'

export default function EstadoFormulario({ estado, clase = '' }: { estado: EstadoEnvio; clase?: string }) {
  const fallo = estado === 'error' || estado === 'limite'
  return <p role="status" className={`tipo-p-chico font-semibold empty:hidden ${clase}`}>
    {estado === 'enviado' && t.enviado}
    {fallo && <>{t[estado]} <a className="underline" href={`mailto:${t.correo}`}>{t.correo}</a> · <a className="underline" href={`tel:+51${t.celular.replace(/ /g, '')}`}>{t.celular}</a></>}
  </p>
}
