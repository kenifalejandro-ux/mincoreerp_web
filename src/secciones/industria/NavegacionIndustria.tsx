import { useEffect, useState } from "react";
import Icono from "../../global/Icono";
import { ancho } from "./estilos";

export default function NavegacionIndustria({
  datos,
  inicio = "#plataforma",
}: {
  inicio?: string;
  datos: {
    nombre: string;
    grupo: string;
    pagina: string;
    enlaces: readonly { texto: string; url: string }[];
  };
}) {
  const [actual, seleccionar] = useState("");
  useEffect(() => {
    if (datos.enlaces[0]?.url !== "#plataforma") return;
    let frame = 0;
    function medir() {
      frame = 0;
      const visibles = datos.enlaces.filter(
        ({ url }) =>
          (document.getElementById(url.slice(1))?.getBoundingClientRect().top ?? Infinity) <= 150,
      );
      seleccionar(visibles.at(-1)?.url ?? "");
    }
    function actualizar() {
      if (!frame) frame = requestAnimationFrame(medir);
    }
    actualizar();
    window.addEventListener("scroll", actualizar, { passive: true });
    window.addEventListener("resize", actualizar);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", actualizar);
      window.removeEventListener("resize", actualizar);
    };
  }, [datos.enlaces]);
  return (
    <nav
      aria-label={datos.nombre}
      className="sticky top-0 z-20 border-b border-[#dbdfd5] bg-[#f9faf4]"
    >
      <div
        className={`${ancho} flex min-h-[66px] flex-wrap items-center justify-between gap-x-4 py-1 pt-3 min-[721px]:py-0`}
      >
        <a
          href={inicio}
          className="flex w-full items-center gap-3.5 font-mono text-[11px] leading-[1.45] tracking-[.08em] uppercase min-[721px]:w-auto"
        >
          <span className="text-[#54605a]">{datos.grupo}</span>
          <Icono tipo="chevron" clase="size-3 text-[#54605a]" />
          <strong className="font-medium">{datos.pagina}</strong>
        </a>
        <div className="flex flex-wrap gap-x-5 min-[721px]:gap-x-[clamp(12px,3vw,38px)]">
          {datos.enlaces.map(({ texto, url }) => (
            <a
              key={url}
              href={url}
              aria-current={url === actual ? "location" : undefined}
              className="py-2 text-xs font-bold underline-offset-4 hover:underline aria-[current=location]:underline min-[721px]:py-3 min-[721px]:text-[13px]"
            >
              {texto}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
