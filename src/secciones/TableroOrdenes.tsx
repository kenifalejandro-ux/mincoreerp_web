import { useRef, useState } from "react";
import {
  estados,
  ordenes,
  tablero as t,
  detalle as d,
  type Orden,
} from "../contenido/OrdenesDeTrabajo";
import Icono from "../global/Icono";
import Seccion from "./Seccion";
import { Estado } from "./erp/piezas";
import { coloresOrden as colores, tonoOrden } from "./erp/tonos";
import { logoMincore } from "./erp/Ventana";
const equipos = [...new Set(ordenes.map((o) => o.equipo))],
  asignados = [...new Set(ordenes.map((o) => o.mecanico ?? t.sinAsignar))];
const lima = { timeZone: "America/Lima" },
  mes = new Intl.DateTimeFormat("es-PE", { ...lima, year: "numeric", month: "long" }),
  fecha = new Intl.DateTimeFormat("es-PE", { ...lima, dateStyle: "medium" });
const abiertas = ordenes.filter((o) => o.estado === estados[0] || o.estado === estados[1]);
function Contadores() {
  const totales = [
    abiertas.length,
    abiertas.filter((o) => o.prioridad === d.urgente).length,
    ordenes.filter(
      (o) => o.estado === estados[2] && o.fecha && mes.format(o.fecha) === mes.format(new Date())
    ).length,
  ];
  return (
    <dl className="my-6 grid gap-3 sm:grid-cols-3">
      {t.contadores.map((c, i) => (
        <div key={c} className="rounded-xl border border-e-linea bg-e-papel p-4">
          <dt className="text-sm">{c}</dt>
          <dd className="mt-1 text-3xl font-bold tabular-nums">
            {String(totales[i]).padStart(2, "0")}
          </dd>
        </div>
      ))}
    </dl>
  );
}
function GraficoEstados({
  grupo,
  estado,
  elegir,
}: {
  grupo: Orden[];
  estado: string;
  elegir: (e: string) => void;
}) {
  const totales = estados.map((e) => grupo.filter((o) => o.estado === e).length);
  return (
    <figure className="my-6">
      <figcaption className="flex flex-wrap justify-between gap-2">
        <b>{d.grafico}</b>
        <span className="text-xs text-white/70">{d.criterio}</span>
      </figcaption>
      <div className="my-4 flex h-3 gap-1 overflow-hidden rounded-full bg-white/10">
        {totales.map(
          (v, i) => v > 0 && <span key={i} style={{ background: colores[i], flexGrow: v }} />
        )}
      </div>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {estados.map((e, i) => (
          <button
            key={e}
            aria-pressed={estado === e}
            onClick={() => elegir(estado === e ? "" : e)}
            className="flex cursor-pointer items-center gap-2 rounded-lg border border-e-linea bg-e-papel p-2 text-xs aria-pressed:border-erp"
          >
            <i className="size-2 rounded-full" style={{ background: colores[i] }} />
            {e}
            <b className="ml-auto">{totales[i]}</b>
          </button>
        ))}
      </div>
    </figure>
  );
}
function DetalleOrden({ orden: o }: { orden: Orden }) {
  const lineas = [
    {
      titulo: `${d.tareas} (${o.tareas.filter((x) => x.completa).length}/${o.tareas.length} ${t.hechas})`,
      lista: o.tareas.map((x) => `${x.texto} · ${x.completa ? d.hecha : d.pendiente}`),
    },
    { titulo: d.horas, lista: [o.horas, o.servicio].filter(Boolean), vacio: d.sinHoras },
    { titulo: d.repuestos, lista: o.repuestos, vacio: d.sinRepuestos },
    { titulo: d.documentos, lista: o.documentos, vacio: d.sinDocumentos },
    { titulo: d.historial, lista: o.historial },
  ];
  return (
    <>
      <p className="font-mono text-xs text-lima uppercase">
        {o.id} / {o.tipo} / {d.ejemplo}
      </p>
      <h3 id="detalle-titulo" className="tipo-h3 my-3">
        {o.titulo}
      </h3>
      <Estado tono={tonoOrden(o.estado)}>{o.estado}</Estado>
      <dl className="mt-5 divide-y divide-white/15 text-sm [&>div]:grid [&>div]:grid-cols-[30%_1fr] [&>div]:gap-2 [&>div]:py-3 [&_dt]:font-bold">
        <div>
          <dt>{t.columnas[1]}</dt>
          <dd>
            {o.equipo}
            {o.noOpera && ` · ${d.noOpera}`}
          </dd>
        </div>
        <div>
          <dt>{t.columnas[3]}</dt>
          <dd>{o.prioridad}</dd>
        </div>
        <div>
          <dt>{t.columnas[4]}</dt>
          <dd>{o.mecanico ?? t.sinAsignar}</dd>
        </div>
        <div>
          <dt>{d.origen}</dt>
          <dd>{o.origen}</dd>
        </div>
        {o.fecha && (
          <div>
            <dt>{d.cierre}</dt>
            <dd>
              {fecha.format(o.fecha)} · {o.cierre}
            </dd>
          </div>
        )}
      </dl>
      {lineas.map((l) => (
        <div key={l.titulo} className="mt-5 text-sm text-white/80">
          <h4 className="mb-2 font-bold text-white">{l.titulo}</h4>
          {l.lista?.length ? (
            <ul className="list-disc pl-5">
              {l.lista.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          ) : (
            <p>{l.vacio}</p>
          )}
        </div>
      ))}
    </>
  );
}
export default function TableroOrdenes() {
  const [filtros, set] = useState(["", "", ""]),
    [orden, setOrden] = useState(ordenes[0]);
  const ref = useRef<HTMLDialogElement>(null),
    estado = useRef<HTMLSelectElement>(null);
  const grupo = ordenes.filter(
      (o) =>
        (!filtros[1] || o.equipo === filtros[1]) &&
        (!filtros[2] || (o.mecanico ?? t.sinAsignar) === filtros[2])
    ),
    visibles = grupo.filter((o) => !filtros[0] || o.estado === filtros[0]);
  function filtrar(i: number, valor: string) {
    set(filtros.map((v, j) => (j === i ? valor : v)));
  }
  return (
    <Seccion
      id="tablero"
      etiqueta={t.etiqueta}
      titulo={t.seccion}
      segundaLinea={t.segundaLinea}
      entrada={t.entrada}
      tono="oscuro"
    >
      <div
        id="ot-board"
        className="erp-oscuro mt-9 overflow-hidden rounded-xl border border-e-linea bg-e-fondo"
      >
        <div className="flex items-center gap-2.5 border-b border-lima px-[clamp(16px,3vw,36px)] py-3">
          <img src={logoMincore} alt="" loading="lazy" className="size-7 object-contain" />
          <p className="text-sm font-bold text-white">{d.marca}</p>
        </div>
        <div className="p-[clamp(16px,3vw,36px)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="tipo-h3">{d.titulo}</h3>
            </div>
            <span className="rounded-full border border-white/20 px-3 py-1 text-xs">{d.datos}</span>
          </div>
          <Contadores />
          <GraficoEstados grupo={grupo} estado={filtros[0]} elegir={(v) => filtrar(0, v)} />
          <div className="grid items-end gap-3 md:grid-cols-4">
            {[estados, equipos, asignados].map((opciones, i) => (
              <label key={i} className="min-w-0 text-sm">
                {t.columnas[[2, 1, 4][i]]}
                <select
                  ref={i === 0 ? estado : undefined}
                  className="mt-2 block w-full rounded-md border border-e-linea bg-e-papel p-2.5"
                  value={filtros[i]}
                  onChange={(e) => filtrar(i, e.target.value)}
                >
                  <option value="">{t.opciones[i]}</option>
                  {opciones.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
            ))}
            <button
              disabled={!filtros.some(Boolean)}
              onClick={() => {
                set(["", "", ""]);
                estado.current?.focus();
              }}
              className="cursor-pointer rounded-md border border-white/30 p-2.5 text-sm disabled:opacity-50"
            >
              {t.limpiar}
            </button>
          </div>
          <p role="status" className="tipo-p-chico my-5 text-white/70">
            {visibles.length} {visibles.length === 1 ? d.singular : d.plural}
          </p>
          <table className="w-full text-left text-sm max-md:block max-md:[&_tbody]:block max-md:[&_td]:flex max-md:[&_td]:justify-between max-md:[&_td]:before:text-white/60 max-md:[&_td]:before:content-[attr(data-label)] max-md:[&_tr]:block [&_td]:py-2 [&_th]:py-4">
            <thead className="bg-e-hondo max-md:sr-only">
              <tr>
                {t.columnas.map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visibles.map((o) => (
                <tr key={o.id} className="border-t border-white/15">
                  <th scope="row">
                    <small className="font-mono text-white/65">{o.id}</small>
                    <button
                      aria-haspopup="dialog"
                      className="flex cursor-pointer items-center gap-2 text-left hover:text-lima"
                      onClick={() => {
                        setOrden(o);
                        ref.current?.showModal();
                        ref.current?.scrollTo(0, 0);
                      }}
                    >
                      {o.titulo}
                      <Icono tipo="diagonal" clase="size-4 shrink-0 text-lima" />
                    </button>
                  </th>
                  <td data-label={t.columnas[1]}>{o.equipo}</td>
                  <td data-label={t.columnas[2]}>
                    <Estado tono={tonoOrden(o.estado)}>{o.estado}</Estado>
                  </td>
                  <td
                    data-label={t.columnas[3]}
                    className={o.prioridad === d.urgente ? "font-bold text-e-mal" : ""}
                  >
                    {o.prioridad}
                  </td>
                  <td data-label={t.columnas[4]}>{o.mecanico ?? t.sinAsignar}</td>
                </tr>
              ))}
              {!visibles.length && (
                <tr>
                  <td colSpan={5}>{t.ninguna}</td>
                </tr>
              )}
            </tbody>
          </table>
          <p className="mt-5 text-xs text-white/70">{t.nota}</p>
        </div>
      </div>
      <dialog
        ref={ref}
        aria-labelledby="detalle-titulo"
        className="erp-oscuro m-auto max-h-[85dvh] w-[min(92vw,620px)] rounded-xl bg-[#192526] p-6 text-white backdrop:bg-oscuro/80"
      >
        <button
          className="float-right cursor-pointer"
          aria-label={t.cerrar}
          onClick={() => ref.current?.close()}
        >
          <Icono tipo="cerrar" />
        </button>
        <DetalleOrden orden={orden} />
      </dialog>
    </Seccion>
  );
}
