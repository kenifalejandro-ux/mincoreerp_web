// src/secciones/erp/MatrizRiesgo.tsx
// Matriz de riesgo 5×5 del IPERC: severidad (filas) por probabilidad (columnas). 1 es lo más grave y 25 lo más leve.
const ranking = [[1, 2, 4, 7, 11], [3, 5, 8, 12, 16], [6, 9, 13, 17, 20], [10, 14, 18, 21, 23], [15, 19, 22, 24, 25]]
const color = (n: number) => (n <= 8 ? 'bg-[#ef4444] text-[#1f0404]' : n <= 15 ? 'bg-[#fbbf24] text-[#291a02]' : 'bg-[#34d399] text-[#02261a]')

export default function MatrizRiesgo({ elegida }: { elegida: number }) {
  return (
    <div aria-hidden="true" className="grid grid-cols-[14px_repeat(5,minmax(0,1fr))] gap-1 text-center text-[10px] font-bold">
      <span />{['A', 'B', 'C', 'D', 'E'].map((p) => <span key={p} className="text-e-tenue">{p}</span>)}
      {ranking.flatMap((fila, s) => [<span key={`s${s}`} className="self-center text-e-tenue">{s + 1}</span>, ...fila.map((n) => <span key={n} className={`rounded-[4px] py-1 ${color(n)} ${n === elegida ? 'outline-2 outline-offset-1 outline-e-texto' : 'opacity-90'}`}>{n}</span>)])}
    </div>
  )
}
