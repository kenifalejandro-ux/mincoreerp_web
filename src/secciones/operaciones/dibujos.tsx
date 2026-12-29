// src/secciones/operaciones/dibujos.tsx
// Íconos y esquemas SVG de la página Operaciones (ruta de la consola, diagrama de flujo,
// gráfico de lecturas y mapa de Perú).
import type { SVGProps } from 'react'

const lima = '#badc1e'

export type TipoIconoOps = 'unidad' | 'ruta' | 'combustible' | 'tv'

export function IconoOps({ tipo, ...props }: { tipo: TipoIconoOps } & SVGProps<SVGSVGElement>) {
  const trazo = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...trazo} {...props}>
      {tipo === 'unidad' && <path d="M2 6h11l2 8H4L2 6Zm13 2h3.5l3.5 4v4h-2M4 14v2m5 2h6M6.5 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm11 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />}
      {tipo === 'ruta' && (<><path d="M6 17h3l3-6 3 3 4-6M15 6h5v5" /><circle cx="5" cy="17" r="2" /></>)}
      {tipo === 'combustible' && <path d="M5 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M3 21h16M8 7h6v5H8zM17 8h2l2 3v7a2 2 0 0 1-4 0v-5" />}
      {tipo === 'tv' && (<><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8m-4-4v4M7 12l3-3 3 2 4-4" /></>)}
    </svg>
  )
}

const contorno = 'M-15 98C42 21 112 5 179 20s100 86 162 85 84-59 132-83M-15 112C49 35 111 19 175 34s102 87 166 85 88-58 132-83M-15 126C54 49 110 33 171 48s104 88 170 85 92-57 132-83M-15 140C59 63 109 47 167 62s106 89 174 85 96-56 132-83M-15 154C64 77 108 61 163 76s108 90 178 85 100-55 132-83M-15 168C69 91 107 75 159 90s110 91 182 85 104-54 132-83M-15 182C74 105 106 89 155 104s112 92 186 85 108-53 132-83M-15 196C79 119 105 103 151 118s114 93 190 85 112-52 132-83M-15 210C84 133 104 117 147 132s116 94 194 85 116-51 132-83'

export function RutaConsola({ className }: { className?: string }) {
  const ruta = 'M78 142h62l41-27h69l38-33h76l37 39h39'
  return (
    <svg className={className} viewBox="0 0 520 208" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none">
      <defs>
        <pattern id="ops-puntos" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="#94a3b8" opacity=".26" /></pattern>
        <pattern id="ops-contorno" width="440" height="230" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">
          <g stroke="#94a3b8" strokeWidth=".75" opacity=".23"><path d={contorno} /></g>
        </pattern>
      </defs>
      <rect width="520" height="208" fill="url(#ops-puntos)" />
      <rect width="520" height="208" fill="url(#ops-contorno)" />
      <path d={ruta} stroke={lima} strokeOpacity=".15" strokeWidth="12" strokeLinejoin="round" />
      <path d={ruta} stroke={lima} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M288 82v48l-37 33h-54" stroke="#cbd5e1" strokeDasharray="3 5" strokeOpacity=".7" strokeWidth="1.5" />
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
    <svg viewBox="0 0 430 78" role="img" aria-label={etiqueta} preserveAspectRatio="none" className="mt-1 block h-[46px] w-full">
      <defs>
        <linearGradient id="ops-relleno" x2="0" y2="1"><stop stopColor={lima} stopOpacity=".46" /><stop offset="1" stopColor={lima} stopOpacity=".03" /></linearGradient>
      </defs>
      <path d="M0 8h430M0 37h430M0 67h430" stroke="#e2e8f0" strokeDasharray="3 4" />
      <path d="m0 64 105-11 105-30 108-5 112-10v70H0Z" fill="url(#ops-relleno)" />
      <path d="m0 64 105-11 105-30 108-5 112-10" fill="none" stroke="#4d7c0f" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <g fill={lima} stroke="#4d7c0f" strokeWidth="1.3"><circle cx="105" cy="53" r="3" /><circle cx="210" cy="23" r="3" /><circle cx="318" cy="18" r="3" /></g>
    </svg>
  )
}

/** Unidades de ejemplo: cuatro en ruta y una en cada uno de los otros estados del Control TV. */
const unidades: [number, number, string][] = [
  [39.6, 101.2, '#38bdf8'], [57.6, 118, '#38bdf8'], [63, 148.6, '#38bdf8'], [129.6, 200.8, '#38bdf8'],
  [79.2, 173.2, '#2dd4bf'], [104, 188, '#a78bfa'], [85.2, 149.2, '#fbbf24'], [123.6, 166, '#ef4444'],
]

export function MapaPeru({ etiqueta }: { etiqueta: string }) {
  return (
    <svg viewBox="0 0 172 230" role="img" aria-label={etiqueta} className="h-[190px] w-full">
      <path d="M25.4 49.8L22.3 57.2L27.2 56.2L32.2 57.4L37.1 63.5L43.9 58.6L46.2 50.4L53.5 40L67.9 35.3L81.1 22.7L84.8 14.9L83.2 5.8L86.3 4.7L94.3 10.4L98.2 16L103.7 19.1L110.8 31.7L119.6 33.2L126.4 30L130.7 32.1L137.9 31.1L147 36.8L139.3 48.9L142.9 49.2L148.9 55.6L138.1 55L136.4 56.8L126.6 59.1L112.9 67.2L112.1 72.9L109 77.1L110.2 83.6L103 87L103 92.1L99.7 94.2L104.8 105L111.4 112.4L108.8 117.5L116.9 118.2L121.4 124.6L132 125L141.8 117.9L141 136.1L146.5 137.4L153.2 135.4L163.6 154.7L161 158.8L160.4 167.2L160.2 177.4L155.5 183.4L157.7 187.8L154.9 191.9L160.1 202L152.5 215L149.3 221.1L143.2 224.2L131 217.2L130.1 212.3L106.3 200.3L84.7 187.2L75.5 179.8L70.6 169.8L72.5 166.5L62.3 150.6L50.5 128.6L39.1 104.7L34.2 99.2L30.5 90.3L21.1 82.5L12.6 77.7L16.4 72.3L10.7 60.9L14.4 52.5L24 44.8Z" fill="#24383b" stroke="#64748b" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M39.6 101.2L45.6 113.2L63 148.6L79.2 173.2L129.6 200.8" fill="none" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 4" />
      <circle cx="63" cy="148.6" r="11" fill="#badc1e" fillOpacity=".16" stroke="#badc1e" strokeOpacity=".7" />
      {unidades.map(([x, y, color]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" fill={color} stroke="#0d1719" strokeWidth="1.5" />)}
    </svg>
  )
}
