// src/secciones/Indicadores.tsx
export default function Indicadores({ cifras }: { cifras: { valor: string; texto: string }[] }) {
  return <div className="mt-10 grid grid-cols-[repeat(auto-fill,minmax(min(100%,200px),1fr))] gap-4">{cifras.map(({ texto, valor }) => <div key={texto} className="rounded-[10px] border-t-[3px] border-lima bg-blanco p-5 text-oscuro"><b className="block text-[clamp(26px,2.6vw,38px)] font-semibold tracking-[-.03em]">{valor}</b><span className="mt-1.5 block text-sm text-[#54605a]">{texto}</span></div>)}</div>
}
