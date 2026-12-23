import type { ReactNode } from "react";
import BarraCentral from "../../global/BarraCentral";
export const ancho = "mx-auto w-[calc(100%-2*var(--spacing-margen))] max-w-[1320px]";
export const marco = "rounded-md border border-[var(--al-linea)] bg-(--al-panel)";
export const nota = "mt-5 border-l-2 border-[#829052] bg-(--al-nota) p-4 text-sm leading-relaxed";
export const mono = "font-mono text-[11px] tracking-[.08em] uppercase";
export const numero = (i: number) => String(i + 1).padStart(2, "0");
export type Cabecera = { etiqueta: string; titulo: string[]; entrada?: string };
export function EncabezadoAlmacen({ datos: d }: { datos: Cabecera }) {
  return (
    <>
      <p className={`${mono} text-(--al-acento)`}>{d.etiqueta}</p>
      <h2 className="mt-4 text-[clamp(35px,4.4vw,64px)] leading-[.99] font-semibold tracking-[-.066em]">
        {d.titulo[0]}
        {d.titulo[1] && (
          <>
            {" "}
            <br />
            <em className="text-(--al-muted) not-italic">{d.titulo[1]}</em>
          </>
        )}
      </h2>
      {d.entrada && (
        <p className="mt-5 max-w-[55ch] text-[16px] leading-relaxed text-(--al-muted)">
          {d.entrada}
        </p>
      )}
    </>
  );
}
export default function TramoAlmacen({
  id,
  datos,
  children,
  extra,
  alterno = false,
  oscuro = false,
}: {
  id: string;
  datos: Cabecera;
  children: ReactNode;
  extra?: ReactNode;
  alterno?: boolean;
  oscuro?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-36 border-b border-[var(--al-linea)] py-[clamp(52px,7vw,100px)] ${alterno ? "bg-(--al-stone)" : "bg-(--al-papel)"}`}
    >
      <div
        className={`${ancho} grid gap-x-[clamp(50px,8vw,130px)] gap-y-8 min-[801px]:grid-cols-2`}
      >
        <div className="min-w-0">
          <EncabezadoAlmacen datos={datos} />
          {extra}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
      <BarraCentral superficie={oscuro ? "oscuro" : alterno ? "claro" : "blanco"} />
    </section>
  );
}
