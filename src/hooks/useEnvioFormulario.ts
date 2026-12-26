import { useState, type FormEvent } from 'react'

// Clave de sitio de reCAPTCHA v3: es pública. La secreta vive solo en api/config.php del servidor.
const CLAVE_SITIO = '6LeC01EuAAAAAJNs6QYLYYBQM0E3zS_-V4am9lJS'

export type EstadoEnvio = 'inicial' | 'enviando' | 'enviado' | 'error' | 'limite'

type Recaptcha = {
  ready: (listo: () => void) => void
  execute: (clave: string, opciones: { action: string }) => Promise<string>
}
declare global {
  interface Window { grecaptcha?: Recaptcha }
}

let carga: Promise<Recaptcha> | null = null
// El script de Google se pide recién cuando alguien usa un formulario.
function cargarRecaptcha() {
  carga ??= new Promise<Recaptcha>((resolver, rechazar) => {
    const script = document.createElement('script')
    script.src = `https://www.google.com/recaptcha/api.js?render=${CLAVE_SITIO}`
    script.async = true
    script.onload = () => window.grecaptcha!.ready(() => resolver(window.grecaptcha!))
    script.onerror = () => {
      carga = null
      script.remove()
      rechazar(new Error('recaptcha'))
    }
    document.head.appendChild(script)
  })
  return carga
}

export function useEnvioFormulario() {
  const [estado, setEstado] = useState<EstadoEnvio>('inicial')

  const preparar = () => { cargarRecaptcha().catch(() => {}) }

  const enviar = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    if (estado === 'enviando') return
    const formulario = evento.currentTarget
    const datos = Object.fromEntries(new FormData(formulario))
    setEstado('enviando')
    try {
      const recaptcha = await cargarRecaptcha()
      const token = await recaptcha.execute(CLAVE_SITIO, { action: 'contacto' })
      const respuesta = await fetch('/api/send-contacto.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...datos, pagina: window.location.pathname, recaptcha_token: token }),
      })
      if (respuesta.status === 429) return setEstado('limite')
      const resultado = await respuesta.json()
      if (!respuesta.ok || !resultado.ok) return setEstado('error')
      formulario.reset()
      setEstado('enviado')
    } catch {
      setEstado('error')
    }
  }

  return { estado, enviar, preparar }
}
