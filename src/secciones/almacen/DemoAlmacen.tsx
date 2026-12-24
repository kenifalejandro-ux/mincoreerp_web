import { useState } from "react";
import { contenido, fases } from "../../contenido/LogisticaAlmacen";
import Icono from "../../global/Icono";
import TramoAlmacen, { mono, nota } from "./TramoAlmacen";
const d = contenido.demo;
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
      <figure className="rounded-lg border border-[#405150] bg-[#111e1f] p-3 text-white sm:p-5">
        <figcaption
          className={`${mono} flex flex-wrap justify-between gap-2 border-b border-white/15 pb-3 text-[#d5dfd4]`}
        >
          <strong className="text-lima">{d.marca}</strong>
          {d.disclaimer}
        </figcaption>
        <div className="my-4 grid items-center gap-3 min-[1260px]:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
          <div className="rounded-md border border-white/15 bg-[#182729]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 p-3 text-xs">
              <strong className="flex items-center gap-1.5">
                <Icono tipo="caja" clase="size-4 text-lima" />
                {d.tablero}
              </strong>
              <span className={mono}>{d.almacen}</span>
            </div>
            <div className="p-3">
              <p className={`${mono} text-white/70`}>{d.repuesto}</p>
              <h3 className="tipo-h3 mt-1">{d.nombre}</h3>
              <dl className="my-3 grid grid-cols-2 gap-2">
                {[
                  [d.stock, f.stock],
                  [d.pendientes, f.pendientes],
                ].map(([labels, value]) => {
                  const [titulo, , desc] = labels as string[];
                  return (
                    <div key={titulo} className="rounded border border-white/15 p-2">
                      <dt className="text-xs">{titulo}</dt>
                      <dd className="text-2xl font-bold text-lima">{value}</dd>
                      <dd className="text-[11px] text-white/75">{desc}</dd>
                    </div>
                  );
                })}
              </dl>
              <dl className="divide-y divide-white/15">
                {[
                  [d.documento[0], f.documento],
                  [d.kardex[0], f.kardex],
                ].map(([k, v]) => (
                  <div className="py-2" key={k}>
                    <dt className={`${mono} text-white/65`}>{k}</dt>
                    <dd className="mt-1 text-sm font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[280px] rounded-[20px] border border-white/20 bg-[#263638] p-2.5 before:mx-auto before:mb-2 before:block before:h-1 before:w-9 before:rounded-full before:bg-white/25">
            <div className="rounded-xl bg-[#f5f7ef] p-3 text-oscuro">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/15 pb-2">
                <span className={mono}>{d.movil}</span>
                <span
                  className={`rounded px-1.5 py-1 font-mono text-[10px] ${paso ? "bg-[#dfead7]" : "bg-[#e9e2cb]"}`}
                >
                  {f.senal}
                </span>
              </div>
              <h3 className="tipo-h3 mt-3">{d.salida}</h3>
              <p className={`${mono} mt-1 text-[#52615a]`}>{d.unidad}</p>
              <dl className="my-3 divide-y divide-black/15 text-xs">
                {d.datos.map(([k, v]) => (
                  <div className="flex justify-between gap-2 py-2" key={k}>
                    <dt>{k}</dt>
                    <dd className="text-right font-bold">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="border-l-2 border-[#748344] bg-[#e8ede2] p-2 text-xs">
                <strong className="block">{f.estado}</strong>
                {f.nota}
              </p>
            </div>
          </div>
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
              className="min-h-11 cursor-pointer rounded border border-white/25 p-1 text-[11px] font-bold aria-pressed:border-lima aria-pressed:bg-lima aria-pressed:text-oscuro"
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
