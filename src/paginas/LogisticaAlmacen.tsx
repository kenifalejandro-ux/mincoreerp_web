import { useState, type ReactNode } from "react";
import t, { contenido as datos, panelAlmacen, visionAlmacen } from "../contenido/LogisticaAlmacen";
import Icono from "../global/Icono";
import Hero from "../secciones/Hero";
import PortadaCampoEcosistema from "../secciones/escenas/PortadaCampoEcosistema";
import FranjaCampoEcosistema from "../secciones/FranjaCampoEcosistema";
import NavegacionAlmacen from "../secciones/almacen/NavegacionAlmacen";
import DemoAlmacen from "../secciones/almacen/DemoAlmacen";
import EtapaAlmacen from "../secciones/almacen/EtapaAlmacen";
import TramoAlmacen, { ancho, marco, mono, nota, numero } from "../secciones/almacen/TramoAlmacen";
const fila = "grid grid-cols-[26px_minmax(0,1fr)] gap-3 border-b border-[var(--al-linea)] py-4";
const indice = `${mono} pt-0.5 text-(--al-acento)`;
function Portada() {
  return (
    <div id="inicio">
      <Hero
        {...t.hero}
        variante="producto"
        visual={<PortadaCampoEcosistema {...t.portada} panel={panelAlmacen} />}
        nota={t.notaPortada}
        acciones={
          <>
            <a
              href="#etapa-1"
              className="flex min-h-10 items-center gap-4 rounded-full bg-lima py-1 pr-1 pl-4 font-bold text-oscuro"
            >
              {t.explorar}
              <Icono tipo="derecha" clase="size-8 rounded-full bg-white p-2" />
            </a>
            <a
              href="#contacto"
              className="flex min-h-10 items-center gap-2 rounded-full border border-white/25 px-4 text-sm font-bold"
            >
              {t.demo}
              <Icono tipo="diagonal" />
            </a>
          </>
        }
      />
    </div>
  );
}
function Marca({ children }: { children: ReactNode }) {
  return (
    <span
      className={`${mono} inline-block rounded-full bg-(--al-nota) px-2.5 py-1 text-(--al-acento)`}
    >
      {children}
    </span>
  );
}
function Caso({
  oscuro,
  elegir,
}: {
  oscuro: boolean;
  elegir: (i: number, focus?: boolean) => void;
}) {
  const c = datos.caso;
  return (
    <TramoAlmacen id="proposito" datos={c} oscuro={oscuro}>
      <article className={`${marco} p-5 sm:p-7`}>
        <p className={`${mono} text-(--al-acento)`}>{c.ejemplo}</p>
        <h3 className="my-3 text-2xl font-bold tracking-tight">{c.pregunta}</h3>
        <p className="mb-4 text-sm text-(--al-muted)">{c.detalle}</p>
        <ol className="border-t border-[var(--al-linea)]">
          {c.pasos.map((s, i) => (
            <li key={s.titulo} className={`${fila} sm:grid-cols-[26px_minmax(0,1fr)_auto]`}>
              <span className={indice}>{numero(i)}</span>
              <div>
                <h4 className="font-bold">{s.titulo}</h4>
                <p className="mt-1 text-sm text-(--al-muted)">{s.descripcion}</p>
              </div>
              <a
                className="col-start-2 flex items-center gap-1 self-start justify-self-start rounded border border-[var(--al-linea)] px-2 py-1 text-xs font-bold hover:underline sm:col-start-auto"
                href="#etapa-1"
                onClick={(e) => {
                  if (!e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
                    elegir(s.tab);
                    requestAnimationFrame(() =>
                      document
                        .getElementById(`tab-${datos.etapa.tabs[s.tab].id}`)
                        ?.focus({ preventScroll: true }),
                    );
                  }
                }}
              >
                {s.enlace}
                <Icono tipo="diagonal" clase="size-3" />
              </a>
            </li>
          ))}
        </ol>
        <p className={nota}>
          <strong>{c.nota[0]}</strong> {c.nota[1]}
        </p>
      </article>
    </TramoAlmacen>
  );
}
function Principios({ oscuro }: { oscuro: boolean }) {
  const p = datos.principios;
  return (
    <TramoAlmacen id="principios" datos={p} oscuro={oscuro}>
      <ol className="border-t border-[var(--al-linea)]">
        {p.reglas.map((r, i) => (
          <li key={r.regla[0]} className={`${fila} lg:grid-cols-[26px_minmax(0,1fr)_auto]`}>
            <span className={indice}>{numero(i)}</span>
            <p className="text-sm leading-relaxed">
              <strong>{r.regla[0]}</strong> {r.regla.slice(1).join(" ")}
            </p>
            <div className="col-start-2 lg:col-start-auto">
              <Marca>{r.estado}</Marca>
            </div>
          </li>
        ))}
      </ol>
    </TramoAlmacen>
  );
}
function Siguientes({ oscuro }: { oscuro: boolean }) {
  const d = datos.siguientes;
  return (
    <TramoAlmacen id="siguientes" datos={d} oscuro={oscuro} alterno>
      <div className="grid gap-3 sm:grid-cols-2">
        {d.capacidades.map((c) => (
          <article key={c.titulo} className={`${marco} p-4`}>
            <Marca>{c.estado}</Marca>
            <h3 className="mt-3 font-bold">{c.titulo}</h3>
            <p className="mt-1 text-sm text-(--al-muted)">{c.descripcion}</p>
          </article>
        ))}
      </div>
    </TramoAlmacen>
  );
}
function Conexiones({ oscuro }: { oscuro: boolean }) {
  const d = datos.conexiones;
  return (
    <TramoAlmacen id="conexiones" datos={d} oscuro={oscuro}>
      <ol className="border-t border-[var(--al-linea)]">
        {d.modulos.map((m, i) => (
          <li key={m.titulo} className={fila}>
            <span className={indice}>{numero(i)}</span>
            <div>
              <h3 className="font-bold">{m.titulo}</h3>
              <p className="my-1 text-sm text-(--al-muted)">{m.descripcion}</p>
              {m.estado && <Marca>{m.estado}</Marca>}
            </div>
          </li>
        ))}
      </ol>
    </TramoAlmacen>
  );
}
function Perfiles({ oscuro }: { oscuro: boolean }) {
  const p = datos.perfiles;
  return (
    <TramoAlmacen id="perfiles" datos={p} oscuro={oscuro}>
      <h3 className={`${mono} mb-3`}>{p.tituloLista}</h3>
      <ol className="border-t border-[var(--al-linea)]">
        {p.roles.map((r, i) => (
          <li key={r.titulo} className={fila}>
            <span className={indice}>{numero(i)}</span>
            <div>
              <strong>{r.titulo}</strong>
              <p className="mt-1 text-sm text-(--al-muted)">{r.descripcion}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className={nota}>
        <strong>{p.nota[0]}</strong> {p.nota[1]}
      </p>
    </TramoAlmacen>
  );
}
function Alertas({ oscuro }: { oscuro: boolean }) {
  const d = datos.alertas;
  return (
    <TramoAlmacen id="alertas" datos={d} oscuro={oscuro} alterno>
      <ol className="border-t border-[var(--al-linea)]">
        {d.lista.map((a, i) => (
          <li
            key={a.titulo}
            className={`${fila} lg:grid-cols-[26px_minmax(0,1fr)_minmax(0,1.2fr)]`}
          >
            <span className={indice}>{numero(i)}</span>
            <h3 className="font-bold">{a.titulo}</h3>
            <p className="col-start-2 text-sm text-(--al-muted) lg:col-start-auto">
              {a.descripcion}
            </p>
            <div className="col-start-2">
              <Marca>{a.estado}</Marca>
            </div>
          </li>
        ))}
      </ol>
    </TramoAlmacen>
  );
}
function ListaAbierta({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <details open className="group border-t border-[var(--al-linea)]">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-3 font-bold">
        {titulo}
        <Icono tipo="abajo" clase="size-4 shrink-0 group-open:rotate-180" />
      </summary>
      {children}
    </details>
  );
}
function Datos({ oscuro }: { oscuro: boolean }) {
  const d = datos.datos;
  return (
    <TramoAlmacen id="datos" datos={d} oscuro={oscuro}>
      <ListaAbierta titulo={d.lista}>
        <ol>
          {d.entidades.map((a, i) => (
            <li
              key={a.titulo}
              className={`${fila} lg:grid-cols-[26px_minmax(0,1fr)_minmax(0,1.2fr)]`}
            >
              <span className={indice}>{numero(i)}</span>
              <h3 className="font-bold">{a.titulo}</h3>
              <p className="col-start-2 text-sm text-(--al-muted) lg:col-start-auto">
                {a.descripcion}
              </p>
            </li>
          ))}
        </ol>
      </ListaAbierta>
    </TramoAlmacen>
  );
}
function Confirmar({ oscuro }: { oscuro: boolean }) {
  const d = datos.confirmar;
  return (
    <TramoAlmacen id="por-confirmar" datos={d} oscuro={oscuro} alterno>
      <ListaAbierta titulo={d.lista}>
        <ol>
          {d.preguntas.map((p, i) => (
            <li key={p} className={fila}>
              <span className={indice}>{numero(i)}</span>
              <p className="text-sm font-semibold">{p}</p>
            </li>
          ))}
        </ol>
      </ListaAbierta>
    </TramoAlmacen>
  );
}
function Implementacion({ oscuro }: { oscuro: boolean }) {
  const d = datos.implementacion;
  return (
    <TramoAlmacen id="construccion" datos={d} oscuro={oscuro}>
      <ListaAbierta titulo={d.lista}>
        <ol>
          {d.pasos.map((a, i) => (
            <li key={a.titulo} className={fila}>
              <span className={indice}>{numero(i)}</span>
              <div>
                <h3 className="font-bold">{a.titulo}</h3>
                <p className="mt-1 text-sm text-(--al-muted)">{a.descripcion}</p>
              </div>
            </li>
          ))}
        </ol>
      </ListaAbierta>
    </TramoAlmacen>
  );
}
function Preguntas({ oscuro }: { oscuro: boolean }) {
  const d = t.faq;
  return (
    <TramoAlmacen id="faq" datos={{ ...d, titulo: [d.titulo] }} oscuro={oscuro}>
      <div className={`${marco} divide-y divide-[var(--al-linea)] px-4 sm:px-6`}>
        {d.preguntas.map((p) => (
          <details open key={p.pregunta} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 font-bold">
              {p.pregunta}
              <Icono tipo="mas" clase="size-4 shrink-0 group-open:rotate-45" />
            </summary>
            <p className="pb-5 text-sm text-(--al-muted)">{p.respuesta}</p>
          </details>
        ))}
      </div>
    </TramoAlmacen>
  );
}
function Contacto() {
  const c = t.cierre;
  return (
    <section id="contacto" className="scroll-mt-36 bg-(--al-contacto) py-[clamp(52px,7vw,96px)]">
      <div className={`${ancho} grid items-end gap-7 md:grid-cols-[minmax(0,1fr)_auto]`}>
        <div>
          <p className={`${mono} text-(--al-acento)`}>{c.etiqueta}</p>
          <h2 className="mt-4 max-w-[23ch] text-[clamp(35px,4.4vw,66px)] leading-none font-semibold tracking-[-.06em]">
            {c.titulo}
          </h2>
          <p className="mt-4 max-w-[64ch] text-(--al-muted)">{c.entrada}</p>
        </div>
        <a
          href={c.acciones[0].url}
          className="flex w-fit items-center gap-3 rounded-full bg-oscuro py-1.5 pr-1.5 pl-4 text-sm font-bold text-white"
        >
          {c.acciones[0].texto}
          <Icono tipo="derecha" clase="size-8 rounded-full bg-lima p-2 text-oscuro" />
        </a>
      </div>
    </section>
  );
}
export default function LogisticaAlmacen() {
  const [oscuro, setOscuro] = useState(false),
    [activo, setActivo] = useState(0);
  function elegir(i: number, focus = false) {
    setActivo(i);
    if (focus)
      document.getElementById("tab-" + datos.etapa.tabs[i].id)?.focus({ preventScroll: true });
  }
  return (
    <div
      data-tema={oscuro ? "oscuro" : "claro"}
      className="text-(--al-texto) [--al-acento:#526442] [--al-contacto:#e8ede2] [--al-linea:#d6ddd4] [--al-muted:#526159] [--al-nota:#e9eee3] [--al-panel:#fff] [--al-papel:#fbfcf9] [--al-stone:#f1f4ed] [--al-texto:#152220] data-[tema=oscuro]:[--al-acento:#cad699] data-[tema=oscuro]:[--al-contacto:#26372c] data-[tema=oscuro]:[--al-linea:#344749] data-[tema=oscuro]:[--al-muted:#b1beb6] data-[tema=oscuro]:[--al-nota:#1e3032] data-[tema=oscuro]:[--al-panel:#122124] data-[tema=oscuro]:[--al-papel:#101b1d] data-[tema=oscuro]:[--al-stone:#172426] data-[tema=oscuro]:[--al-texto:#edf2ec]"
    >
      <Portada />
      <NavegacionAlmacen oscuro={oscuro} cambiar={() => setOscuro((v) => !v)} />
      <FranjaCampoEcosistema puntos={visionAlmacen} temaAlmacen />
      <Caso oscuro={oscuro} elegir={elegir} />
      <DemoAlmacen oscuro={oscuro} />
      <Principios oscuro={oscuro} />
      <EtapaAlmacen activo={activo} elegir={elegir} />
      <Siguientes oscuro={oscuro} />
      <Conexiones oscuro={oscuro} />
      <Perfiles oscuro={oscuro} />
      <Alertas oscuro={oscuro} />
      <Datos oscuro={oscuro} />
      <Confirmar oscuro={oscuro} />
      <Implementacion oscuro={oscuro} />
      <Preguntas oscuro={oscuro} />
      <Contacto />
    </div>
  );
}
