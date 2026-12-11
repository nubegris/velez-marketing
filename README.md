# Descubre Vélez

Sitio estático en español. Desde esta carpeta ejecuta `python3 -m http.server 8000` y abre http://localhost:8000. No requiere instalación ni compilación.

## Editar desde GitHub

1. Abre [contenido.json](contenido.json) en la rama main y pulsa el lápiz.
2. Cambia los valores entre comillas. Mantén el orden de los cuatro temas (eventos, tradiciones, música y bocadillo). Cada elemento de `texto` es un párrafo. Para actualizar la agenda edita el primer tema.
3. En `voces` agrega objetos con `texto` y `autor`. Conserva al menos uno. Publica solo testimonios autorizados. No hay formulario ni base de datos.
4. Sube archivos a media y usa rutas relativas, por ejemplo `media/fiesta.webp`. Cambia también el texto alternativo y los créditos. Las imágenes iniciales son ilustraciones de IA, las voces son ejemplos y el MP3 es una composición digital de demostración. Al sustituir las imágenes revisa el aviso del pie y la precarga en index.html.
5. Guarda los cambios en main. Si trabajas localmente, verifica el formato con `python3 -m json.tool contenido.json` antes de subirlos.

GitHub Pages utiliza la raíz de main (Settings → Pages → Deploy from a branch). Todo el contenido del sitio es público.

En `lugares` agrega destinos con nombre, municipio, imagen, alt y descripción. En `rutas` indica el origen y las paradas en orden, con el formato «Municipio, Departamento». El sitio genera los enlaces a Google Maps con destino a Vélez.
