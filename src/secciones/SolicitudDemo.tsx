// src/secciones/SolicitudDemo.tsx
import { useState } from "react";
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
  feedback?: string;
};
const campo = "min-w-0 text-[10px] font-mono tracking-[.12em] uppercase";
const control =
  "mt-2.5 block w-full min-w-0 rounded-none border-b border-oscuro bg-transparent py-2.5 font-sans text-base normal-case tracking-normal focus:border-b-2";

export default function SolicitudDemo({
  textos: t,
  validar,
}: {
  textos: TextosDemo;
  validar?: boolean;
}) {
  const [validado, setValidado] = useState(false);
  return (
    <form
      className="grid gap-x-7 gap-y-[34px] min-[901px]:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        setValidado(true);
      }}
    >
      <label className={campo}>
        {t.nombre}
        <input
          required={validar}
          className={control}
          name="nombre"
          autoComplete="name"
          placeholder={t.ejemplos?.nombre}
        />
      </label>
      <label className={campo}>
        {t.correo}
        <input
          required={validar}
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
        className="col-span-full mt-2.5 flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-3 bg-oscuro py-2 pr-2 pl-[22px] text-left text-sm font-semibold text-blanco"
      >
        {t.enviar}
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-lima text-oscuro">
          <Icono tipo="derecha" clase="size-5" />
        </span>
      </button>
      <p className="tipo-p-chico col-span-full text-center text-oscuro/70">{t.nota}</p>
      {validado && t.feedback && (
        <p className="tipo-p-chico col-span-full text-center font-semibold" role="status">
          {t.feedback}
        </p>
      )}
    </form>
  );
}
