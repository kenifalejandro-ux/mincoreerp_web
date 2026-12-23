import BarraCentral from "../../global/BarraCentral";
import Icono from "../../global/Icono";
import {
  ancho,
  bloque,
  columnasTransporte,
  cuerpo,
  kicker,
  numero,
  titulo,
  tramoTransporte,
} from "./estilos";

export default function PreguntasIndustria({
  datos,
  exclusivo,
  transporte = false,
}: {
  datos: {
    etiqueta: string;
    titulo: string;
    entrada?: string;
    preguntas: readonly { pregunta: string; respuesta: string }[];
  };
  exclusivo?: boolean;
  transporte?: boolean;
}) {
  return (
    <section
      id="faq"
      aria-labelledby="industria-faq"
      className={`${transporte ? tramoTransporte : bloque} relative`}
    >
      <div
        className={`${ancho} ${transporte ? columnasTransporte : "grid gap-[clamp(10px,1.6vw,22px)] min-[721px]:grid-cols-2 min-[721px]:gap-x-[calc(clamp(20px,4vw,64px)+2*clamp(10px,1.6vw,22px))]"}`}
      >
        <div>
          <p className={`${kicker} text-[#54605a]`}>{datos.etiqueta}</p>
          <h2
            id="industria-faq"
            className={`${titulo} ${transporte ? "max-w-[16ch] text-balance" : ""}`}
          >
            {datos.titulo}
          </h2>
          {datos.entrada && (
            <p className={`${cuerpo} mt-5 max-w-[44ch] text-[#54605a]`}>{datos.entrada}</p>
          )}
        </div>
        <div className="border-t border-[#dbdfd5]">
          {datos.preguntas.map(({ pregunta, respuesta }, i) => (
            <details
              name={exclusivo ? "faq" : undefined}
              key={pregunta}
              open={i === 0 || undefined}
              className="group border-b border-[#dbdfd5]"
            >
              <summary className="grid cursor-pointer list-none grid-cols-[22px_minmax(0,1fr)_32px] items-center gap-2 py-[18px] text-[15px] font-bold min-[421px]:gap-3.5 min-[421px]:text-base [&::-webkit-details-marker]:hidden">
                <span className="font-mono text-[11px] font-normal text-[#54605a]">
                  {numero(i)}
                </span>
                <span>{pregunta}</span>
                <span className="grid size-8 place-items-center rounded-full border border-[#dbdfd5] group-open:border-lima group-open:bg-lima">
                  <Icono tipo="mas" clase="size-4 group-open:hidden" />
                  <Icono tipo="menos" clase="hidden size-4 group-open:block" />
                </span>
              </summary>
              <p className="pr-3 pb-5 pl-[30px] text-sm leading-[1.65] text-[#54605a] min-[421px]:pr-[42px] min-[421px]:pl-9">
                {respuesta}
              </p>
            </details>
          ))}
        </div>
      </div>
      <BarraCentral solucion superficie="claro" />
    </section>
  );
}
