// src/secciones/erp/tonos.ts
// Color de cada estado, igual que en el ERP: abierta gris, en progreso azul, completada verde y cancelada rojo.
import type { Tono } from './piezas'

const orden: Record<string, Tono> = { Abierta: 'neutro', 'En progreso': 'info', Completada: 'ok', Cancelada: 'mal' }
export const tonoOrden = (estado: string): Tono => orden[estado] ?? 'neutro'

/** Colores plenos para gráficos sobre fondo oscuro, en el orden abierta, en progreso, completada, cancelada. */
export const coloresOrden = ['#94a3b8', '#60a5fa', '#34d399', '#f87171']
/** Servicio preventivo: al día, vence pronto, vencido y sin datos. */
export const coloresServicio = ['#badc1e', '#fbbf24', '#f87171', '#94a3b8']
