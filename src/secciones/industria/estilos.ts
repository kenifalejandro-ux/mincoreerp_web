export const ancho = 'mx-auto w-[calc(100%-2*var(--spacing-margen))] max-w-[1320px]'
export const bloque = 'scroll-mt-[98px] py-[clamp(66px,7vw,108px)] min-[721px]:scroll-mt-[72px]'
export const titulo = 'mt-4 text-[clamp(37px,5vw,70px)] leading-[.99] font-semibold tracking-[-.069em]'
export const kicker = 'flex items-center gap-2.5 font-mono text-[11px] leading-[1.5] font-medium tracking-[.1em] uppercase before:block before:size-[7px] before:shrink-0 before:rotate-45 before:bg-lima'
export const cuerpo = 'text-[clamp(15px,1.37vw,18px)] leading-[1.65]'
export const enlace = 'group/link inline-flex items-center gap-2.5 border-b border-current pb-1 text-sm leading-[1.25] font-bold'
export const diagonal = 'size-[15px] shrink-0 motion-safe:transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5'
export const contornos = 'relative isolate overflow-hidden before:pointer-events-none before:absolute before:inset-y-0 before:right-0 before:left-[20%] before:-z-10 before:bg-[url(/maqueta/mineria-contours.svg)] before:bg-cover before:bg-right min-[721px]:before:left-1/2'
export const numero = (i: number) => String(i + 1).padStart(2, '0')

export const tramoTransporte = 'scroll-mt-[120px] py-[clamp(54px,6.8vw,106px)] min-[721px]:scroll-mt-[66px]'
export const columnasTransporte = 'grid items-center gap-y-[25px] min-[721px]:grid-cols-2 min-[721px]:gap-x-[calc(12px+2*clamp(16px,4.2vw,64px))]'
export const botonIndustria = 'group/cta inline-flex min-h-12 w-fit items-center gap-5 rounded-full bg-oscuro py-2 pr-[9px] pl-[17px] text-sm font-bold text-white'
export const iconoBotonIndustria = 'size-8 shrink-0 rounded-full bg-lima p-2 text-oscuro group-hover/cta:bg-white'
