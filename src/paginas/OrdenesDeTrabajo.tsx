import t, { demo, ordenes, estados } from "../contenido/OrdenesDeTrabajo";
import Icono from "../global/Icono";
import Seccion from "../secciones/Seccion";
import SolicitudDemo from "../secciones/SolicitudDemo";
import CierreLima from "../secciones/CierreLima";
import NavegacionIndustria from "../secciones/industria/NavegacionIndustria";
import { numero } from "../secciones/industria/estilos";
import TableroOrdenes from "../secciones/TableroOrdenes";
import EscenaOrdenesDeTrabajo from "../secciones/escenas/OrdenesDeTrabajo";
import IconoErp, { type TipoIconoErp } from "../secciones/erp/IconoErp";
import { Boton, Estado, Fila, Rotulo, suave, Tabla, Tarjeta } from "../secciones/erp/piezas";
import { tonoOrden } from "../secciones/erp/tonos";
import Ventana from "../secciones/erp/Ventana";
import PortadaActivos from "../secciones/activos/PortadaActivos";
import ControlActivos from "../secciones/activos/ControlActivos";
import PreguntasActivos from "../secciones/activos/PreguntasActivos";
const iconosCiclo: TipoIconoErp[] = ["documento", "llave", "check", "cerrar"];
const nota = "mt-5 text-sm leading-relaxed text-[#54605a]";
const cabecera =
  "mb-4 flex flex-wrap items-center justify-between gap-2 tipo-h3 [&_small]:font-mono [&_small]:text-xs [&_small]:font-normal";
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
          <h3 className="tipo-h3">{t.introduccion.titulo}</h3>
          <p className="tipo-p my-5 text-[#54605a]">{t.introduccion.entrada}</p>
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
            <h3 className="tipo-h3">{nombre}</h3>
            <p className="tipo-p mt-1 text-[#54605a]">{detalle}</p>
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
            <h3 className="tipo-h3 mt-8 mb-3">{f.titulo}</h3>
            <p className="tipo-p text-white/75">{f.entrada}</p>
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
      <Ventana aviso={c.rango}>
        <h3 className="mb-3 text-[17px] font-bold">{c.flujo}</h3>
        <Tarjeta clase="p-4">
          {c.pasos.map(([k, v], i) => (
            <div
              key={k}
              className={`flex gap-4 ${i === 3 ? "border-t border-dashed border-[#94a3b8] pt-5" : "relative pb-6 before:absolute before:top-9 before:bottom-0 before:left-[17px] before:w-0.5 before:bg-e-linea"}`}
            >
              <span
                className={`relative grid size-9 shrink-0 place-items-center rounded-full ${suave[tonoOrden(k)]}`}
              >
                <IconoErp tipo={iconosCiclo[i]} />
              </span>
              <div>
                <Estado tono={tonoOrden(k)}>{k}</Estado>
                <p className="tipo-p-chico mt-1 text-e-tenue">{v}</p>
              </div>
            </div>
          ))}
        </Tarjeta>
      </Ventana>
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
    ),
    elegido = cargas.indexOf(Math.min(...cargas));
  function trabajo(nombre: string) {
    const o = ordenes.find((x) => x.mecanico === nombre && (x.estado === estados[0] || x.estado === estados[1]));
    return o && `${o.id} · ${o.titulo}`;
  }
  return (
    <Seccion {...a} eje id="programacion" disposicion="dos" bajoTitulo={<Pasos pasos={a.pasos} />}>
      <Ventana aviso={a.ejemplo}>
        <h3 className="text-[17px] font-bold">{a.carga}</h3>
        <p className="mb-3 text-[11px] text-e-tenue">{a.orden}</p>
        <p className="mb-2 flex items-center gap-2 rounded-xl border border-e-linea bg-e-papel px-3 py-2.5 text-xs text-e-tenue">
          <IconoErp tipo="lupa" clase="size-3.5" />
          {a.buscar}
        </p>
        <Tarjeta clase="overflow-hidden">
          <div className="grid grid-cols-[1fr_auto] gap-3 bg-e-hondo px-3 py-2 @min-[420px]:grid-cols-[1fr_1fr_84px]">
            {a.columnas.map((c, i) => (
              <Rotulo key={c} clase={i === 1 ? "hidden @min-[420px]:block" : ""}>
                {c}
              </Rotulo>
            ))}
          </div>
          {a.personas.map(([siglas, nombre], i) => (
            <div
              key={nombre}
              className={`grid grid-cols-[1fr_auto] items-center gap-3 border-t border-e-linea px-3 py-3 @min-[420px]:grid-cols-[1fr_1fr_84px] ${i === elegido ? "bg-erp/20" : ""}`}
            >
              <span className="flex items-center gap-2.5 text-sm font-bold">
                <i
                  aria-hidden="true"
                  className={`grid size-4 shrink-0 place-items-center rounded ${i === elegido ? "bg-[#4d7c0f] text-white" : "border border-[#94a3b8]"}`}
                >
                  {i === elegido && <IconoErp tipo="check" clase="size-3" />}
                </i>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-oscuro text-[11px] text-erp">
                  {siglas}
                </span>
                {nombre}
              </span>
              <span className="hidden text-xs text-e-tenue @min-[420px]:block">{trabajo(nombre) ?? a.libre}</span>
              <span className="justify-self-start">
                <Estado tono={cargas[i] > 1 ? "alerta" : cargas[i] ? "info" : "ok"}>
                  {cargas[i]} {cargas[i] === 1 ? a.singular : a.plural}
                </Estado>
              </span>
            </div>
          ))}
        </Tarjeta>
        <div className="mt-3 flex flex-wrap justify-end gap-2">
          <Boton tipo="borde">{a.cancelar}</Boton>
          <Boton>
            {a.asignar} {a.personas[elegido][1]}
          </Boton>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-e-tenue">{a.nota}</p>
      </Ventana>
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
      <Ventana aviso={r.almacen}>
        <h3 className="mb-3 text-[17px] font-bold">{r.titulo2}</h3>
        <Tabla
          etiqueta={r.titulo2}
          columnas={r.columnas}
          ocultas={[0]}
          filas={r.lineas.map(([orden, repuesto, cantidad, estado, falta]) => [
            <b key="o">{orden}</b>,
            repuesto,
            <b key="c">{cantidad}</b>,
            <Estado key="e" tono={falta ? "alerta" : estado === "Pendiente" ? "neutro" : "ok"}>{estado}</Estado>,
          ])}
        />
        <Rotulo clase="mt-4 mb-1.5">{r.completar}</Rotulo>
        <Tarjeta clase="px-3 py-1">
          {r.casos.map(([k, v], i) => (
            <Fila
              key={k}
              icono={i ? "alerta" : "check"}
              tono={i ? "alerta" : "ok"}
              titulo={<span className="text-sm">{k}</span>}
              nota={<span className="text-xs">{v}</span>}
              clase="py-3"
            />
          ))}
        </Tarjeta>
      </Ventana>
    </Seccion>
  );
}
function Costos() {
  const c = t.costos,
    colores = ["#badc1e", "#60a5fa", "#94a3b8"];
  return (
    <Seccion
      {...c}
      eje
      id="indicadores"
      tono="claro"
      disposicion="dos"
      bajoTitulo={<p className={nota}>{c.detalle}</p>}
    >
      <Ventana tema="oscuro" aviso={c.ejemplo}>
        <h3 className="mb-3 text-[17px] font-bold">{c.resumen}</h3>
        <div className="grid items-center gap-5 @min-[440px]:grid-cols-[38%_1fr]">
          <div
            className="mx-auto my-2 aspect-square w-full max-w-44 rounded-full p-3.5"
            style={{
              background: `conic-gradient(${colores[0]} 0 28.235%,${colores[1]} 28.235% 69.412%,${colores[2]} 69.412%)`,
            }}
          >
            <div className="grid size-full place-content-center rounded-full bg-e-fondo text-center text-[10px] font-bold tracking-[.06em] text-e-tenue">
              {c.total}
              <b className="mt-1 text-2xl tracking-tight text-white">{c.importe}</b>
            </div>
          </div>
          <Tarjeta clase="px-3 py-1">
            {c.partidas.map(([k, v], i) => (
              <p
                key={k}
                className="tipo-p-chico flex items-center gap-2 border-e-linea py-3 not-last:border-b"
              >
                <i className="size-2.5 shrink-0 rounded-[3px]" style={{ background: colores[i] }} />
                {k}
                <b className="ml-auto whitespace-nowrap">{v}</b>
              </p>
            ))}
          </Tarjeta>
        </div>
      </Ventana>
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
        <p className="tipo-p-chico mt-4 text-white/70">{p.nota}</p>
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
        formulario={<SolicitudDemo textos={demo} />}
      />
    </div>
  );
}
