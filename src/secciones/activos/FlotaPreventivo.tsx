import { useState } from "react";
import { flota, panel as t, planes } from "../../contenido/MantenimientoPreventivo";
import IconoErp, { type TipoIconoErp } from "../erp/IconoErp";
import { Estado, type Tono } from "../erp/piezas";
import { coloresServicio as colores } from "../erp/tonos";
import { logoMincore } from "../erp/Ventana";
const tonos: Tono[] = ["ok", "alerta", "mal", "neutro"];
const iconos: TipoIconoErp[] = ["panel", "calendario", "llave", "reloj"];
const tipos = Object.keys(planes) as (keyof typeof planes)[];
const unidades = flota
  .map((u) => {
    const plan = planes[u.kind],
      meta = u.last === null ? null : u.last + plan.interval,
      falta = meta === null ? null : meta - u.current;
    return {
      ...u,
      ...plan,
      meta,
      falta,
      estado: falta === null ? 3 : falta <= 0 ? 2 : falta <= plan.warning ? 1 : 0,
      dias: falta === null ? Infinity : falta / plan.daily,
    };
  })
  .sort((a, b) => a.dias - b.dias);
type Unidad = (typeof unidades)[number];
const cifra = (n: number) => n.toLocaleString("es-PE");
export function fecha(dias: number) {
  const d = new Date();
  d.setDate(d.getDate() + dias);
  return d.toLocaleDateString("es-PE", { day: "numeric", month: "short" });
}
function cumplimiento(lista: Unidad[]) {
  const validas = lista.filter((u) => u.estado !== 3);
  return Math.floor((100 * validas.filter((u) => u.estado !== 2).length) / validas.length);
}
export const tasa = cumplimiento(unidades);
const panel = "min-w-0 rounded-xl border border-e-linea bg-e-papel p-4";
const nota = "mt-3 text-xs leading-relaxed text-e-tenue";
const rejilla = "mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3";
function Lectura({ u }: { u?: Unidad }) {
  return (
    <div className={panel}>
      <h4 className="font-semibold">{t.lectura}</h4>
      {u ? (
        <>
          <Estado tono={tonos[u.estado]}>{t.estados[u.estado]}</Estado>
          <p className="my-4">
            <strong className="mr-3 text-xl">{u.id}</strong>
            {u.kind} · {u.last === null ? t.sinCiclo : u.level}
          </p>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <p>
              {t.actual}
              <b className="block text-base">
                {cifra(u.current)} {u.unit}
              </b>
            </p>
            <p>
              {t.siguiente}
              <b className="block text-base">
                {u.meta === null ? "—" : `${cifra(u.meta)} ${u.unit}`}
              </b>
            </p>
          </div>
          {u.falta === null ? (
            <p className={nota}>{t.registrar}</p>
          ) : (
            <>
              <div className="mt-4 flex gap-0.5">
                {Array.from({ length: 24 }, (_, i) => (
                  <span
                    key={i}
                    className="h-5 flex-1 rounded-[2px]"
                    style={{
                      background:
                        (i + 1) / 24 <= 1 - u.falta! / u.interval ? colores[u.estado] : "#334155",
                    }}
                  />
                ))}
              </div>
              <p className={nota}>
                {cifra(Math.abs(u.falta))} {u.unit} {u.falta <= 0 ? t.atraso : t.restante}
              </p>
            </>
          )}
        </>
      ) : (
        <p>{t.ninguna}</p>
      )}
    </div>
  );
}
function Resumen({
  lista,
  totales,
  seleccion,
  cambiar,
}: {
  lista: Unidad[];
  totales: number[];
  seleccion: string;
  cambiar: (id: string) => void;
}) {
  const u = lista.find((x) => x.id === seleccion) ?? lista[0];
  const total = totales.reduce((a, b) => a + b, 0);
  let angulo = 0;
  const anillo = totales
    .map((n, i) => {
      const desde = angulo;
      angulo += (360 * n) / total;
      return `${colores[i]} ${desde}deg ${angulo}deg`;
    })
    .join(",");
  return (
    <div className="grid gap-4 min-[1100px]:grid-cols-[1.5fr_1fr]">
      <div className="min-w-0 rounded-xl border border-e-linea bg-e-papel">
        <h5 className="p-4 font-bold">{t.prioridad}</h5>
        {lista.length > 0 && (
          <div className="max-h-[290px] overflow-auto">
            <table className="w-full text-left text-xs sm:text-[13px] [&_td]:p-2 [&_th]:p-2">
              <thead className="sticky top-0 bg-e-hondo">
                <tr>
                  {t.columnas.map((c, i) => (
                    <th key={c} className={i === 1 ? "hidden sm:table-cell" : ""}>
                      {c}
                    </th>
                  ))}
                  <th><span className="sr-only">{t.detalle}</span></th>
                </tr>
              </thead>
              <tbody>
                {lista.map((x) => (
                  <tr
                    key={x.id}
                    className={`border-b border-white/10 ${x === u ? "bg-erp/15" : ""}`}
                  >
                    <th className="font-mono font-normal">{x.id}</th>
                    <td className="hidden sm:table-cell">{x.kind}</td>
                    <td><Estado tono={tonos[x.estado]}>{t.estados[x.estado]}</Estado></td>
                    <td>
                      <button
                        className="rounded border border-white/30 px-2 py-1 aria-pressed:border-erp aria-pressed:text-erp"
                        aria-pressed={u === x}
                        onClick={() => cambiar(x.id)}
                      >
                        {t.ver}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="p-4 text-xs text-white/70">{lista.length ? t.seleccion : t.vacio}</p>
      </div>
      <div>
        <Lectura u={u} />
        <div className="mt-4 flex items-center gap-3 text-xs text-white/70">
          <span
            className="size-16 shrink-0 rounded-full p-2"
            style={{ background: `conic-gradient(${anillo})` }}
          >
            <i className="block size-full rounded-full bg-e-fondo" />
          </span>
          {t.nota}
        </div>
      </div>
    </div>
  );
}
function Calendario({ lista }: { lista: Unidad[] }) {
  const agenda = lista
    .map((u) => ({ u, dia: u.booked ?? Math.ceil(u.dias) }))
    .filter((x) => x.dia <= 35)
    .sort((a, b) => a.dia - b.dia);
  return (
    <div className={panel}>
      <b>
        {t.periodo} · {fecha(0)} {t.al} {fecha(35)}
      </b>
      <p className={nota}>{t.estimacion}</p>
      <div className={rejilla}>
        {agenda.map(({ u, dia }) => (
          <div className={panel} key={u.id}>
            <b>
              {u.id} · {u.level}
            </b>
            <p className={nota}>
              {u.booked ? t.programado : dia <= 0 ? t.estados[2] : t.estimado} ·{" "}
              {dia <= 0 ? t.atencion : fecha(dia)}
            </p>
          </div>
        ))}
      </div>
      {!agenda.length && t.sinServicios}
    </div>
  );
}
function Planes({ tipo }: { tipo: string }) {
  return (
    <div className={panel}>
      <b>{t.planes}</b>
      <div className={rejilla}>
        {tipos
          .filter((k) => tipo === t.todas || k === tipo)
          .map((k) => {
            const p = planes[k];
            return (
              <div key={k} className={panel}>
                <strong>{k}</strong>
                <b className="block text-xl text-lima">
                  {cifra(p.interval)} {p.unit}
                </b>
                <p>
                  {t.aviso} {cifra(p.warning)} {p.unit}
                </p>
                <p className={nota}>{t.ciclo}</p>
              </div>
            );
          })}
      </div>
    </div>
  );
}
function Historial({ lista }: { lista: Unidad[] }) {
  return (
    <div className={panel}>
      <b>{t.historial}</b>
      {lista.map((u) => (
        <p
          key={u.id}
          className="mt-3 flex flex-wrap justify-between gap-2 border-t border-white/15 pt-3"
        >
          <b>{u.id}</b>
          {u.last === null ? t.sinServicio : `${cifra(u.last)} ${u.unit} ${t.ultimo}`} ·{" "}
          {cifra(u.current)} {u.unit} {t.hoy}
        </p>
      ))}
      {!lista.length && <p>{t.sinFiltro}</p>}
    </div>
  );
}
export default function FlotaPreventivo() {
  const [tipo, setTipo] = useState(t.todas),
    [vista, setVista] = useState(0),
    [estado, setEstado] = useState(-1),
    [seleccion, cambiar] = useState("EX-008");
  const grupo = unidades.filter((u) => tipo === t.todas || tipo === u.kind),
    totales = t.estados.map((_, i) => grupo.filter((u) => u.estado === i).length),
    lista = grupo.filter((u) => estado < 0 || u.estado === estado);
  return (
    <div
      id="fleet-dashboard"
      className="erp-oscuro mt-10 grid overflow-hidden rounded-2xl border border-e-linea bg-e-fondo text-sm lg:grid-cols-[245px_minmax(0,1fr)] [&_button]:cursor-pointer"
    >
      <aside className="border-e-linea bg-e-papel p-4 max-lg:border-b lg:border-r">
        <img src={logoMincore} alt="" loading="lazy" className="mb-3 size-8 object-contain" />
        <h3 className="tipo-h3">{t.titulo}</h3>
        <p className={nota}>{t.demo}</p>
        <div className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-1">
          {t.vistas.map((v, i) => (
            <button
              key={v}
              aria-pressed={vista === i}
              className="flex items-center gap-2.5 rounded-lg p-2.5 text-left text-e-tenue aria-pressed:bg-erp aria-pressed:font-bold aria-pressed:text-erp-tinta"
              onClick={() => {
                setVista(i);
                if (i === 2) setEstado(-1);
              }}
            >
              <IconoErp tipo={iconos[i]} />
              {v}
            </button>
          ))}
        </div>
      </aside>
      <div className="min-w-0 p-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="text-lg font-bold">{t.vistas[vista]}</h4>
            {grupo.length} {t.unidades} · {cumplimiento(grupo)}% {t.cumplimiento}
          </div>
          <label>
            {t.tipo}
            <select
              className="ml-2 rounded-lg border border-e-linea bg-e-papel p-2"
              value={tipo}
              onChange={(e) => {
                setTipo(e.target.value);
                setEstado(-1);
              }}
            >
              {[t.todas, ...tipos].map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="my-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {t.estados.map((e, i) => (
            <button
              key={e}
              className={`${panel} text-left aria-pressed:border-erp`}
              aria-pressed={estado === i}
              onClick={() => {
                setEstado(i === estado ? -1 : i);
                if (vista === 2) setVista(0);
              }}
            >
              <i
                className="mr-2 inline-block size-2 rounded-full"
                style={{ background: colores[i] }}
              />
              {e}
              <strong className="block text-2xl">{String(totales[i]).padStart(2, "0")}</strong>
            </button>
          ))}
        </div>
        {estado >= 0 && (
          <button onClick={() => setEstado(-1)} className="mb-4 text-lima">
            {t.quitar} {t.estados[estado]}
          </button>
        )}
        {vista === 0 ? (
          <Resumen {...{ lista, totales, seleccion, cambiar }} />
        ) : vista === 1 ? (
          <Calendario lista={lista} />
        ) : vista === 2 ? (
          <Planes tipo={tipo} />
        ) : (
          <Historial lista={lista} />
        )}
      </div>
    </div>
  );
}
