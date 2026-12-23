// src/contenido/ecosistemas.ts
import type { Tarjeta } from '../secciones/Tarjetas'
export type Ecosistema = {
  hero: { etiqueta: string; titulo: string; acento?: string; descripcion: string }; ruta: string; explorar: string; demo: string;
  portada?: { imagen: string; descripcion: string; etiqueta?: string };
  notaPortada?: string;
  introduccion: { etiqueta: string; titulo: string; entrada: string; notas?: string[] };
  bloques: { id: string; enlace: string; etiqueta?: string; titulo: string; entrada?: string; tarjetas?: Tarjeta[] }[];
  faq: { etiqueta: string; titulo: string; entrada?: string; preguntas: { pregunta: string; respuesta: string }[] };
  cierre: { etiqueta: string; titulo: string; entrada: string; acciones: { texto: string; url: string }[] };
}
