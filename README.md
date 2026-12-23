# Plantilla web (React + Vite + Tailwind)

Base para webs comerciales. Se sube `dist/` a SiteGround (hosting compartido con PHP).

## Empezar un proyecto nuevo
1. Copiar esta carpeta y renombrarla. `npm install`.
2. Buscar y reemplazar los marcadores: `TU EMPRESA`, `TU-DOMINIO.com`, `GTM-XXXXXXX`, `51000000000` (WhatsApp).
3. Editar `src/seo/sitio.ts` (datos de la empresa) y `src/seo/rutas.json` (título, descripción y ruta de cada página).
4. `public/api/config.example.php` → copiar como `config.php` en el servidor y completar SMTP y reCAPTCHA. **Nunca subir `config.php` al repositorio.**
5. `npm run build` genera `dist/` (incluye `api/`, `.htaccess`, `robots.txt` y `sitemap.xml`).

## Dónde cambiar cada cosa
| Qué | Dónde |
|---|---|
| Rutas de la app | `src/App.tsx` |
| Una página (solo arma bloques, ~30 líneas) | `src/paginas/` |
| SEO de una página | `src/seo/rutas.json` y `src/seo/paginas.ts` |
| Datos de la empresa y schemas | `src/seo/sitio.ts`, `src/seo/schemas.ts` |
| Colores, fuentes y modo oscuro | `src/styles/globals.css` |
| Medición (GTM, WhatsApp) | `index.html`, `src/utils/gtm.ts`, `src/utils/whatsapp.ts` |
| Formulario de contacto | `public/api/send-contacto.php` (reCAPTCHA v3 incluido) |
| Sitemap y robots | `public/sitemap.xml`, `public/robots.txt` |

## Reglas de orden
- Un componente por archivo; unas 150 líneas como máximo.
- Primera línea de cada archivo: su ruta.
- Textos fuera de los componentes (carpeta de contenido por página).
- Al agregar una página: `rutas.json` + `paginas.ts` + `sitemap.xml`.

## Optimización de peso
- `npm run optimize`: imágenes de `public/imagenes` a AVIF y WebP (768, 1280, 1920) en `public/imagenes-optim`.
- `npm run optimize:videos`.

## Pendiente de la plantilla
- Prerender con HTML completo por página (hoy `scripts/prerender.mjs` solo reescribe el `<head>`).
- Compilar y probar con `npm install` limpio.
