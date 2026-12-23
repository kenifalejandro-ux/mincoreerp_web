// src/secciones/operaciones/dibujos.tsx
// Íconos y esquemas SVG de la página Operaciones (ruta de la consola, diagrama de flujo,
// gráfico de lecturas y mapa de Perú).
import type { SVGProps } from 'react'

const lima = '#ddf500'

export type TipoIconoOps = 'unidad' | 'ruta' | 'combustible' | 'tv' | 'rejilla' | 'cola'

export function IconoOps({ tipo, ...props }: { tipo: TipoIconoOps } & SVGProps<SVGSVGElement>) {
  const trazo = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...trazo} {...props}>
      {tipo === 'unidad' && <path d="M3 17h18l-2-7H5l-2 7Zm2-7 2-4h10l2 4M6 17v2m12-2v2M7 13h.01M17 13h.01" />}
      {tipo === 'ruta' && (<><path d="M6 17h3l3-6 3 3 4-6M15 6h5v5" /><circle cx="5" cy="17" r="2" /></>)}
      {tipo === 'combustible' && <path d="M5 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M3 21h16M8 7h6v5H8zM17 8h2l2 3v7a2 2 0 0 1-4 0v-5" />}
      {tipo === 'tv' && (<><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8m-4-4v4M7 12l3-3 3 2 4-4" /></>)}
      {tipo === 'rejilla' && (<><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>)}
      {tipo === 'cola' && (<><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 8h8m-8 4h8m-8 4h5" /></>)}
    </svg>
  )
}

const contorno = 'M-15 98C42 21 112 5 179 20s100 86 162 85 84-59 132-83M-15 112C49 35 111 19 175 34s102 87 166 85 88-58 132-83M-15 126C54 49 110 33 171 48s104 88 170 85 92-57 132-83M-15 140C59 63 109 47 167 62s106 89 174 85 96-56 132-83M-15 154C64 77 108 61 163 76s108 90 178 85 100-55 132-83M-15 168C69 91 107 75 159 90s110 91 182 85 104-54 132-83M-15 182C74 105 106 89 155 104s112 92 186 85 108-53 132-83M-15 196C79 119 105 103 151 118s114 93 190 85 112-52 132-83M-15 210C84 133 104 117 147 132s116 94 194 85 116-51 132-83'

export function RutaConsola({ className }: { className?: string }) {
  const ruta = 'M78 142h62l41-27h69l38-33h76l37 39h39'
  return (
    <svg className={className} viewBox="0 0 520 208" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none">
      <defs>
        <pattern id="ops-puntos" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="#8da79a" opacity=".26" /></pattern>
        <pattern id="ops-contorno" width="440" height="230" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">
          <g stroke="#9ab0a1" strokeWidth=".75" opacity=".23"><path d={contorno} /></g>
        </pattern>
      </defs>
      <rect width="520" height="208" fill="url(#ops-puntos)" />
      <rect width="520" height="208" fill="url(#ops-contorno)" />
      <path d={ruta} stroke={lima} strokeOpacity=".15" strokeWidth="12" strokeLinejoin="round" />
      <path d={ruta} stroke={lima} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M288 82v48l-37 33h-54" stroke="#b1bfb3" strokeDasharray="3 5" strokeOpacity=".7" strokeWidth="1.5" />
      <g fill="#0d1719" stroke={lima} strokeWidth="2"><circle cx="78" cy="142" r="6" /><circle cx="440" cy="121" r="6" /></g>
      <g fill={lima}><circle cx="288" cy="82" r="6" /><circle cx="78" cy="142" r="2" /><circle cx="440" cy="121" r="2" /></g>
      <circle cx="288" cy="82" r="13" stroke={lima} strokeOpacity=".45" />
    </svg>
  )
}

export function DiagramaFlujo({ className }: { className?: string }) {
  const iconos: [TipoIconoOps, number][] = [['unidad', 49], ['ruta', 172], ['combustible', 298], ['tv', 440]]
  const etiquetas: [string, number][] = [['UNIDAD', 67], ['VIAJE', 190], ['DESPACHO', 316], ['CONTROL', 458]]
  return (
    <svg className={className} viewBox="0 0 540 306" aria-hidden="true" fill="none">
      <defs><pattern id="ops-cuadricula" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M0 18V0h18" stroke="currentColor" strokeOpacity=".12" /></pattern></defs>
      <rect x="12" y="12" width="516" height="282" fill="url(#ops-cuadricula)" />
      <g stroke="currentColor" opacity=".36">
        <path d="M35 219h84l26 21h96l32-28h76l31 23h122M35 231h78l27 21h105l32-28h68l31 23h126M35 244h72l29 21h114l33-28h56l32 23h131" />
        <path d="M67 100v103m123-103v103m126-103v103m142-103v103" strokeDasharray="3 4" />
      </g>
      <path d="M67 183h90l31-31h92l35 31h98l45-45h54" stroke="currentColor" strokeWidth="2" />
      <path d="M501 133l11 5-11 5" stroke="currentColor" strokeWidth="2" />
      <g fill={lima} stroke="currentColor" strokeWidth="2"><circle cx="67" cy="183" r="9" /><circle cx="188" cy="152" r="9" /><circle cx="315" cy="183" r="9" /><circle cx="458" cy="138" r="9" /></g>
      {iconos.map(([tipo, x]) => <IconoOps key={tipo} tipo={tipo} x={x} y={53} width={36} height={36} strokeWidth={1.6} />)}
      <g fill="currentColor" fontFamily="DM Mono, monospace" fontSize="15" textAnchor="middle">
        {etiquetas.map(([texto, x]) => <text key={texto} x={x} y={281}>{texto}</text>)}
      </g>
    </svg>
  )
}

export function GraficoLecturas({ etiqueta }: { etiqueta: string }) {
  return (
    <svg viewBox="0 0 430 78" role="img" aria-label={etiqueta} preserveAspectRatio="none" className="mt-1 block h-[74px] w-full">
      <defs>
        <linearGradient id="ops-relleno" x2="0" y2="1"><stop stopColor={lima} stopOpacity=".46" /><stop offset="1" stopColor={lima} stopOpacity=".03" /></linearGradient>
      </defs>
      <path d="M0 8h430M0 37h430M0 67h430" stroke="#e3e8dd" strokeDasharray="3 4" />
      <path d="m0 64 105-11 105-30 108-5 112-10v70H0Z" fill="url(#ops-relleno)" />
      <path d="m0 64 105-11 105-30 108-5 112-10" fill="none" stroke="#5c6a13" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <g fill={lima} stroke="#5c6a13" strokeWidth="1.3"><circle cx="105" cy="53" r="3" /><circle cx="210" cy="23" r="3" /><circle cx="318" cy="18" r="3" /></g>
    </svg>
  )
}

export function MapaPeru({ etiqueta }: { etiqueta: string }) {
  return (
    <svg viewBox="0 0 205 225" role="img" aria-label={etiqueta} className="h-[143px] w-full">
      <path d="m46 15 12 10 13-2 14 31 12 3 16-14 11-24 11-5 6 17 11 15 12 7-15 15-22 9-9 17 9 14 16 5 8 24 15 16 18-2-3 17 5 13-10 16-10 15-14-9-17-12-22-15-15-14-11-20-11-18-16-14-11-21-15-13-8-19 8-14-7-12 7-10Z" fill="#213d38" stroke="#638278" strokeWidth="1.6" />
      <path d="m39 49 22 8 10 28 27 18 7 28 15 21 24 5 18 24" fill="none" stroke="#739388" strokeDasharray="3 5" />
      <g fill={lima}><circle cx="55" cy="58" r="4" /><circle cx="77" cy="91" r="4" /><circle cx="99" cy="123" r="4" /><circle cx="137" cy="158" r="4" /></g>
      <g fill="#f1bb73"><circle cx="67" cy="80" r="4" /><circle cx="158" cy="183" r="4" /></g>
      <circle cx="99" cy="123" r="11" fill="none" stroke={lima} opacity=".5" />
    </svg>
  )
}
