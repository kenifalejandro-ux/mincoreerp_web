// src/secciones/DatosContacto.tsx
export default function DatosContacto({ datos }: { datos: { titulo: string; valor: string; url?: string }[] }) {
  return <dl className="mt-9">{datos.map(({ titulo, valor, url }) => <div key={titulo} className="border-t border-[#dbdfd5] py-[18px]">
    <dt className="font-mono text-xs leading-[1.4] font-medium tracking-[.1em] text-[#54605a] uppercase">{titulo}</dt>
    <dd className="mt-1.5 text-xl font-semibold wrap-anywhere">{url ? <a className="hover:underline" href={url}>{valor}</a> : valor}</dd>
  </div>)}</dl>
}
