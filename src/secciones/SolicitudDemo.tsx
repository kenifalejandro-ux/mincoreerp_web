// src/secciones/SolicitudDemo.tsx
import { useEnvioFormulario } from "../hooks/useEnvioFormulario";
import envio from "../contenido/envio";
import EstadoFormulario from "./EstadoFormulario";
import Icono from "../global/Icono";

export type TextosDemo = {
  nombre: string;
  correo: string;
  empresa: string;
  ejemplos?: { nombre: string; correo: string; empresa: string };
  motivo: string;
  elegir: string;
  opciones: string[];
  enviar: string;
  nota: string;
};
const campo = "min-w-0 text-[10px] font-mono tracking-[.12em] uppercase";
const control =
  "mt-2.5 block w-full min-w-0 rounded-none border-b border-oscuro bg-transparent py-2.5 font-sans text-base normal-case tracking-normal focus:border-b-2";

export default function SolicitudDemo({ textos: t }: { textos: TextosDemo }) {
  const { estado, enviar, preparar } = useEnvioFormulario();
  return (
    <form
      className="grid gap-x-7 gap-y-[34px] min-[901px]:grid-cols-2"
      onSubmit={enviar}
      onFocus={preparar}
    >
      <label className={campo}>
        {t.nombre}
        <input
          required
          className={control}
          name="nombre"
          autoComplete="name"
          placeholder={t.ejemplos?.nombre}
        />
      </label>
      <label className={campo}>
        {t.correo}
        <input
          required
          className={control}
          name="correo"
          type="email"
          autoComplete="email"
          placeholder={t.ejemplos?.correo}
        />
      </label>
      <label className={campo}>
        {t.empresa}
        <input
          className={control}
          name="empresa"
          autoComplete="organization"
          placeholder={t.ejemplos?.empresa}
        />
      </label>
      <label className={campo}>
        {t.motivo}
        <select className={control} name="motivo" defaultValue="">
          <option value="">{t.elegir}</option>
          {t.opciones.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        disabled={estado === "enviando"}
        className="col-span-full mt-2.5 flex min-h-[60px] w-full cursor-pointer disabled:cursor-wait disabled:opacity-60 items-center justify-between gap-3 bg-oscuro py-2 pr-2 pl-[22px] text-left text-sm font-semibold text-blanco"
      >
        {estado === "enviando" ? envio.enviando : t.enviar}
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-lima text-oscuro">
          <Icono tipo="derecha" clase="size-5" />
        </span>
      </button>
      <p className="tipo-p-chico col-span-full text-center text-oscuro/70">{t.nota}</p>
      <EstadoFormulario estado={estado} clase="col-span-full text-center" />
    </form>
  );
}
