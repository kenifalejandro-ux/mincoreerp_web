import { useState } from "react";
import { contenido, fases } from "../../contenido/LogisticaAlmacen";
import Celular from "../erp/Celular";
import IconoErp, { type TipoIconoErp } from "../erp/IconoErp";
import { CabeceraApp } from "../erp/movil";
import { Aviso, Cifra, Estado, Fila, Rotulo, Tarjeta, Titulo, type Tono } from "../erp/piezas";
import { Tablet } from "../erp/Ventana";
import TramoAlmacen, { mono, nota } from "./TramoAlmacen";
const d = contenido.demo;
const tonos: Tono[] = ["alerta", "info", "ok"];
const datosIconos: TipoIconoErp[] = ["llave", "camion", "usuario"];
export default function DemoAlmacen({ oscuro }: { oscuro: boolean }) {
  const [paso, setPaso] = useState(0),
    [tocado, setTocado] = useState(false);
  const f = fases[paso];
  return (
    <TramoAlmacen
      id="control-en-campo"
      datos={d}
      alterno
      oscuro={oscuro}
      extra={
        <>
          <ul className="mt-5 divide-y divide-[var(--al-linea)] border-t border-[var(--al-linea)]">
            {d.puntos.map(([titulo, detalle]) => (
              <li key={titulo} className="py-3">
                <strong className="block text-sm">{titulo}</strong>
                <p className="tipo-p-chico mt-1 text-(--al-muted)">{detalle}</p>
              </li>
            ))}
          </ul>
          <p className={nota}>
            <strong>{d.nota[0]}</strong> {d.nota[1]}
          </p>
        </>
      }
    >
      <figure className="rounded-2xl border border-[#334155] bg-[#142021] bg-[radial-gradient(circle,#334155_1px,transparent_1px)] bg-size-[16px_16px] p-3 text-white sm:p-5">
        <figcaption
          className={`${mono} flex flex-wrap justify-between gap-2 border-b border-white/15 pb-3 text-[#cbd5e1]`}
        >
          <strong className="text-lima">{d.marca}</strong>
          {d.disclaimer}
        </figcaption>
        <div className="my-5 grid items-center gap-5 min-[1260px]:grid-cols-[minmax(0,1.35fr)_minmax(236px,1fr)]">
          <Tablet tema="oscuro">
            <Titulo nota={d.almacen} derecha={<IconoErp tipo="caja" clase="size-5 text-e-lima" />}>{d.tablero}</Titulo>
            <Rotulo>{d.repuesto}</Rotulo>
            <h3 className="tipo-h3 mb-2.5">{d.nombre}</h3>
            <div className="grid grid-cols-2 gap-2">
              <Cifra titulo={d.stock[0]} valor={String(f.stock)} nota={d.stock[2]} />
              <Cifra titulo={d.pendientes[0]} valor={String(f.pendientes)} nota={d.pendientes[2]} />
            </div>
            <Tarjeta clase="mt-2 px-3 py-0.5">
              <Fila icono="documento" tono={tonos[paso]} titulo={f.documento} nota={d.documento[0]} />
              <Fila icono="reloj" tono={paso === 2 ? "ok" : "neutro"} titulo={f.kardex} nota={d.kardex[0]} />
            </Tarjeta>
          </Tablet>
          <Celular sinSenal={!paso}>
            <CabeceraApp />
            <div className="p-3">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-[15px] leading-tight font-bold">{d.salida}</h3>
                <Estado tono={paso ? "ok" : "alerta"}>{f.senal}</Estado>
              </div>
              <p className="mt-1 text-[11px] text-e-tenue">{d.unidad}</p>
              <Tarjeta clase="my-3 px-3 py-0.5">
                {d.datos.map(([k, v], i) => (
                  <Fila key={k} icono={datosIconos[i]} titulo={v} nota={k} />
                ))}
              </Tarjeta>
              <Aviso tono={tonos[paso]} icono={paso ? "nube" : "sinSenal"}>
                <strong className="block">{f.estado}</strong>
                {f.nota}
              </Aviso>
            </div>
          </Celular>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {d.controles.map((c, i) => (
            <button
              key={c}
              type="button"
              aria-pressed={paso === i}
              onClick={() => {
                setPaso(i);
                setTocado(true);
              }}
              className="min-h-11 cursor-pointer rounded-xl border border-white/25 bg-oscuro p-1 text-[11px] font-bold aria-pressed:border-lima aria-pressed:bg-lima aria-pressed:text-oscuro"
            >
              {c}
            </button>
          ))}
        </div>
        <p role="status" className="mt-3 text-xs leading-relaxed text-white/75">
          {tocado ? f.resultado : d.inicio}
        </p>
      </figure>
    </TramoAlmacen>
  );
}
