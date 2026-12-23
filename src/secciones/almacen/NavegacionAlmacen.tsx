import { useEffect, useRef, useState } from "react";
import { contenido } from "../../contenido/LogisticaAlmacen";
import Icono from "../../global/Icono";
import { ancho, mono } from "./TramoAlmacen";
const t = contenido.navegacion;
export default function NavegacionAlmacen({
  oscuro,
  cambiar,
}: {
  oscuro: boolean;
  cambiar: () => void;
}) {
  const nav = useRef<HTMLElement>(null),
    lista = useRef<HTMLDivElement>(null),
    [activa, setActiva] = useState(t.enlaces[0].url);
  useEffect(() => {
    let raf = 0;
    function leer() {
      raf = 0;
      const linea = (nav.current?.offsetHeight ?? 0) + 30;
      setActiva(
        t.enlaces
          .filter(
            ({ url }) =>
              (document.getElementById(url.slice(1))?.getBoundingClientRect().top ?? Infinity) <=
              linea,
          )
          .at(-1)?.url ?? t.enlaces[0].url,
      );
    }
    function observar() {
      if (!raf) raf = requestAnimationFrame(leer);
    }
    observar();
    window.addEventListener("scroll", observar, { passive: true });
    window.addEventListener("resize", observar);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", observar);
      window.removeEventListener("resize", observar);
    };
  }, []);
  useEffect(() => {
    const l = lista.current,
      a = l?.querySelector("[aria-current]");
    if (!l || !a) return;
    const b = a.getBoundingClientRect(),
      r = l.getBoundingClientRect();
    if (b.right > r.right) l.scrollLeft += b.right - r.right + 10;
    else if (b.left < r.left) l.scrollLeft += b.left - r.left - 10;
  }, [activa]);
  return (
    <nav
      ref={nav}
      aria-label={t.migas[2]}
      className="sticky top-0 z-20 border-b border-[var(--al-linea)] bg-(--al-stone)"
    >
      <div className={`${ancho} flex flex-wrap items-center gap-x-4 py-2.5 xl:flex-nowrap`}>
        <a href="#inicio" className={`${mono} flex min-w-0 flex-wrap items-center gap-1.5`}>
          {t.migas.map((m, i) => (
            <span key={m} className="inline-flex items-center gap-1.5">
              {i > 0 && <Icono tipo="chevron" clase="size-3" />}
              {m}
            </span>
          ))}
        </a>
        <div className="flex min-w-0 flex-1 items-center justify-end gap-2 max-xl:basis-full">
          <div ref={lista} className="flex min-w-0 gap-4 overflow-x-auto [scrollbar-width:none]">
            {t.enlaces.map(({ texto, url }) => (
              <a
                key={url}
                href={url}
                aria-current={url === activa ? "location" : undefined}
                className="border-b-2 border-transparent py-2 text-xs font-bold whitespace-nowrap aria-[current=location]:border-[#829052]"
              >
                {texto}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={cambiar}
            aria-pressed={oscuro}
            aria-label={oscuro ? t.cambiarClaro : t.cambiarOscuro}
            className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--al-linea)] p-2 text-xs"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              {oscuro ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                </>
              ) : (
                <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5a8.5 8.5 0 1 0 12 12z" />
              )}
            </svg>
            <span className="hidden sm:inline">{oscuro ? t.temaClaro : t.temaOscuro}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
