import { useState } from "react";
import datos, { grafico as g } from "../../contenido/MantenimientoPreventivo";
import { fecha, tasa } from "./FlotaPreventivo";
import Seccion from "../Seccion";
import Icono from "../../global/Icono";
const t = datos.indicadores,
  serie = [76, 82, 80, 85, 87, 90, tasa],
  y = (v: number) => 18 + (100 - v) * 3.4;
function Tendencia({ semana, set }: { semana: number; set: (i: number) => void }) {
  return (
    <>
      <div className="flex justify-between gap-2">
        <div>
          <h4>{g.semanas}</h4>
          <p className="text-xs text-white/70">
            {g.semana} {fecha((semana - 6) * 7)} · {g.meta} 90%
          </p>
        </div>
        <b aria-live="polite" className="text-xl text-erp">
          {serie[semana]}%
        </b>
      </div>
      <svg viewBox="0 0 446 142" className="my-4 w-full">
        {[70, 80, 90, 100].map((v) => (
          <g key={v}>
            <path
              d={`M46 ${y(v)}H428`}
              stroke={v === 90 ? "#94a3b8" : "#334155"}
              strokeDasharray={v === 90 ? "4 4" : undefined}
            />
            <text x="38" y={y(v) + 4} textAnchor="end" fontSize="11" fill="#94a3b8">
              {v}%
            </text>
          </g>
        ))}
        <polyline
          points={serie.map((v, i) => `${52 + i * 62},${y(v)}`).join(" ")}
          fill="none"
          stroke="#badc1e"
          strokeWidth="2.4"
        />
        {serie.map((v, i) => (
          <circle
            key={i}
            cx={52 + i * 62}
            cy={y(v)}
            r={i === semana ? 5 : 3}
            fill={i === semana ? "white" : "#badc1e"}
          />
        ))}
      </svg>
      <div className="grid grid-cols-7 gap-1">
        {serie.map((_, i) => (
          <button
            key={i}
            aria-pressed={semana === i}
            onClick={() => set(i)}
            className="cursor-pointer rounded-lg border border-e-linea bg-e-papel py-2 text-xs aria-pressed:border-erp aria-pressed:bg-erp aria-pressed:font-bold aria-pressed:text-erp-tinta"
          >
            {g.prefijo}
            {i + 1}
          </button>
        ))}
      </div>
      <p className="mt-4 text-xs text-white/70">{g.pie}</p>
    </>
  );
}
function Costos() {
  return (
    <>
      <h4>{g.consumo}</h4>
      {g.partidas.map(([nombre, v]) => (
        <div key={nombre} className="my-5">
          <div className="flex justify-between">
            {nombre}
            <b>{v}%</b>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-e-linea">
            <div className="h-full rounded-full bg-erp" style={{ width: v + "%" }} />
          </div>
        </div>
      ))}
      <p className="text-xs text-white/70">{g.nota}</p>
    </>
  );
}
export default function IndicadoresPreventivo() {
  const [vista, cambiar] = useState(0),
    [semana, set] = useState(6);
  return (
    <Seccion id="indicadores" {...t} tono="oscuro">
      <div className="mt-8 flex flex-wrap gap-3">
        {t.vistas.map((v, i) => (
          <button
            key={v}
            className="cursor-pointer border-b border-white/20 py-3 pr-6 text-sm aria-pressed:border-lima aria-pressed:text-lima"
            onClick={() => cambiar(i)}
            aria-pressed={vista === i}
          >
            {v}
          </button>
        ))}
      </div>
      <div className="mt-5 grid items-center gap-6 rounded-xl border border-[#334155] bg-[#192526] p-4 md:grid-cols-2 md:p-9">
        <div>
          <p className="font-mono text-xs text-lima uppercase">
            {vista ? g.control : t.rendimiento.etiqueta}
          </p>
          <h3 className="tipo-h3 my-4">
            {vista ? g.titulo : t.rendimiento.titulo}
          </h3>
          <p className="text-white/75">{vista ? g.descripcion : t.descripcion}</p>
          <a
            className="mt-5 flex items-center gap-2 font-bold text-lima"
            href={vista ? "#repuestos" : "#reglas"}
          >
            {vista ? g.accion : t.ajustar}
            <Icono tipo="derecha" />
          </a>
        </div>
        <div className="erp-oscuro rounded-xl border border-e-linea bg-e-fondo p-4">
          {vista ? <Costos /> : <Tendencia {...{ semana, set }} />}
        </div>
      </div>
      <p className="tipo-p-chico mt-5 text-white/70">{t.nota}</p>
    </Seccion>
  );
}
