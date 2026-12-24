import Seccion from "../Seccion";
import Icono from "../../global/Icono";
export default function PreguntasActivos({
  datos,
}: {
  datos: {
    etiqueta: string;
    titulo: string;
    entrada?: string;
    preguntas: { pregunta: string; respuesta: string }[];
  };
}) {
  return (
    <Seccion {...datos} id="faq" disposicion="dos" eje>
      <div>
        {datos.preguntas.map((p, i) => (
          <details
            key={p.pregunta}
            open={i === 0 || undefined}
            className="group border-t border-black/15"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-bold">
              {p.pregunta}
              <Icono tipo="mas" clase="size-6 shrink-0 group-open:rotate-45" />
            </summary>
            <p className="tipo-p pb-5 text-[#54605a]">{p.respuesta}</p>
          </details>
        ))}
      </div>
    </Seccion>
  );
}
