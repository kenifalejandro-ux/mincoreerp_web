// src/secciones/FichaOrden.tsx
import { detalle, ordenes, tablero as t } from "../contenido/OrdenesDeTrabajo";
import Icono from "../global/Icono";
export default function FichaOrden({ orden }: { orden: (typeof ordenes)[number] }) {
  const hechas = orden.tareas.filter((tarea) => tarea.completa).length;
  return (
    <div className="rounded-lg border border-blanco/15 bg-oscuro p-4 text-blanco">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase">
        <span className="text-blanco/70">
          {orden.id} / {orden.tipo}
        </span>
        <span className="rounded bg-lima px-2 py-1 text-oscuro">{orden.estado}</span>
      </div>
      <h3 className="mt-3 text-2xl leading-tight font-bold tracking-tight">{orden.titulo}</h3>
      <p className="mt-1 text-sm text-blanco/78">
        {orden.equipo} · {orden.mecanico ?? t.sinAsignar}
      </p>
      <div className="mt-5 flex flex-wrap justify-between gap-2 text-xs">
        <b>{t.avance}</b>
        <span className="font-mono text-lima">
          {hechas} {detalle.de} {orden.tareas.length} {t.hechas}
        </span>
      </div>
      <progress
        value={hechas}
        max={orden.tareas.length}
        aria-label={t.avance}
        className="mt-1 block h-1.5 w-full accent-lima"
      />
      <ul className="mt-4 space-y-2 text-sm">
        {orden.tareas.map(({ texto, completa }) => (
          <li key={texto} className="flex items-center gap-2">
            <span
              className={`grid size-[18px] shrink-0 place-items-center rounded border ${completa ? "border-lima bg-lima text-oscuro" : "border-blanco/30"}`}
            >
              {completa && <Icono tipo="calidad" clase="size-3.5" />}
            </span>
            {texto}
          </li>
        ))}
      </ul>
    </div>
  );
}
