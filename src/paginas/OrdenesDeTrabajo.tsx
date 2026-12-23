import t, { demo, ordenes, estados } from "../contenido/OrdenesDeTrabajo";
import Icono from "../global/Icono";
import Seccion from "../secciones/Seccion";
import SolicitudDemo from "../secciones/SolicitudDemo";
import CierreLima from "../secciones/CierreLima";
import NavegacionIndustria from "../secciones/industria/NavegacionIndustria";
import { numero } from "../secciones/industria/estilos";
import TableroOrdenes from "../secciones/TableroOrdenes";
import EscenaOrdenesDeTrabajo from "../secciones/escenas/OrdenesDeTrabajo";
import PortadaActivos from "../secciones/activos/PortadaActivos";
import ControlActivos from "../secciones/activos/ControlActivos";
import PreguntasActivos from "../secciones/activos/PreguntasActivos";
const papel = "rounded-xl border border-black/15 bg-white p-5 sm:p-8";
const nota = "mt-5 text-sm leading-relaxed text-[#54605a]";
const cabecera =
  "mb-4 flex flex-wrap items-center justify-between gap-2 text-lg font-bold [&_small]:font-mono [&_small]:text-xs [&_small]:font-normal";
function Introduccion() {
  return (
    <>
      <Seccion
        id="overview"
        etiqueta={t.introduccion.etiqueta}
        titulo={t.intro}
        eje
        disposicion="dos"
      >
        <div>
          <h3 className="text-2xl font-bold tracking-tight">{t.introduccion.titulo}</h3>
          <p className="my-5 text-lg text-[#54605a]">{t.introduccion.entrada}</p>
          <a href="#tablero" className="inline-flex items-center gap-3 border-b font-bold">
            {t.control.accion}
            <Icono tipo="derecha" />
          </a>
        </div>
      </Seccion>
      <ControlActivos datos={t.control} />
    </>
  );
}
function Pasos({ pasos }: { pasos: string[][] }) {
  return (
    <ol className="mt-6 divide-y divide-black/15 border-t border-black/15">
      {pasos.map(([nombre, detalle], i) => (
        <li key={nombre} className="flex gap-4 py-5">
          <span className="font-mono text-sm">{numero(i)}</span>
          <div>
            <h3 className="text-xl font-bold tracking-tight">{nombre}</h3>
            <p className="mt-1 text-[#54605a]">{detalle}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
function Beneficios() {
  const b = t.beneficios;
  return (
    <Seccion {...b} tono="claro" eje disposicion="dos" bajoTitulo={<Pasos pasos={b.puntos} />}>
      <figure className="relative h-full">
        <img
          src="/maqueta/3576e13b36-ot-taller.webp"
          alt={b.alt}
          className="size-full rounded-xl object-cover min-[801px]:absolute"
        />
        <figcaption className="absolute inset-x-0 bottom-0 rounded-b-xl bg-linear-to-t from-black/90 p-6 pt-18 font-mono text-xs text-white uppercase">
          {b.foto}
          <strong className="mt-2 block font-sans text-2xl tracking-tight normal-case">
            {b.pie}
          </strong>
        </figcaption>
      </figure>
    </Seccion>
  );
}
function Especificaciones({ filas }: { filas: string[][] }) {
  return (
    <dl className="divide-y divide-current/15 border-y border-current/15">
      {filas.map(([k, v]) => (
        <div key={k} className="grid gap-2 py-4 text-[15px] sm:grid-cols-[minmax(120px,1fr)_2fr]">
          <dt className="font-bold">{k}</dt>
          <dd className="opacity-80">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
function Datos() {
  return (
    <Seccion
      id="datos-ot"
      {...t.datos}
      eje
      disposicion="dos"
      bajoTitulo={<p className={nota}>{t.datos.ejemplo}</p>}
    >
      <Especificaciones filas={t.datos.campos} />
    </Seccion>
  );
}
function Origen() {
  const o = t.origen,
    iconos = ["documento", "calidad", "herramienta"] as const;
  return (
    <Seccion {...o} id="niveles" tono="oscuro">
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {o.formas.map((f, i) => (
          <article
            id={i === 2 ? "planes" : undefined}
            key={f.titulo}
            className="scroll-mt-40 rounded-xl border border-white/15 bg-white/5 p-6"
          >
            <div className="flex items-center justify-between font-mono text-xs text-lima">
              {f.etiqueta}
              <Icono tipo={iconos[i]} clase="size-7" />
            </div>
            <h3 className="mt-8 mb-3 text-2xl font-bold tracking-tight">{f.titulo}</h3>
            <p className="text-white/75">{f.entrada}</p>
          </article>
        ))}
      </div>
      <aside className="mt-6 border-l-2 border-lima pl-5 text-sm leading-relaxed text-white/80">
        {o.aviso}
      </aside>
    </Seccion>
  );
}
function Ciclo() {
  const c = t.ciclo;
  return (
    <Seccion {...c} id="calculo" eje tono="claro" disposicion="dos">
      <div className={papel}>
        <h3 className={cabecera}>
          {c.flujo}
          <small>{c.rango}</small>
        </h3>
        {c.pasos.map(([k, v], i) => (
          <div
            key={k}
            className={`flex gap-4 ${i === 3 ? "border-t border-dashed border-black/25 pt-5" : "pb-6"}`}
          >
            <span
              className={`relative grid size-9 shrink-0 place-items-center rounded-full font-mono text-xs ${i === 3 ? "bg-black/10" : "bg-lima"}`}
            >
              {numero(i)}
            </span>
            <div>
              <b>{k}</b>
              <p className="text-sm text-[#54605a]">{v}</p>
            </div>
          </div>
        ))}
      </div>
    </Seccion>
  );
}
function Asignacion() {
  const a = t.asignacion,
    cargas = a.personas.map(
      ([, nombre]) =>
        ordenes.filter(
          (o) => o.mecanico === nombre && (o.estado === estados[0] || o.estado === estados[1]),
        ).length,
    );
  return (
    <Seccion {...a} eje id="programacion" disposicion="dos" bajoTitulo={<Pasos pasos={a.pasos} />}>
      <div className={papel}>
        <h3 className={cabecera}>
          {a.carga}
          <small>{a.ejemplo}</small>
        </h3>
        {a.personas.map(([siglas, nombre], i) => (
          <div key={nombre} className="border-t border-black/15 py-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="grid size-9 place-items-center rounded-full bg-oscuro text-xs text-lima">
                {siglas}
              </span>
              <b>{nombre}</b>
              <span className="ml-auto text-sm">
                {cargas[i]} {cargas[i] === 1 ? a.singular : a.plural}
              </span>
            </div>
            <div className="mt-3 h-2 bg-black/10">
              <div
                className="h-full bg-[#99b400]"
                style={{ width: (100 * cargas[i]) / Math.max(1, ...cargas) + "%" }}
              />
            </div>
          </div>
        ))}
        <p className={nota}>{a.nota}</p>
      </div>
    </Seccion>
  );
}
function Repuestos() {
  const r = t.repuestos;
  return (
    <Seccion
      {...r}
      eje
      id="repuestos"
      tono="claro"
      disposicion="dos"
      bajoTitulo={<p className={nota}>{r.detalle}</p>}
    >
      <div className={papel}>
        <h3 className={cabecera}>
          {r.completar}
          <small>{r.almacen}</small>
        </h3>
        {r.casos.map(([k, v], i) => (
          <div key={k} className="flex gap-4 border-t border-black/15 py-5">
            <Icono
              tipo={i ? "menos" : "calidad"}
              clase={`size-8 shrink-0 rounded-full p-2 ${i ? "bg-orange-200" : "bg-lima"}`}
            />
            <div>
              <b>{k}</b>
              <p className="text-[#54605a]">{v}</p>
            </div>
          </div>
        ))}
      </div>
    </Seccion>
  );
}
function Costos() {
  const c = t.costos,
    colores = ["#ddf500", "#a8b990", "#d0d9d2"];
  return (
    <Seccion
      {...c}
      eje
      id="indicadores"
      tono="claro"
      disposicion="dos"
      bajoTitulo={<p className={nota}>{c.detalle}</p>}
    >
      <div className="rounded-xl bg-oscuro p-6 text-white">
        <h3 className={cabecera}>
          {c.resumen}
          <small>{c.ejemplo}</small>
        </h3>
        <div className="grid items-center gap-5 lg:grid-cols-[37%_1fr]">
          <div
            className="mx-auto my-6 aspect-square w-full max-w-48 rounded-full p-3"
            style={{
              background: `conic-gradient(${colores[0]} 0 28.235%,${colores[1]} 28.235% 69.412%,${colores[2]} 69.412%)`,
            }}
          >
            <div className="grid size-full place-content-center rounded-full bg-oscuro text-center font-mono text-xs">
              {c.total}
              <b className="mt-1 text-2xl">{c.importe}</b>
            </div>
          </div>
          <div>
            {c.partidas.map(([k, v], i) => (
              <p key={k} className="flex items-center gap-2 border-t border-white/15 py-3 text-sm">
                <i className="size-2 shrink-0 rounded-full" style={{ background: colores[i] }} />
                {k}
                <b className="ml-auto whitespace-nowrap">{v}</b>
              </p>
            ))}
          </div>
        </div>
      </div>
    </Seccion>
  );
}
function Permisos() {
  const p = t.permisos;
  return (
    <Seccion
      {...p}
      id="reglas"
      tono="oscuro"
      eje
      disposicion="dos"
      bajoTitulo={
        <aside className="mt-6 border-l-2 border-lima pl-5">
          <b className="mb-3 block text-lima">{p.flujo[0]}</b>
          {p.flujo[1]}
        </aside>
      }
    >
      <div>
        <h3 className={cabecera}>{p.roles}</h3>
        <Especificaciones filas={p.lista} />
        <p className="mt-4 text-sm text-white/70">{p.nota}</p>
      </div>
    </Seccion>
  );
}
function Campo() {
  const c = t.campo;
  return (
    <Seccion
      {...c}
      id="integraciones"
      eje
      disposicion="dos"
      bajoTitulo={
        <p className={nota}>
          <b>{c.conexion[0]}</b> {c.conexion[1]}
        </p>
      }
    >
      <div>
        <h3 className={cabecera}>{c.modulos}</h3>
        <Especificaciones filas={c.lista} />
      </div>
    </Seccion>
  );
}
export default function OrdenesDeTrabajo() {
  return (
    <div className="border-t-[90px] border-oscuro xl:border-t-[128px] [&_section]:scroll-mt-40 lg:[&_section]:scroll-mt-24">
      <PortadaActivos datos={t} ordenes>
        <EscenaOrdenesDeTrabajo />
      </PortadaActivos>
      <NavegacionIndustria datos={t.navegacion} inicio="#overview" />
      <Introduccion />
      <Beneficios />
      <Datos />
      <Origen />
      <Ciclo />
      <TableroOrdenes />
      <Asignacion />
      <Repuestos />
      <Costos />
      <Permisos />
      <Campo />
      <PreguntasActivos datos={t.faq} />
      <CierreLima
        {...t.cierre}
        id="contacto"
        eje
        formulario={<SolicitudDemo textos={demo} validar />}
      />
    </div>
  );
}
