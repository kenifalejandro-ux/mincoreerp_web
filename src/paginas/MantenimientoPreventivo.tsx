import t, { demo } from "../contenido/MantenimientoPreventivo";
import Icono from "../global/Icono";
import Seccion from "../secciones/Seccion";
import SolicitudDemo from "../secciones/SolicitudDemo";
import CierreLima from "../secciones/CierreLima";
import NavegacionIndustria from "../secciones/industria/NavegacionIndustria";
import { numero } from "../secciones/industria/estilos";
import EscenaMantenimientoPreventivo from "../secciones/escenas/MantenimientoPreventivo";
import IconoErp, { type TipoIconoErp } from "../secciones/erp/IconoErp";
import { Barra, Boton, Estado, Fila, Rotulo, Tarjeta } from "../secciones/erp/piezas";
import { coloresServicio } from "../secciones/erp/tonos";
import Ventana from "../secciones/erp/Ventana";
import PortadaActivos from "../secciones/activos/PortadaActivos";
import ControlActivos from "../secciones/activos/ControlActivos";
import MinaPreventivo from "../secciones/activos/MinaPreventivo";
import FlotaPreventivo from "../secciones/activos/FlotaPreventivo";
import IndicadoresPreventivo from "../secciones/activos/IndicadoresPreventivo";
import PreguntasActivos from "../secciones/activos/PreguntasActivos";
const [plan, niveles, programa, partes] = t.bloques;
const nota = "mt-5 border-l-3 border-lima bg-[#f6f8f4] p-4 text-sm leading-relaxed text-[#48534b]";
const iconosOrden: TipoIconoErp[] = ["calendario", "usuario", "pin", "reloj"];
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
          <p className="tipo-h3">{t.introduccion.entrada}</p>
          <p className="tipo-p my-5 text-[#54605a]">{t.introduccion.notas}</p>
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
              <h3 className="tipo-h3 my-2">{b.titulo}</h3>
              <p className="tipo-p text-[#54605a]">{b.entrada}</p>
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
                <p className="tipo-p-chico text-[#54605a]">{p.descripcion}</p>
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
            <h3 className="tipo-h3 mt-7 mb-3">{p.titulo}</h3>
            <p className="tipo-p text-white/70">{p.descripcion}</p>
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
            <p key={nombre} className="tipo-p-chico mt-4">
              <i
                className="mr-2 inline-block size-2 rounded-full"
                style={{ background: coloresServicio[[2, 1, 0, 3][i]] }}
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
                <p className="tipo-p-chico mt-1 text-[#54605a]">{detalle}</p>
              </div>
            </div>
          ))}
          <p className={nota}>{t.condicion}</p>
        </>
      }
    >
      <div>
        <Ventana aviso={o.ejemplo}>
          <Rotulo>{o.titulo[0]}</Rotulo>
          <h3 className="mt-0.5 mb-3 flex flex-wrap items-center justify-between gap-3 text-lg font-bold">
            {o.titulo[1]}
            <Estado tono="info">{o.tipo}</Estado>
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {o.datos.map(([k, v], i) => (
              <Tarjeta key={k} clase="flex items-start gap-2 p-3">
                <IconoErp tipo={iconosOrden[i]} clase="mt-0.5 size-4 text-e-lima" />
                <p className="min-w-0 text-xs text-e-tenue">
                  {k}
                  <b className="block text-sm text-e-texto">{v}</b>
                </p>
              </Tarjeta>
            ))}
          </div>
          <Tarjeta clase="mt-2 px-3 py-1">
            {o.tareas.map((x) => (
              <Fila key={x} icono="check" tono="ok" titulo={<span className="text-sm">{x}</span>} />
            ))}
          </Tarjeta>
          <Boton icono="calendario" clase="mt-3 w-full py-2.5">
            {o.boton}
          </Boton>
          <p className="mt-3 text-xs leading-relaxed text-e-tenue">{o.nota}</p>
        </Ventana>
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
          <p className="tipo-p mt-5 text-[#54605a]">{k.detalle}</p>
          <p className={nota}>{k.aviso}</p>
        </>
      }
    >
      <Ventana aviso={k.stock}>
        <h3 className="mb-3 text-[17px] font-bold">{k.titulo}</h3>
        <Tarjeta clase="px-3 py-1">
          {k.partes.map((p) => (
            <Fila
              key={p.nombre}
              icono="caja"
              titulo={<span className="text-sm">{p.nombre}</span>}
              nota={
                <Barra
                  valor={p.porcentaje}
                  tono={p.porcentaje === 12 ? "alerta" : "lima"}
                  clase="mt-1.5 h-1.5 max-w-60"
                />
              }
              derecha={<Estado tono={p.porcentaje === 12 ? "alerta" : "ok"}>{p.estado}</Estado>}
              clase="py-3.5"
            />
          ))}
        </Tarjeta>
        <p className="mt-3 text-xs leading-relaxed text-e-tenue">{k.pie}</p>
      </Ventana>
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
                className={`flex h-6 w-11 rounded-full p-1 ${i === 3 ? "bg-white/40" : "justify-end bg-erp"}`}
              >
                <i className="size-4 rounded-full bg-oscuro" />
              </span>
            </p>
          ))}
          <p className="tipo-p-chico mt-5 text-white/60">{r.pie}</p>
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
        <p className="tipo-p-chico mt-4">{t.reflexion.nota}</p>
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
        formulario={<SolicitudDemo textos={demo} />}
      />
    </div>
  );
}
