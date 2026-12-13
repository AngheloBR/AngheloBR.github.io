# Jaren Bailon · Linux Homelab

Portafolio de administración de servidores Linux con Jekyll y GitHub Pages. La portada se ofrece en español e inglés. Las prácticas están en español.

## Desarrollo local

Con Ruby y Bundler instalados, ejecuta `bundle install` y `bundle exec jekyll serve`. Abre http://localhost:4000.

## Añadir una práctica

Duplica una entrada en `_labs/`. Cambia el nombre, contenido, título, descripción y etiquetas. El campo numérico `order` define tanto la posición en la portada como la navegación entre artículos. Usa un valor único. Escribe `card_title` y `card_desc` en inglés y sus variantes con sufijo `_es` en español.

El índice, el buscador y el mapa del sitio incorporan las nuevas entradas. Si cambian las rutas de DNS, VPN, SSH o NAS, actualiza también los identificadores de `assets/rack.js`.

## Interacción

El rack de Three.js muestra cuatro prácticas. React 18 gestiona la selección y los enlaces. Las dependencias se sirven localmente. Si WebGL no está disponible, se muestra una imagen del modelo y se mantienen los controles de navegación. El dibujo se actualiza al cambiar de tamaño, girar o seleccionar una práctica. Respeta la preferencia de movimiento reducido. La lista de artículos sigue disponible sin JavaScript.

Los archivos `_profile/README.md` y `_profile/banner.jpg` están destinados a la raíz del repositorio de perfil. Jekyll omite esa carpeta.
