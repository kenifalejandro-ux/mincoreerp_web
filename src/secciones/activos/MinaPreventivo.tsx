import { useState } from "react";
import { estaciones, panel } from "../../contenido/MantenimientoPreventivo";
function curva(i: number, interior = false) {
  const z = -4.9 * i,
    r = 225 - i * 11.7 - (interior ? 7.5 : 0);
  return Array.from({ length: 112 }, (_, j) => {
    const a = (j * Math.PI) / 56,
      borde =
        1 +
        0.105 * Math.sin(3 * a + 0.6 + i * 0.046) +
        0.055 * Math.cos(5 * a - 0.6) +
        0.026 * Math.sin(9 * a + i * 0.046);
    return [r * Math.cos(a) * borde * 1.12 + z * 0.3, r * Math.sin(a) * borde + z * 0.22, z];
  });
}
const bancos = Array.from({ length: 17 }, (_, i) => ({
  borde: curva(i),
  interior: curva(i, true),
}));
export default function MinaPreventivo() {
  const [indice, set] = useState(1),
    [[giro, inclinacion], mover] = useState([0, 0]);
  const angulo = giro - 0.34,
    c = Math.cos(angulo),
    s = Math.sin(angulo);
  function proyectar([x, y, z]: number[]) {
    return [350 + (x * c - y * s) * 1.2, 245 + (x * s + y * c) * (0.54 + inclinacion) * 1.2 - z];
  }
  function trazo(puntos: number[][]) {
    return (
      "M" +
      puntos
        .map((p) =>
          proyectar(p)
            .map((v) => v.toFixed(1))
            .join(","),
        )
        .join("L") +
      "Z"
    );
  }
  const puntos = estaciones.map((e) => proyectar(bancos[e.nivel].borde[e.punto]));
  const actual = estaciones[indice];
  return (
    <figure
      className="relative lg:-ml-[9vw] lg:-mr-[min(3.8vw,73px)]"
      onPointerLeave={() => mover([0, 0])}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches)
          return;
        const r = e.currentTarget.getBoundingClientRect();
        mover([
          ((e.clientX - r.left) / r.width - 0.5) * 0.19,
          ((e.clientY - r.top) / r.height - 0.5) * 0.13,
        ]);
      }}
    >
      <svg viewBox="0 0 700 445" aria-hidden>
        <defs>
          <linearGradient id="pared" x2=".21" y2="1">
            <stop stopColor="#2a3b3e" />
            <stop offset=".49" stopColor="#142021" />
            <stop offset="1" stopColor="#0a1214" />
          </linearGradient>
          <linearGradient id="banco" x2="1" y2=".25">
            <stop stopColor="#1a2829" />
            <stop offset=".52" stopColor="#3b5053" />
            <stop offset="1" stopColor="#142021" />
          </linearGradient>
          <radialGradient id="sombra">
            <stop stopColor="#192526" />
            <stop offset="1" stopColor="#192526" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="375" cy="365" rx="325" ry="77" fill="url(#sombra)" />
        <path d={trazo(bancos[0].borde.map(([x, y]) => [x, y, -80]))} fill="#0a1214" />
        {bancos.map(({ borde, interior }, i) => (
          <g key={i} fillRule="evenodd">
            <path
              d={trazo(borde) + trazo(interior)}
              fill="url(#banco)"
              stroke={!i ? "#badc1e" : i % 4 ? "#334155" : "#64748b"}
              strokeWidth={i ? 0.7 : 1.8}
            />
            <path
              d={trazo(interior) + (bancos[i + 1] ? trazo(bancos[i + 1].borde) : "")}
              fill={i === 16 ? "#24383b" : "url(#pared)"}
            />
            {i < 13 && (
              <path
                d={trazo(borde.map((p, j) => p.map((v, k) => (v + interior[j][k]) / 2)))}
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray=".15 22"
                opacity=".48"
              />
            )}
          </g>
        ))}
        {puntos.map(([x, y], i) => {
          const j = (i + 1) % 3,
            [xx, yy] = puntos[j],
            activo = i === indice || j === indice;
          return (
            <g key={i}>
              <path
                d={`M${x} ${y}Q${(x + xx) / 2} ${Math.min(y, yy) - (i === 2 ? 125 : 95)} ${xx} ${yy}`}
                fill="none"
                stroke={activo ? "#ddf500" : "#7f9a1a"}
                strokeWidth={activo ? 2 : 1.25}
              />
              <path
                d={`M${x} ${y}v-${estaciones[i].altura}`}
                stroke={estaciones[i].color}
                strokeDasharray="2 4"
              />
              <circle
                cx={x}
                cy={y}
                r={i === indice ? 13 : 8}
                stroke={estaciones[i].color}
                fill="#0d1719"
              />
              <circle cx={x} cy={y} r={5} fill={estaciones[i].color} />
            </g>
          );
        })}
      </svg>
      {estaciones.map((e, i) => (
        <button
          key={e.nombre}
          aria-pressed={i === indice}
          onClick={() => set(i)}
          style={{ left: puntos[i][0] / 7 + "%", top: (puntos[i][1] - e.altura) / 4.45 + "%" }}
          className="absolute flex -translate-1/2 cursor-pointer items-center gap-1 rounded-lg border border-[#334155] bg-oscuro p-1 font-mono text-[10px] whitespace-nowrap text-white aria-pressed:border-lima sm:p-2 sm:text-xs"
        >
          <i className="size-2 rounded-full" style={{ background: e.color }} />
          {e.nombre}
        </button>
      ))}
      <figcaption
        aria-live="polite"
        className="absolute right-[7%] bottom-[4%] rounded-md bg-oscuro px-3 py-2 text-xs text-white"
      >
        <b className="block text-lima">{actual.detalle}</b>
        {actual.estado} · {panel.simulacion}
      </figcaption>
    </figure>
  );
}
