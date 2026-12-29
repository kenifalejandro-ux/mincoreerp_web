// src/secciones/escenas/MantenimientoPreventivo.tsx
import { useState } from "react";
import { simulador as t } from "../../contenido/MantenimientoPreventivo";
import Ventana from "../erp/Ventana";
const cifra = new Intl.NumberFormat("en-US");

export default function EscenaMantenimientoPreventivo() {
  const [lectura, setLectura] = useState(4390);
  const faltan = 4450 - lectura;
  const estado = faltan <= 0 ? t.superado : faltan <= 75 ? t.cerca : t.aldia;
  return (
    <Ventana aviso={t.etiqueta} cuerpo="p-4 @min-[440px]:p-5">
      <p className="text-[17px] font-bold">{t.titulo}</p>
      <dl className="mt-3 grid gap-2 sm:grid-cols-2 [&>div]:rounded-xl [&>div]:border [&>div]:border-e-linea [&>div]:bg-e-papel [&>div]:p-3">
        <div>
          <dt className="text-xs text-e-tenue">{t.regla}</dt>
          <dd className="mt-1 text-xl font-bold lg:text-2xl">{t.intervalo}</dd>
        </div>
        <div>
          <dt className="text-xs text-e-tenue">{t.proximo}</dt>
          <dd className="mt-1 text-xl font-bold lg:text-2xl">{t.meta}</dd>
        </div>
      </dl>
      <label className="mt-6 block text-sm font-semibold">
        {t.lectura}
        <span className="float-right font-mono">
          {cifra.format(lectura)} {t.unidad}
        </span>
        <input
          className="mt-2 block h-11 w-full cursor-pointer accent-[#4d7c0f]"
          type="range"
          min={t.rango[0]}
          max={t.rango[1]}
          step={1}
          value={lectura}
          onChange={(e) => setLectura(e.currentTarget.valueAsNumber)}
        />
      </label>
      <div className="mt-1 flex justify-between font-mono text-[10px] text-e-tenue">
        {t.rango.map((n) => (
          <span key={n}>
            {cifra.format(n)} {t.unidad}
          </span>
        ))}
      </div>
      <p
        className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-oscuro p-4 text-sm text-white"
        aria-live="polite"
      >
        {faltan === 0 ? t.ahora : `${Math.abs(faltan)} ${faltan < 0 ? t.atraso : t.faltan}`}
        <b
          className={faltan <= 0 ? "text-[#fca5a5]" : faltan <= 75 ? "text-[#fcd34d]" : "text-erp"}
        >
          {estado}
        </b>
      </p>
      <p className="mt-3 text-xs leading-relaxed text-e-tenue">{t.nota}</p>
    </Ventana>
  );
}
