import t, { demo } from "../contenido/MantenimientoPreventivo";
import Icono from "../global/Icono";
import Seccion from "../secciones/Seccion";
import SolicitudDemo from "../secciones/SolicitudDemo";
import CierreLima from "../secciones/CierreLima";
import NavegacionIndustria from "../secciones/industria/NavegacionIndustria";
import { numero } from "../secciones/industria/estilos";
import EscenaMantenimientoPreventivo from "../secciones/escenas/MantenimientoPreventivo";
import PortadaActivos from "../secciones/activos/PortadaActivos";
import ControlActivos from "../secciones/activos/ControlActivos";
import MinaPreventivo from "../secciones/activos/MinaPreventivo";
import FlotaPreventivo from "../secciones/activos/FlotaPreventivo";
import IndicadoresPreventivo from "../secciones/activos/IndicadoresPreventivo";
import PreguntasActivos from "../secciones/activos/PreguntasActivos";
const [plan, niveles, programa, partes] = t.bloques;
const nota = "mt-5 border-l-3 border-lima bg-[#f6f8f4] p-4 text-sm leading-relaxed text-[#48534b]";
const pantalla = "border border-black/15 bg-[#f5f7f3] p-5 sm:p-8";
function Introduccion() {
  return (
    <>
      <Seccion
        id="overview"
        etiqueta={t.introduccion.etiqueta}
        titulo={t.introduccion.titulo}
        eje
        disposicion="dos"
      >
        <div>
          <p className="text-2xl font-bold tracking-tight">{t.introduccion.entrada}</p>
          <p className="my-5 text-lg text-[#54605a]">{t.introduccion.notas}</p>
          <a href="#como-funciona" className="inline-flex items-center gap-3 border-b font-bold">
            {t.control.accion}
            <Icono tipo="derecha" />
          </a>
        </div>
      </Seccion>
      <ControlActivos datos={t.control} />
    </>
  );
}
function Beneficios() {
  return (
    <Seccion tono="claro" eje>
      <div className="grid gap-10 md:grid-cols-2 md:gap-24">
        <div>
          {t.beneficios.map((b) => (
            <article className="border-t border-black/15 py-6" key={b.titulo}>
              <p className="font-mono text-xs">{b.etiqueta}</p>
              <h3 className="my-2 text-2xl font-bold tracking-tight">{b.titulo}</h3>
              <p className="text-[#54605a]">{b.entrada}</p>
            </article>
          ))}
        </div>
        <figure className="relative">
          <img
            className="size-full object-cover"
            src="/maqueta/322ed8078a-mantenimiento-excavadora.webp"
            alt={t.altCampo}
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 p-6 pt-16 text-sm text-white">
            {t.campo}
          </figcaption>
        </figure>
      </div>
    </Seccion>
  );
}
function Plan() {
  return (
    <Seccion
      {...plan}
      eje
      disposicion="dos"
      inversa
      bajoTitulo={
        <>
          {plan.tarjetas?.map((p, i) => (
            <div key={p.titulo} className="mt-4 flex gap-4 border-t border-black/15 pt-4">
              <span className="font-mono text-sm">{numero(i)}</span>
              <div>
                <b>{p.titulo}</b>
                <p className="text-sm text-[#54605a]">{p.descripcion}</p>
              </div>
            </div>
          ))}
          <p className={nota}>{t.limite}</p>
        </>
      }
    >
      <figure className="relative h-full">
        <img src={t.foto} alt={t.altPlan} className="size-full object-cover min-[801px]:absolute" />
        <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 p-6 pt-20 text-sm text-white">
          {t.piePlan[0]}
          <b className="block text-2xl">{t.piePlan[1]}</b>
        </figcaption>
      </figure>
    </Seccion>
  );
}
function Niveles() {
  return (
    <Seccion {...niveles} tono="oscuro">
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {niveles.tarjetas?.map((p, i) => (
          <article key={p.titulo} className="rounded-xl border border-white/15 bg-white/5 p-6">
            <div className="flex items-center justify-between font-mono text-xs">
              <strong className="text-4xl text-lima">{p.etiqueta}</strong>
              {t.niveles[i]}
            </div>
            <h3 className="mt-7 mb-3 text-xl font-bold">{p.titulo}</h3>
            <p className="text-white/70">{p.descripcion}</p>
          </article>
        ))}
      </div>
      <p className="mt-7 font-mono text-sm text-lima">{t.secuencia}</p>
    </Seccion>
  );
}
function Calculo() {
  return (
    <Seccion
      {...t.calculo}
      tono="claro"
      id="calculo"
      disposicion="dos"
      eje
      bajoTitulo={
        <>
          {t.calculo.estados.map(([nombre, desc], i) => (
            <p key={nombre} className="mt-4 text-sm">
              <i
                className="mr-2 inline-block size-2 rounded-full"
                style={{ background: ["#ff9288", "#ffc56e", "#a5c222", "#9eaeb0"][i] }}
              />
              <b className="mr-2">{nombre}</b>
              {desc}
            </p>
          ))}
          <p className={nota}>{t.calculo.nota}</p>
        </>
      }
    >
      <EscenaMantenimientoPreventivo />
    </Seccion>
  );
}
function Programacion() {
  const o = t.orden;
  return (
    <Seccion
      {...programa}
      eje
      disposicion="dos"
      bajoTitulo={
        <>
          {t.pasos.map(([paso, detalle], i) => (
            <div key={paso} className="mt-5 flex gap-3">
              <span className="font-mono">{numero(i)}</span>
              <div>
                <b>{paso}</b>
                <p className="mt-1 text-sm text-[#54605a]">{detalle}</p>
              </div>
            </div>
          ))}
          <p className={nota}>{t.condicion}</p>
        </>
      }
    >
      <div>
        <article className={pantalla}>
          <p className="font-mono text-xs text-[#59635d]">{o.titulo[0]}</p>
          <h3 className="my-4 flex flex-wrap items-center justify-between gap-3 text-2xl font-bold">
            {o.titulo[1]}
            <span className="bg-[#e6f2c5] px-2 py-1 text-xs">{o.tipo}</span>
          </h3>
          <div className="grid grid-cols-2 gap-3 border-t border-black/10 pt-4">
            {o.datos.map(([k, v]) => (
              <p key={k} className="grid gap-2 bg-white p-3 text-xs">
                {k}
                <b>{v}</b>
              </p>
            ))}
          </div>
          {o.tareas.map((x) => (
            <p key={x} className="mt-3 flex gap-2 bg-white p-3 text-sm">
              <Icono tipo="calidad" clase="size-5 shrink-0 text-[#6d8b00]" />
              {x}
            </p>
          ))}
          <p className="mt-6 text-xs text-[#59635d]">{o.nota}</p>
        </article>
        <p className={nota}>{o.validaciones}</p>
      </div>
    </Seccion>
  );
}
function Repuestos() {
  const k = t.kit;
  return (
    <Seccion
      {...partes}
      tono="claro"
      eje
      disposicion="dos"
      bajoTitulo={
        <>
          <p className="mt-5 text-[#54605a]">{k.detalle}</p>
          <p className={nota}>{k.aviso}</p>
        </>
      }
    >
      <div className="rounded-xl border border-black/15 bg-white p-6">
        <h3 className="mb-5 flex flex-wrap justify-between gap-2 font-bold">
          {k.titulo}
          <small>{k.stock}</small>
        </h3>
        {k.partes.map((p) => (
          <div
            key={p.nombre}
            className="grid gap-3 border-t border-black/10 py-4 text-sm sm:grid-cols-[1.6fr_1fr_1fr] sm:items-center"
          >
            {p.nombre}
            <div className="h-2 bg-black/10">
              <div
                style={{ width: p.porcentaje + "%" }}
                className={`h-full ${p.porcentaje === 12 ? "bg-orange-400" : "bg-[#a5c222]"}`}
              />
            </div>
            {p.estado}
          </div>
        ))}
        <p className={nota}>{k.pie}</p>
      </div>
    </Seccion>
  );
}
function Reglas() {
  const r = t.reglas;
  return (
    <Seccion
      {...r}
      tono="oscuro"
      id="reglas"
      eje
      disposicion="dos"
      bajoTitulo={
        <>
          {r.opciones.map((x, i) => (
            <p key={x} className="mt-4 flex justify-between border-t border-white/15 pt-4">
              {x}
              <span
                className={`flex h-6 w-11 rounded-full p-1 ${i === 3 ? "bg-white/40" : "justify-end bg-lima"}`}
              >
                <i className="size-4 rounded-full bg-oscuro" />
              </span>
            </p>
          ))}
          <p className="mt-5 text-xs text-white/60">{r.pie}</p>
        </>
      }
    >
      <div>
        <p className="font-mono text-xs uppercase">{r.metas}</p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {r.objetivos.map(([k, v]) => (
            <div key={k} className="rounded-lg border border-white/20 p-3 text-xs sm:p-6">
              {k}
              <b className="my-5 block text-3xl text-lima sm:text-5xl">{v}</b>
              {r.ajuste}
            </div>
          ))}
        </div>
      </div>
    </Seccion>
  );
}
function Reflexion() {
  return (
    <Seccion {...t.reflexion} eje disposicion="dos">
      <div>
        <div className={nota}>
          {t.reflexion.detalle}
          <b className="mt-4 block">{t.reflexion.decision}</b>
        </div>
        <p className="mt-4 text-xs">{t.reflexion.nota}</p>
      </div>
    </Seccion>
  );
}
export default function MantenimientoPreventivo() {
  return (
    <div className="border-t-[90px] border-oscuro xl:border-t-[128px] [&_section]:scroll-mt-40 lg:[&_section]:scroll-mt-24">
      <PortadaActivos datos={t}>
        <MinaPreventivo />
      </PortadaActivos>
      <NavegacionIndustria datos={t.navegacion} inicio="#overview" />
      <Introduccion />
      <Beneficios />
      <Plan />
      <Niveles />
      <Calculo />
      <Seccion {...t.panel} id="tablero" tono="oscuro">
        <FlotaPreventivo />
      </Seccion>
      <Programacion />
      <Repuestos />
      <IndicadoresPreventivo />
      <Reglas />
      <Reflexion />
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
