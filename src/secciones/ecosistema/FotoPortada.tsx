// src/secciones/ecosistema/FotoPortada.tsx
// Foto de portada de las páginas de ecosistema, con esquina lima y pie de dos textos.
export default function FotoPortada({ src, alt, pie }: { src: string; alt: string; pie: string[] }) {
  return (
    <figure className="m-0 min-w-0">
      <div className="relative aspect-[1.54] max-h-[410px] overflow-hidden rounded-lg border border-[#667670] bg-[#25312f] after:pointer-events-none after:absolute after:top-3.5 after:left-3.5 after:size-[22px] after:border-t-2 after:border-l-2 after:border-lima after:content-[''] min-[900px]:max-h-none">
        <img src={src} alt={alt} width={1536} height={864} fetchPriority="high" className="size-full object-cover object-[81%_center]" />
      </div>
      <figcaption className="mt-[13px] flex flex-wrap justify-between gap-x-3.5 gap-y-1.5 font-mono text-xs leading-normal text-[#c5cfca]">
        <span className="text-lima">{pie[0]}</span><span>{pie[1]}</span>
      </figcaption>
    </figure>
  )
}
