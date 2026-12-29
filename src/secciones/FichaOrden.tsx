// src/secciones/FichaOrden.tsx
import { detalle, ordenes, tablero as t } from "../contenido/OrdenesDeTrabajo";
import IconoErp from "./erp/IconoErp";
import { Barra, Estado, Rotulo, Tarjeta } from "./erp/piezas";
import { tonoOrden } from "./erp/tonos";

export default function FichaOrden({ orden }: { orden: (typeof ordenes)[number] }) {
  const hechas = orden.tareas.filter((tarea) => tarea.completa).length;
  return (
    <Tarjeta clase="p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Rotulo>
          {orden.id} · {orden.tipo}
        </Rotulo>
        <Estado tono={tonoOrden(orden.estado)}>{orden.estado}</Estado>
      </div>
      <h3 className="tipo-h3 mt-2">{orden.titulo}</h3>
      <p className="tipo-p-chico mt-1 text-e-tenue">
        {orden.equipo} · {orden.mecanico ?? t.sinAsignar}
      </p>
      <div className="mt-4 mb-1.5 flex flex-wrap justify-between gap-2 text-xs">
        <b>{t.avance}</b>
        <span className="font-semibold text-e-lima tabular-nums">
          {hechas} {detalle.de} {orden.tareas.length} {t.hechas}
        </span>
      </div>
      <Barra valor={(100 * hechas) / orden.tareas.length} clase="h-2" />
      <ul className="mt-4 space-y-2.5 text-sm">
        {orden.tareas.map(({ texto, completa }) => (
          <li key={texto} className="flex items-center gap-2.5">
            <span
              className={`grid size-5 shrink-0 place-items-center rounded-md border ${completa ? "border-erp bg-erp text-erp-tinta" : "border-e-tenue/60"}`}
            >
              {completa && <IconoErp tipo="check" clase="size-3.5" />}
            </span>
            {texto}
          </li>
        ))}
      </ul>
    </Tarjeta>
  );
}
