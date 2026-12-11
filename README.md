# Descubre Vélez

Sitio estático en español. Desde esta carpeta ejecuta `python3 -m http.server 8000` y abre http://localhost:8000. No requiere instalación ni compilación.

## Editar desde GitHub

1. Abre [contenido.json](contenido.json) en la rama main y pulsa el lápiz.
2. Cambia los valores entre comillas. Mantén el orden de los cuatro temas (eventos, tradiciones, música y bocadillo). Cada elemento de `texto` es un párrafo. Para actualizar la agenda edita el primer tema.
3. En `voces` agrega objetos con `texto` y `autor`. Conserva al menos uno. Publica solo testimonios autorizados. La selección editorial sirve de respaldo para el formulario.
4. Sube archivos a media y usa rutas relativas, por ejemplo `media/fiesta.webp`. Cambia también el texto alternativo y los créditos. Las imágenes iniciales son ilustraciones de IA, las voces son ejemplos y el MP3 es una composición digital de demostración. Al sustituir las imágenes revisa el aviso del pie y la precarga en index.html.
5. Guarda los cambios en main. Si trabajas localmente, verifica el formato con `python3 -m json.tool contenido.json` antes de subirlos.

GitHub Pages utiliza la raíz de main (Settings → Pages → Deploy from a branch). Todo el contenido del sitio es público.

En `lugares` agrega destinos con nombre, municipio, imagen, alt y descripción. En `rutas` indica el origen y las paradas en orden, con el formato «Municipio, Departamento». El sitio genera los enlaces a Google Maps con destino a Vélez.

## Activar Voces de Vélez

1. Crea una [hoja privada nueva](https://sheets.new). No la publiques ni la compartas con visitantes.
2. En Extensiones → Apps Script, reemplaza el contenido del editor por [Voces.gs](Voces.gs), guarda y ejecuta `configurar` una sola vez. Autoriza el acceso. Aparecerá la pestaña Voces.
3. En Implementar → Nueva implementación → Aplicación web, ejecuta como propietario y permite acceso a cualquier persona, incluso sin iniciar sesión. Copia la URL pública que termina en /exec. En una ventana privada debe devolver `[]`. Si tu organización impide el acceso anónimo, esta opción no funcionará.
4. Pega esa URL en `vocesURL` en contenido.json y guarda en main. Si está vacía, el formulario permanece oculto. Nunca subas credenciales.
5. Envía un comentario de prueba. Verifica que aparezca en la hoja y que todavía no sea público. Marca Publicar y recarga el sitio. Desmarca para retirarlo o elimina la fila para borrar los datos. Se muestran los últimos 100 aprobados y las voces editoriales. Los ejemplos se ocultan al recibir aprobaciones.

El enlace de la aplicación es público y acepta envíos anónimos. Revisa periódicamente la hoja, elimina spam y datos personales, y controla las cuotas de Apps Script. No guardes otros datos en la pestaña Voces.
