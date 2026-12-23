import type { ReactNode } from "react";
import Icono from "../../global/Icono";
import type contenido from "../../contenido/MantenimientoPreventivo";
export default function PortadaActivos({
  datos: d,
  children,
  ordenes = false,
}: {
  datos: Pick<typeof contenido, "hero" | "franja" | "demo" | "explorar">;
  children: ReactNode;
  ordenes?: boolean;
}) {
  return (
    <section className="flex min-h-[min(735px,calc(100svh-128px))] flex-col bg-[radial-gradient(ellipse_at_70%_20%,#f4ff9b,transparent_60%)] bg-lima">
      <div className="grid flex-1 items-center gap-8 px-margen py-14 lg:grid-cols-2">
        <div>
          <p className="flex items-center gap-3 font-mono text-xs tracking-widest before:size-2 before:rotate-45 before:bg-oscuro">
            {d.hero.etiqueta}
          </p>
          <h1 className="mt-6 text-[clamp(43px,6.1vw,97px)] leading-[.95] font-medium tracking-[-.07em]">
            {d.hero.titulo}
            <br />
            {d.hero.acento}
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed">{d.hero.descripcion}</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              className="flex items-center gap-4 rounded-full bg-oscuro py-1.5 pr-1.5 pl-5 font-bold text-white"
              href="#contacto"
            >
              {d.demo}
              <Icono tipo="chevron" clase="size-7 rounded-full bg-lima p-1 text-oscuro" />
            </a>
            <a
              className="flex items-center gap-1 border-b text-sm font-bold"
              href={ordenes ? "#tablero" : "#como-funciona"}
            >
              {d.explorar}
              <Icono tipo="derecha" />
            </a>
          </div>
        </div>
        {children}
      </div>
      <div className="grid gap-4 bg-oscuro px-margen py-7 text-white sm:grid-cols-2 lg:grid-cols-4">
        <strong className="max-w-56 text-2xl leading-tight tracking-tight">
          {d.franja.titulo}
        </strong>
        {d.franja.pares.map(([titulo, pie]) => (
          <div key={titulo} className="border-l border-white/20 pl-5">
            <b className="text-lima">{titulo}</b>
            <p className="text-sm text-white/75">{pie}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
