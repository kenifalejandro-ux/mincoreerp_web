export default function FranjaCampoEcosistema({
  puntos,
  temaAlmacen = false,
}: {
  temaAlmacen?: boolean;
  puntos: { etiqueta: string; titulo: string; descripcion: string }[];
}) {
  return (
    <section
      className={`border-b px-margen ${temaAlmacen ? "border-[var(--al-linea)] bg-(--al-stone)" : "border-[#dce2d8] bg-[#f4f6ef]"}`}
    >
      <div
        className={`mx-auto grid max-w-[1320px] min-[621px]:grid-cols-2 ${puntos.length === 4 ? "min-[1001px]:grid-cols-4" : "min-[1001px]:grid-cols-3"}`}
      >
        {puntos.map(({ etiqueta, titulo, descripcion }, i) => (
          <div
            className={`grid grid-cols-[35px_minmax(0,1fr)] gap-3.5 border-b ${temaAlmacen ? "border-[var(--al-linea)] [&_h2]:text-(--al-texto) [&_p]:text-(--al-muted) [&_span]:text-(--al-acento)" : "border-[#d5ddd2]"} py-[25px] min-[1001px]:border-b-0 min-[1001px]:border-l min-[1001px]:px-[clamp(15px,2.2vw,30px)] min-[1001px]:first:border-l-0 min-[1001px]:first:pl-0`}
            key={titulo}
          >
            <span className="font-mono text-[11px] leading-normal text-[#78886f]">0{i + 1}</span>
            <div>
              <p className="font-mono text-[9px] leading-normal tracking-[.11em] text-[#75816f]">
                {etiqueta}
              </p>
              <h2 className="mt-[5px] leading-tight font-bold tracking-[-.035em] text-[#162321]">
                {titulo}
              </h2>
              <p className="mt-1.5 text-xs leading-[1.55] text-[#59675f]">{descripcion}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
