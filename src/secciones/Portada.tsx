// src/secciones/Portada.tsx
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { beneficiosPortada } from '../contenido/Inicio'
import BotonDemo from '../global/BotonDemo'
import Icono from '../global/Icono'
import BeneficiosPortada from './BeneficiosPortada'
import Hero from './Hero'
export const fondosPortada = {
  mina: 'bg-[linear-gradient(90deg,rgb(5_12_14/.66),rgb(5_12_14/.34)_34%,transparent_60%),linear-gradient(180deg,rgb(5_12_14/.212),transparent_24%,transparent_62%,rgb(5_12_14/.62)),url(/maqueta/f5ccbd3758-mincore-mine-hero.png)] bg-[position:center_40%]',
  servicios: 'bg-[linear-gradient(90deg,rgb(13_23_25/.91),rgb(13_23_25/.74)_50%,rgb(13_23_25/.56)),url(/maqueta/03612d3737-portada_hero.png)] bg-[position:center_30%]',
  transporte: 'bg-[linear-gradient(90deg,rgb(10_14_12/.86),rgb(10_14_12/.55)_42%,rgb(10_14_12/.08)_72%),linear-gradient(180deg,rgb(9_13_11/.3),transparent_35%,rgb(9_13_11/.54)),url(/maqueta/f827841bc0-portada-camion.webp)] bg-[position:74%_50%]',
  pymes: 'bg-[linear-gradient(90deg,rgb(5_12_14/.66),rgb(5_12_14/.34)_34%,transparent_60%),linear-gradient(180deg,rgb(5_12_14/.212),transparent_24%,transparent_62%,rgb(5_12_14/.62)),url(/maqueta/0b981fc53f-portada-mincore.webp)] bg-[position:center_40%]',
}
export default function Portada({ textos, foto, explorar, destino, prueba = beneficiosPortada, demo, destinoDemo, familia = 'portada', capa }: {
  textos: { etiqueta: string; titulo: string; acento: string; descripcion: string }; foto: keyof typeof fondosPortada; explorar: string; destino: string; prueba?: typeof beneficiosPortada; demo?: string; destinoDemo?: string; familia?: 'portada' | 'servicios'; capa?: ReactNode;
}) {
  return <Hero {...textos} capa={capa} variante={familia} fondo={fondosPortada[foto]} debajo={<BeneficiosPortada {...prueba} />} acciones={<>
    <BotonDemo texto={demo} url={destinoDemo} /><Link to={destino} className="inline-flex items-center gap-1 border-b border-blanco text-sm hover:border-lima hover:text-lima">{explorar}<Icono tipo="derecha" clase="size-[18px]" /></Link>
  </>} />
}
