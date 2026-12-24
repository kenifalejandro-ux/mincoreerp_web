import t from '../contenido/CentroDeSoporte'
import Marca from './Marca'

export default function CabeceraCentroSoporte() {
  return <header className="flex h-[84px] items-center justify-between gap-3 border-b border-[#dbdfd5] bg-blanco px-margen text-oscuro">
    <Marca /><button type="button" disabled className="inline-flex h-[42px] items-center rounded-full bg-oscuro px-3 text-[13px] min-[360px]:px-5 min-[360px]:text-[15px] font-medium whitespace-nowrap text-blanco">{t.login}</button>
  </header>
}
