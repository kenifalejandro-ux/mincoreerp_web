import type contenido from "../../contenido/MantenimientoPreventivo";
export default function ControlActivos({ datos: d }: { datos: typeof contenido.control }) {
  return (
    <div
      id="como-funciona"
      className="grid min-h-64 scroll-mt-40 items-center gap-8 bg-[#eeefe8] px-margen py-10 md:grid-cols-[.8fr_1.5fr_.7fr] md:scroll-mt-24"
    >
      <div className="relative mx-auto grid size-40 place-items-center rounded-full border border-black/20 bg-[repeating-radial-gradient(circle,transparent_0_25px,#0d171922_25px_26px)]">
        <span className="absolute left-1/2 h-px w-18 origin-left -rotate-35 bg-[#8a9900]" />
        {["top-3 left-13", "bottom-10 left-5", "right-5 top-8"].map((c) => (
          <i
            className={`absolute size-3 rounded-full border-3 border-lima bg-oscuro ${c}`}
            key={c}
          />
        ))}
        <b className="relative">{d.sigla}</b>
      </div>
      <div>
        <p className="font-mono text-xs tracking-widest uppercase">{d.etiqueta}</p>
        <h3 className="mt-3 max-w-[21ch] text-[clamp(30px,3.3vw,52px)] leading-none font-medium tracking-tight">
          {d.titulo}
        </h3>
      </div>
      <div className="border-l border-black/15 pl-6">
        <strong className="block text-6xl tracking-tighter">{d.numero}</strong>
        {d.pie}
      </div>
    </div>
  );
}
