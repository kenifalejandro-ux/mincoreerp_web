// src/secciones/escenas/PantallaProducto.tsx
// Las dos pantallas del panel de producto: resumen de la operación e indicadores de mantenimiento.
import t from '../../contenido/Inicio'
import { Barra, BarrasSemana, Cifra, Estado, Fila, Rotulo, Tarjeta, Titulo, type Tono } from '../erp/piezas'
import Ventana, { type OpcionMenu } from '../erp/Ventana'
import type { TipoIconoErp } from '../erp/IconoErp'

const { erp, analytics: ana, aviso } = t.pantallaProducto
const menu: OpcionMenu[] = [['tv', 'Control TV'], ['camion', 'Flota'], ['surtidor', 'Combustible'], ['llave', 'Mantenimiento'], ['checklist', 'Checklists'], ['edificio', 'Proveedores'], ['escudo', 'IPERC']]
const cifras: [TipoIconoErp, Tono][] = [['ruta', 'lima'], ['calendario', 'info'], ['alerta', 'mal'], ['checklist', 'alerta']]
const eventos: [TipoIconoErp, Tono][] = [['surtidor', 'info'], ['pin', 'ok'], ['alerta', 'mal'], ['llave', 'alerta']]

function Barras({ filas }: { filas: { nombre: string; valor: string; porcentaje: number }[] }) {
  return <dl className="mt-1">{filas.map(({ nombre, valor, porcentaje }) => <div key={nombre} className="mt-2 grid grid-cols-[68px_minmax(0,1fr)_46px] items-center gap-2 text-[11px]"><dt>{nombre}</dt><Barra valor={porcentaje} /><dd className="text-right font-semibold tabular-nums">{valor}</dd></div>)}</dl>
}

export default function PantallaProducto({ analytics }: { analytics: boolean }) {
  return (
    <Ventana tema="oscuro" aviso={aviso} menu={menu} activa={analytics ? 3 : 0}>
      {analytics ? <>
        <Titulo nota={ana.periodo}>{ana.titulo}</Titulo>
        <div className="grid gap-2 @min-[400px]:grid-cols-2">{ana.indicadores.map((k) => <Tarjeta key={k.titulo}><div className="flex items-start justify-between gap-2"><p className="text-[11px] leading-tight font-semibold">{k.titulo}</p><Estado tono="ok">{ana.cumple}</Estado></div><p className="mt-1 text-xl font-bold tabular-nums">{k.valor}</p><p className="mb-2 text-[10px] text-e-tenue">{k.nota}</p><BarrasSemana valores={k.barras} clase="h-8" /></Tarjeta>)}</div>
        <div className="mt-2 grid gap-2 @min-[400px]:grid-cols-2"><Tarjeta><Rotulo>{ana.fallas}</Rotulo><Barras filas={ana.sistemas} /></Tarjeta><Tarjeta><Rotulo>{ana.horas}</Rotulo><Barras filas={ana.areas} /><p className="mt-2.5 text-[10px] text-e-tenue">{ana.nota}</p></Tarjeta></div>
      </> : <>
        <Titulo derecha={<Estado tono="ok">{erp.vivo}</Estado>}>{erp.titulo}</Titulo>
        <div className="grid grid-cols-2 gap-2">{t.tablero.cifras.map((c, i) => <Cifra key={c.titulo} titulo={c.titulo} valor={c.valor} icono={cifras[i][0]} tono={cifras[i][1]} />)}</div>
        <div className="mt-2 grid gap-2 @min-[400px]:grid-cols-2">
          <Tarjeta><Rotulo>{erp.tanquetas}</Rotulo><p className="text-sm font-bold tabular-nums">{erp.total}</p><Barras filas={erp.tanques} /><p className="mt-2.5 text-[10px] text-e-tenue">{erp.nota}</p></Tarjeta>
          <Tarjeta clase="px-3 pt-3 pb-1"><Rotulo>{erp.eventos}</Rotulo>{erp.lista.map(({ titulo, texto }, i) => <Fila key={titulo} titulo={titulo} nota={texto} icono={eventos[i][0]} tono={eventos[i][1]} clase="py-2" />)}</Tarjeta>
        </div>
        <Tarjeta clase="mt-2 p-3"><div className="mb-2 flex justify-between gap-2"><Rotulo>{erp.consumo}</Rotulo><small className="text-[10px] text-e-tenue">{erp.periodo}</small></div><BarrasSemana valores={[40, 62, 50, 80, 58, 66, 92]} clase="h-16" /></Tarjeta>
      </>}
    </Ventana>
  )
}
