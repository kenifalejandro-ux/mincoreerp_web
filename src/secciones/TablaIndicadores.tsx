export default function TablaIndicadores({ cifras, etiqueta }: { cifras: { valor: string; texto: string }[]; etiqueta: string }) {
  return <table aria-label={etiqueta} className="mt-[18px] w-full border-collapse text-[15px]">
    <tbody>{cifras.map(({ texto, valor }) => <tr key={texto} className="border-b border-[#dbdfd5]">
      <th scope="row" className="py-3 text-left font-normal text-[#54605a]">{texto}</th>
      <td className="py-3 pl-3 text-right font-semibold">{valor}</td>
    </tr>)}</tbody>
  </table>
}
