# Armendáriz Photography

Sitio web del estudio. Cada cambio en `main` se publica solo en Vercel.

- `generar.mjs`: las páginas, el menú y la lista de series.
- `src/`: textos de cada sección, estilos (`base.css`), código (`app.js`) y lista de fotos (`fotos.mjs`).
- `public/img/`: fotos grandes. `public/img/t/`: miniaturas con el mismo nombre.

## Agregar una foto

1. Sube la grande (unos 1900 px del lado largo) a `public/img/` y la miniatura (unos 1000 px) a `public/img/t/`.
2. Agrega una línea en `src/fotos.mjs`: `['nombre-sin-extension', ancho/alto, 'Categoría', 'Descripción', '#color'],`

Categorías: Escenario, Deporte, Retrato, Ciudades, Naturaleza.

## Agregar una serie

Agrega una línea a `series` en `generar.mjs`. La página, el menú y el mapa del sitio se arman solos.
