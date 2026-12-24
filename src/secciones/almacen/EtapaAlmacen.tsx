import type { ReactNode } from "react";
import { contenido as t } from "../../contenido/LogisticaAlmacen";
import { ancho, EncabezadoAlmacen, marco, mono, nota, numero } from "./TramoAlmacen";
type Grupo = { titulo: string; filas: { numero: string; titulo: string; descripcion?: string }[] };
function Grupos({ grupos }: { grupos: Grupo[] }) {
  return (
    <div className={`grid gap-7 ${grupos.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
      {grupos.map((g) => (
        <div key={g.titulo}>
          <h4 className="mb-3 text-lg font-bold">{g.titulo}</h4>
          <ol>
            {g.filas.map((f) => (
              <li
                key={f.numero}
                className="grid grid-cols-[22px_minmax(0,1fr)] gap-3 border-t border-[var(--al-linea)] py-3"
              >
                <span className={`${mono} text-(--al-acento)`}>{f.numero}</span>
                <div>
                  <b className="text-sm">{f.titulo}</b>
                  {f.descripcion && (
                    <p className="tipo-p-chico mt-1 text-(--al-muted)">{f.descripcion}</p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
function Panel({
  indice,
  activo,
  datos,
  children,
}: {
  indice: number;
  activo: number;
  datos: { titulo: string; entrada: string };
  children: ReactNode;
}) {
  const id = t.etapa.tabs[indice].id;
  return (
    <section
      className={`${marco} mt-4 p-[clamp(16px,3vw,38px)]`}
      role="tabpanel"
      id={"panel-" + id}
      aria-labelledby={"tab-" + id}
      hidden={activo !== indice}
    >
      <header className="mb-6 flex flex-wrap items-start justify-between gap-3 border-b border-[var(--al-linea)] pb-5">
        <div>
          <h3 className="tipo-h3">{datos.titulo}</h3>
          <p className="tipo-p-chico mt-2 max-w-[75ch] text-(--al-muted)">{datos.entrada}</p>
        </div>
        <span className={`${mono} rounded bg-(--al-nota) px-2 py-1 text-(--al-acento)`}>
          {t.etapa.estado}
        </span>
      </header>
      {children}
    </section>
  );
}
function Importacion() {
  const c = t.catalogo;
  return (
    <>
      <aside className={nota}>
        <h4 className="mb-2 font-bold">{c.codigo}</h4>
        {c.regla}
      </aside>
      <h4 className="mt-6 font-bold">{c.importar}</h4>
      <ol className="mt-4 grid border-y border-[var(--al-linea)] sm:grid-cols-4">
        {c.pasos.map(([titulo, desc], i) => (
          <li
            key={titulo}
            className="border-b border-[var(--al-linea)] p-3 sm:border-r sm:border-b-0"
          >
            <span className={`${mono} text-(--al-acento)`}>{numero(i)}</span>
            <strong className="mt-2 block">{titulo}</strong>
            {desc && <p className="tipo-p-chico text-(--al-muted)">{desc}</p>}
          </li>
        ))}
      </ol>
      <p className="tipo-p-chico mt-4 text-(--al-muted)">{c.nota}</p>
    </>
  );
}
function Operaciones() {
  const c = t.movimientos;
  return (
    <>
      <h4 className="mb-3 font-bold">{c.tipos}</h4>
      <table className="w-full table-fixed text-left text-xs sm:text-sm">
        <thead className="bg-(--al-stone)">
          <tr>
            {c.columnas.map((x) => (
              <th key={x} className="p-2 first:w-[22%]">
                {x}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {c.operaciones.map((r) => (
            <tr key={r[0]} className="border-b border-[var(--al-linea)]">
              {r.map((v, i) =>
                i === 0 ? (
                  <th scope="row" key={v} className="p-2">
                    {v}
                  </th>
                ) : (
                  <td className="p-2" key={v}>
                    {v}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="tipo-p-chico mt-3 mb-7 text-(--al-muted)">{c.nota}</p>
    </>
  );
}
export default function EtapaAlmacen({
  activo,
  elegir,
}: {
  activo: number;
  elegir: (i: number, focus?: boolean) => void;
}) {
  return (
    <section id="etapa-1" className="scroll-mt-36 bg-(--al-stone) py-[clamp(52px,7vw,100px)]">
      <div className={ancho}>
        <div className="mb-7 grid items-end gap-5 md:grid-cols-2">
          <div>
            <EncabezadoAlmacen datos={{ etiqueta: t.etapa.etiqueta, titulo: t.etapa.titulo }} />
            <div className="mt-4 flex flex-wrap gap-2">
              {t.etapa.insignias.map((x, i) => (
                <span
                  key={x}
                  className={`${mono} rounded px-2 py-1 ${i === 1 ? "bg-lima text-oscuro" : "bg-(--al-nota) text-(--al-acento)"}`}
                >
                  {x}
                </span>
              ))}
            </div>
          </div>
          <p className="tipo-p max-w-[58ch] text-(--al-muted)">{t.etapa.entrada}</p>
        </div>
        <div
          role="tablist"
          aria-label={t.etapa.nombrePestanas}
          className="flex flex-wrap gap-1 rounded-md border border-[var(--al-linea)] bg-(--al-nota) p-1.5"
        >
          {t.etapa.tabs.map(({ id, nombre }, i) => (
            <button
              type="button"
              role="tab"
              key={id}
              id={"tab-" + id}
              tabIndex={i === activo ? 0 : -1}
              aria-selected={i === activo}
              aria-controls={"panel-" + id}
              onClick={() => elegir(i)}
              onKeyDown={(e) => {
                const n = t.etapa.tabs.length;
                const siguiente =
                  e.key === "ArrowRight"
                    ? (i + 1) % n
                    : e.key === "ArrowLeft"
                      ? (i + n - 1) % n
                      : e.key === "Home"
                        ? 0
                        : e.key === "End"
                          ? n - 1
                          : -1;
                if (siguiente >= 0) {
                  e.preventDefault();
                  elegir(siguiente, true);
                }
              }}
              className="min-h-10 cursor-pointer rounded border border-transparent px-2.5 text-sm font-bold aria-selected:border-[var(--al-linea)] aria-selected:bg-(--al-panel)"
            >
              {nombre}
            </button>
          ))}
        </div>
        <Panel indice={0} activo={activo} datos={t.resumen}>
          <Grupos grupos={t.resumen.grupos} />
          <p className={nota}>{t.resumen.nota}</p>
        </Panel>
        <Panel indice={1} activo={activo} datos={t.catalogo}>
          <Grupos grupos={t.catalogo.grupos} />
          <Importacion />
        </Panel>
        <Panel indice={2} activo={activo} datos={t.existencias}>
          <Grupos grupos={t.existencias.grupos} />
        </Panel>
        <Panel indice={3} activo={activo} datos={t.movimientos}>
          <Operaciones />
          <Grupos grupos={t.movimientos.grupos} />
        </Panel>
        <Panel indice={4} activo={activo} datos={t.kardex}>
          <Grupos grupos={t.kardex.grupos} />
        </Panel>
        <Panel indice={5} activo={activo} datos={t.configuracion}>
          <Grupos grupos={t.configuracion.grupos} />
        </Panel>
      </div>
    </section>
  );
}
