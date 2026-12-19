# Armendáriz Photography

Sitio web del estudio. Cada cambio en `main` se publica solo en Vercel.

## Agregar una foto

1. Sube la foto grande a `public/img/` (unos 1900 px del lado largo) y una miniatura con el mismo nombre a `public/img/t/` (unos 1000 px).
2. En `public/index.html` busca `const fotos=[` y agrega una línea:
   `['nombre-sin-extension', ancho/alto, 'Categoría', 'Descripción', '#color'],`

Categorías: Escenario, Deporte, Retrato, Ciudades, Naturaleza.
