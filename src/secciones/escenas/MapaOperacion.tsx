import t from "../../contenido/Pymes";
import Icono from "../../global/Icono";
export default function MapaOperacion() {
  return (
    <figure className="overflow-hidden rounded-xl bg-oscuro text-white">
      <div className="flex flex-wrap justify-between gap-2 p-4 font-mono text-xs uppercase">
        {t.mapa.titulo}
        <span>{t.mapa.etiqueta}</span>
      </div>
      <nav
        aria-label={t.mapa.titulo}
        className="relative grid min-h-[285px] grid-cols-2 grid-rows-3 place-items-center gap-2 bg-[url(/maqueta/298839d08b-mapa-mincore.webp)] bg-cover bg-center p-3 sm:min-h-[365px] lg:min-h-[440px]"
      >
        <svg
          className="absolute size-full"
          viewBox="0 0 1000 300"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path d="M500 0v300" stroke="#bcc9aa" strokeDasharray="2 9" />
          <path
            d="M245 50h143l112 100 112-100h143M245 250h143l112-100 112 100h143"
            fill="none"
            stroke="#ddf500"
            strokeDasharray="4 6"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {t.areas.map((a) => (
          <a
            key={a.id}
            href={"#" + a.id}
            className="relative flex items-center gap-2 rounded-md border border-white/20 bg-oscuro px-2 py-3 text-[13px] font-bold hover:border-lima hover:text-lima sm:px-4"
          >
            {a.nombre}
            <Icono tipo="diagonal" clase="hidden size-4 text-lima sm:block" />
          </a>
        ))}
        <div className="relative col-span-2 col-start-1 row-start-2 rounded-md bg-lima px-4 py-3 text-center font-bold text-oscuro ring-6 ring-oscuro/80">
          {t.mapa.marca}
          <span className="block font-mono text-[10px] uppercase">{t.mapa.centro}</span>
        </div>
      </nav>
      <figcaption className="p-4 text-sm">{t.pie}</figcaption>
    </figure>
  );
}
