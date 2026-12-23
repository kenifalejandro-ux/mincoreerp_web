// src/paginas/NoEncontrada.tsx
import { Link } from 'react-router'
import t from '../contenido/NoEncontrada'
import rutas from '../contenido/rutas'
import Hero from '../secciones/Hero'
export default function NoEncontrada() { return <Hero {...t} acciones={<Link to={rutas.Inicio} className="font-bold text-lima underline underline-offset-4">{t.volver}</Link>} /> }
