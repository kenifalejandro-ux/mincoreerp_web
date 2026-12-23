// src/secciones/escenas/OrdenesDeTrabajo.tsx
import { useState } from "react";
import { ordenes, tablero as t } from "../../contenido/OrdenesDeTrabajo";
import FichaOrden from "../FichaOrden";
const ejemplos = [ordenes[0], ordenes[1], ordenes[4]];
export default function EscenaOrdenesDeTrabajo() {
  const [seleccionada, setSeleccionada] = useState(ordenes[1]);
  return (
    <div className="relative mx-auto w-full max-w-[520px] pb-8 before:absolute before:inset-0 before:rounded-full before:border before:border-black/15">
      <div className="relative rounded-xl text-white shadow-xl border border-blanco/15 bg-[#132225] p-4 md:p-6">
        <div className="mb-4 flex flex-wrap justify-between gap-2">
          <h2 className="font-bold">{t.titulo}</h2>
          <p className="font-mono text-[10px] text-lima uppercase">{t.ejemplo}</p>
        </div>
        <div aria-live="polite">
          <FichaOrden orden={seleccionada} />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {ejemplos.map((orden) => (
            <button
              key={orden.id}
              type="button"
              aria-pressed={seleccionada === orden}
              onClick={() => setSeleccionada(orden)}
              className="cursor-pointer rounded border border-blanco/20 px-3 py-1.5 text-sm aria-pressed:border-lima aria-pressed:text-lima"
            >
              {orden.estado}
            </button>
          ))}
        </div>
      </div>
      <div className="relative ml-auto -mt-2 mr-3 w-fit max-w-[90%] rounded-lg border border-black/20 bg-white p-3 text-xs shadow-lg">
        <span className="block font-mono text-[9px]">{t.origen}</span>
        <b>{seleccionada.origen}</b>
      </div>
    </div>
  );
}
