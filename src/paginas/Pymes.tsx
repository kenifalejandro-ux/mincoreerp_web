import { useState, useEffect } from "react";
import t from "../contenido/Pymes";
import Icono from "../global/Icono";
import MapaOperacion from "../secciones/escenas/MapaOperacion";
import type { TipoIconoErp } from "../secciones/erp/IconoErp";
import { Fila, Placa, Tarjeta, Titulo } from "../secciones/erp/piezas";
import Ventana from "../secciones/erp/Ventana";
import Portada from "../secciones/Portada";
import Seccion from "../secciones/Seccion";
import NavegacionIndustria from "../secciones/industria/NavegacionIndustria";
import PreguntasIndustria from "../secciones/industria/PreguntasIndustria";
import CierreIndustria from "../secciones/industria/CierreIndustria";
import CabeceraBloque from "../secciones/industria/CabeceraBloque";
import { ancho, bloque, numero, kicker } from "../secciones/industria/estilos";
const columnas = "grid gap-y-5 md:grid-cols-2 md:gap-x-[9vw]";
const ficha = "rounded-xl border border-[#dbdfd5] bg-white p-5 sm:p-7";
const iconosFlujo: TipoIconoErp[] = ["ruta", "edificio", "llave", "escudo"];
function Plataforma() {
  const { etiqueta, titulo, entrada } = t.intro;
  return (
    <Seccion etiqueta={etiqueta} titulo={titulo} id="plataforma" disposicion="dos" eje>
      <div className="min-w-0">
        <p className="tipo-p max-w-[58ch] text-[#54605a]">{entrada}</p>
        <a className="mt-6 inline-flex items-center gap-2 text-sm font-bold" href="#modulos">
          {t.ecosistemas.enlace}
          <Icono tipo="derecha" />
        </a>
      </div>
      <div className="min-w-0 min-[801px]:col-span-2">
        <MapaOperacion />
      </div>
    </Seccion>
  );
}
function Ecosistemas() {
  return (
    <section id="modulos" className={`${bloque} bg-white`}>
      <div className={ancho}>
        <CabeceraBloque datos={t.ecosistemas} id="areas-titulo" />
        <div className={`${columnas} mt-9`}>
          {t.areas.map((a, i) => (
            <article
              key={a.id}
              id={a.id}
              tabIndex={-1}
              className={`${ficha} flex scroll-mt-36 flex-col`}
            >
              <div className="flex items-center justify-between font-mono text-xs">
                <Icono tipo={a.icono} clase="size-11 rounded-md bg-lima p-2.5" />
                {numero(i)} / 04
              </div>
              <h3 className="tipo-h3 mt-5">{a.nombre}</h3>
              <b className="mt-2">{a.titulo}</b>
              <p className="tipo-p-chico mt-2 text-[#54605a]">{a.entrada}</p>
              <ul className="my-5 space-y-2">
                {a.puntos.map((x) => (
                  <li key={x} className="flex gap-2 text-sm">
                    <Icono tipo="calidad" clase="size-5 shrink-0 text-[#687a13]" />
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-auto rounded-md bg-oscuro p-4 text-white">
                <div className="flex flex-wrap justify-between gap-2 font-mono text-xs uppercase">
                  {t.registro}
                  <span className="text-lima">{a.codigo}</span>
                </div>
                <p className="tipo-p-chico mt-2 font-semibold">{a.ejemplo}</p>
              </div>
              <a
                href={a.url}
                className="mt-2 flex min-h-11 items-center gap-2 text-sm font-bold hover:underline"
              >
                {a.demo}
                <Icono tipo="diagonal" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function Sectores() {
  const [indice, set] = useState(0);
  const { ids } = t.sectores;
  const actual = t.actividades[indice];
  useEffect(() => {
    function leer() {
      const i = ids.findIndex((id) => "#" + id === location.hash);
      if (i >= 0) set(i);
    }
    leer();
    window.addEventListener("hashchange", leer);
    return () => window.removeEventListener("hashchange", leer);
  }, [ids]);
  return (
    <Seccion id="operaciones" eje>
      <CabeceraBloque datos={t.sectores} id="sectores-titulo" />
      <div className={`${columnas} mt-8`}>
        <div className="grid content-start gap-3">
          {t.actividades.map((a, i) => (
            <button
              key={a.name}
              id={ids[i]}
              aria-pressed={i === indice}
              aria-controls="sector-recommendations"
              className="flex min-h-15 cursor-pointer scroll-mt-36 items-center justify-between rounded-md border border-[#dbdfd5] bg-white px-5 font-bold aria-pressed:border-oscuro aria-pressed:bg-lima"
              onClick={() => {
                set(i);
                if (ids.some((id) => "#" + id === location.hash))
                  history.replaceState(history.state, "", "#" + ids[i]);
              }}
            >
              {a.name}
              <Icono tipo="derecha" />
            </button>
          ))}
        </div>
        <div id="sector-recommendations" aria-live="polite" className={ficha}>
          <p className={kicker}>{t.sectores.ruta}</p>
          <h3 className="tipo-h3 mt-3">{actual.name}</h3>
          <p className="tipo-p my-3 text-[#54605a]">{actual.desc}</p>
          {actual.order.map((n, i) => (
            <a
              key={n}
              href={"#" + t.areas[n].id}
              className="flex min-h-11 items-center gap-3 border-t border-black/10 text-sm font-bold hover:underline"
            >
              <span className="font-mono text-xs text-[#637310]">{numero(i)}</span>
              {t.areas[n].nombre}
              <Icono tipo="diagonal" clase="ml-auto size-4" />
            </a>
          ))}
        </div>
      </div>
    </Seccion>
  );
}
function Flujo() {
  return (
    <div>
      <Seccion
        {...t.flujo}
        id="flujo"
        tono="oscuro"
        eje
        disposicion="dos"
        bajoTitulo={
          <a href="#cierre" className="mt-5 inline-flex items-center gap-2 font-bold text-lima">
            {t.flujo.demo}
            <Icono tipo="derecha" />
          </a>
        }
      >
        <Ventana tema="oscuro" aviso={t.mapa.etiqueta}>
          <Titulo derecha={<Placa>{t.flujo.unidad}</Placa>}>{t.flujo.ejemplo}</Titulo>
          <Tarjeta clase="px-3 py-1">
            {t.areas.map((a, i) => (
              <Fila
                key={a.id}
                icono={iconosFlujo[i]}
                tono={i ? "neutro" : "lima"}
                titulo={<span className="text-sm">{a.nombre}</span>}
                nota={<span className="text-xs text-[#cbd5e1]">{t.flujo.pasos[i]}</span>}
                derecha={<span className="hidden font-mono text-[11px] text-e-lima @min-[400px]:block">{a.codigo}</span>}
                clase="py-3.5"
              />
            ))}
          </Tarjeta>
        </Ventana>
      </Seccion>
    </div>
  );
}
function Evaluacion() {
  return (
    <Seccion {...t.evaluacion} id="evaluacion" disposicion="dos" eje>
      <ol className="divide-y divide-black/15 border-y border-black/15">
        {t.evaluacion.pasos.map((p, i) => (
          <li key={p.etiqueta} className="flex gap-3 py-5">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-lima font-mono text-sm">
              {numero(i)}
            </span>
            <div>
              <p className="font-mono text-sm text-[#61700f] uppercase">{p.etiqueta}</p>
              <h3 className="tipo-h3 my-1">{p.titulo}</h3>
              <p className="tipo-p-chico text-[#54605a]">{p.entrada}</p>
            </div>
          </li>
        ))}
      </ol>
    </Seccion>
  );
}
function Beneficios() {
  const iconos = ["caja", "pulso", "nube", "diana"] as const;
  return (
    <Seccion id="beneficios" eje tono="claro">
      <CabeceraBloque datos={t.beneficios} id="valor" />
      <div className={`${columnas} mt-8`}>
        {t.beneficios.ventajas.map((v, i) => (
          <article
            key={v.titulo}
            className="flex gap-4 rounded-md border border-black/15 bg-white p-5"
          >
            <Icono tipo={iconos[i]} clase="size-6 shrink-0 text-[#637310]" />
            <div>
              <h3 className="tipo-h3">{v.titulo}</h3>
              <p className="tipo-p-chico text-[#54605a]">{v.entrada}</p>
            </div>
          </article>
        ))}
      </div>
    </Seccion>
  );
}
export default function Pymes() {
  return (
    <div id="inicio" className="bg-white [&_section]:scroll-mt-36 lg:[&_section]:scroll-mt-20">
      <Portada
        textos={t.hero}
        explorar={t.explorar}
        destino="#plataforma"
        destinoDemo="#cierre"
        prueba={{ ...t.prueba, elementos: [...t.prueba.elementos] }}
        foto="pymes"
      />
      <NavegacionIndustria datos={t.navegacion} />
      <Plataforma />
      <Ecosistemas />
      <Sectores />
      <Flujo />
      <Evaluacion />
      <Beneficios />
      <PreguntasIndustria datos={t.faq} exclusivo />
      <CierreIndustria datos={t.cierre} />
    </div>
  );
}
