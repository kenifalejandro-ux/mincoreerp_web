// src/secciones/escenas/OrdenesDeTrabajo.tsx
import { useState } from "react";
import { ordenes, tablero as t } from "../../contenido/OrdenesDeTrabajo";
import FichaOrden from "../FichaOrden";
import IconoErp from "../erp/IconoErp";
import Ventana from "../erp/Ventana";
const ejemplos = [ordenes[0], ordenes[1], ordenes[4]];
export default function EscenaOrdenesDeTrabajo() {
  const [seleccionada, setSeleccionada] = useState(ordenes[1]);
  return (
    <div className="relative mx-auto w-full max-w-[520px] pb-8 before:absolute before:inset-0 before:rounded-full before:border before:border-black/15">
      <Ventana tema="oscuro" aviso={t.ejemplo} clase="relative">
        <h2 className="mb-3 text-[17px] font-bold">{t.titulo}</h2>
        <div aria-live="polite">
          <FichaOrden orden={seleccionada} />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {ejemplos.map((orden) => (
            <button
              key={orden.id}
              type="button"
              aria-pressed={seleccionada === orden}
              onClick={() => setSeleccionada(orden)}
              className="cursor-pointer rounded-xl border border-e-linea bg-e-papel px-3 py-2 text-sm aria-pressed:border-erp aria-pressed:bg-erp aria-pressed:font-bold aria-pressed:text-erp-tinta"
            >
              {orden.estado}
            </button>
          ))}
        </div>
      </Ventana>
      <div className="erp-claro relative -mt-3 mr-3 ml-auto flex w-fit max-w-[90%] items-center gap-2.5 rounded-xl border border-e-linea bg-e-papel p-3 text-xs shadow-lg">
        <IconoErp tipo="checklist" clase="size-5 text-e-lima" />
        <div>
          <span className="block text-[10px] font-bold tracking-[.06em] text-e-tenue">{t.origen}</span>
          <b>{seleccionada.origen}</b>
        </div>
      </div>
    </div>
  );
}
