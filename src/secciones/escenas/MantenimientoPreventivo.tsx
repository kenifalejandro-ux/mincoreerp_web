// src/secciones/escenas/MantenimientoPreventivo.tsx
import { useState } from "react";
import { simulador as t } from "../../contenido/MantenimientoPreventivo";
const cifra = new Intl.NumberFormat("en-US");

export default function EscenaMantenimientoPreventivo() {
  const [lectura, setLectura] = useState(4390);
  const faltan = 4450 - lectura;
  const estado = faltan <= 0 ? t.superado : faltan <= 75 ? t.cerca : t.aldia;
  return (
    <figure className="min-w-0 border border-[#aab9ae] bg-white p-[clamp(16px,3vw,30px)]">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-black/15 pb-4">
        <span className="font-bold">{t.titulo}</span>
        <span className="bg-[#f0f1ee] px-2 py-1 font-mono text-[10px] text-oscuro">
          {t.etiqueta}
        </span>
      </figcaption>
      <dl className="mt-4 grid gap-2 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-[#4d5a56]">{t.regla}</dt>
          <dd className="mt-1 text-xl font-bold lg:text-3xl">{t.intervalo}</dd>
        </div>
        <div>
          <dt className="text-xs text-[#4d5a56]">{t.proximo}</dt>
          <dd className="mt-1 text-xl font-bold lg:text-3xl">{t.meta}</dd>
        </div>
      </dl>
      <label className="mt-6 block text-sm font-semibold">
        {t.lectura}
        <span className="float-right font-mono">
          {cifra.format(lectura)} {t.unidad}
        </span>
        <input
          className="mt-2 block h-11 w-full cursor-pointer accent-[#455641]"
          type="range"
          min={t.rango[0]}
          max={t.rango[1]}
          step={1}
          value={lectura}
          onChange={(e) => setLectura(e.currentTarget.valueAsNumber)}
        />
      </label>
      <div className="mt-1 flex justify-between font-mono text-[10px] text-[#4d5a56]">
        {t.rango.map((n) => (
          <span key={n}>
            {cifra.format(n)} {t.unidad}
          </span>
        ))}
      </div>
      <p
        className="mt-4 flex items-center justify-between gap-2 bg-oscuro p-4 text-sm text-white"
        aria-live="polite"
      >
        {faltan === 0 ? t.ahora : `${Math.abs(faltan)} ${faltan < 0 ? t.atraso : t.faltan}`}
        <b
          className={faltan <= 0 ? "text-[#ff9288]" : faltan <= 75 ? "text-[#ffc56e]" : "text-lima"}
        >
          {estado}
        </b>
      </p>
      <p className="mt-3 text-xs leading-relaxed text-[#4d5a56]">{t.nota}</p>
    </figure>
  );
}
