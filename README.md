# Jaren Bailón · Linux Homelab

Portafolio de administración de servidores Linux con Jekyll y GitHub Pages. La portada se ofrece en español e inglés. Las prácticas están en español.

## Desarrollo local

Con Ruby y Bundler instalados, ejecuta `bundle install` y `bundle exec jekyll serve`. Abre http://localhost:4000.

## Añadir una práctica

Duplica una entrada en `_labs/`. Cambia el nombre, contenido, título, descripción y etiquetas. Usa valores únicos para `order` (navegación entre prácticas) y `card_order` (portada). Escribe `card_title` y `card_desc` en inglés y sus variantes con sufijo `_es` en español.

El índice, el buscador y el mapa del sitio incorporan las nuevas entradas. Si cambian las rutas de DNS, VPN o NAS, actualiza también los identificadores de `assets/rack.js`.

## Interacción

El rack ilustra tres prácticas virtuales mediante proyección ortográfica en Canvas 2D. El dibujo se actualiza al cambiar de tamaño, girar o seleccionar una práctica. Respeta la preferencia de movimiento reducido. La lista de artículos sigue disponible sin JavaScript.

Los archivos de `_profile/` están destinados a la raíz del repositorio de perfil. Jekyll omite esa carpeta.
