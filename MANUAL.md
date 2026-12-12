# Manual — Underboi

Guía corta para usar el sitio y el panel de la banda.

## El sitio

Es una página estática (sin build ni frameworks). Se abre en `index.html` o se sirve con un servidor local:

```bash
npx serve .
```

En producción está en `https://underboi.vercel.app/` y el panel en `https://underboi.vercel.app/admin.html`.

Secciones de la página:

- **Hero**: frase principal, fotos (principal/segunda) y la imagen de fondo del hero (editable desde el panel).
- **Ticker** con links.
- **Galería**: fotos con filtro (Todas / En vivo / Estudio / Nosotros) y visor con `<dialog>` (click o `Esc` para cerrar).
- **Videos**: videos de YouTube (modal con enlace).
- **Integrantes**: retratos con nombre y rol.
- **Disco**: tapa, créditos y tracklist (cada canción enlaza a Spotify).
- **En vivo**: fechas (con link a entradas cuando hay), texto y su imagen de fondo (editable desde el panel).
- **Footer** con los links: Spotify (artista), YouTube (`@UNDERBOI-cb6uv`), Instagram, Bandcamp y el disco.

## El panel (`admin.html`)

El panel edita todo el contenido como un único documento JSON. Tenés dos modos:

- **Modo local**: si `js/config.js` está vacío, no hace falta login; los cambios se guardan en el navegador (`localStorage`) y solo los ves en ese navegador.
- **Con Supabase**: configurado en `js/config.js`, pedís login (email/contraseña de un usuario creado en Supabase) y guardás en la nube.

Tabs del panel:

- **Fechas**: recitales con fecha, lugar, ciudad y estado (Anunciada / Confirmada / Entradas agotadas / Tocamos).
- **Videos**: ID o link de YouTube, título, etiqueta y subtítulo.
- **Galería**: subir fotos (archivo o URL), categoría, epígrafe y texto alternativo.
- **Integrantes**: nombre, rol, foto y texto alternativo.
- **Disco**: subtítulo, tapa, descripción, créditos y tracklist.
- **Diseño**: plantillas (Punk Zine, Blanco Crudo, Ácido, Sangre, Naranja Oxidado), colores de acento/fondo/papel y fuentes (Google Fonts + fuentes punk locales).
- **Textos y links**: hero, biografía, textos de “En vivo”, pie de página y todos los links (Spotify, YouTube, Instagram, Bandcamp).

Acciones comunes:

- **Subir/Bajar** (flechas) para reordenar; **tacho** para eliminar.
- **Subir** para agregar una fila vacía.
- **Subir** en los campos de foto también sirve para subir el archivo (se guarda en Supabase Storage o como data URL en modo local).

Guardar:

- **Guardar cambios** o `Ctrl/Cmd + S`.
- **Vista previa**: guarda el draft en el navegador y abre `index.html?preview=1` para ver el sitio con los cambios aún sin guardarlos.

## Personalización de fondos

- **Fondo del hero**: `hero.backgroundImage` (campo “Imagen de fondo del hero” en Textos y links).
- **Fondo de la sección En vivo**: `live.backgroundImage`.

## Seguridad

La `anon key` es pública por diseño; nunca pongas la `service_role` key en el sitio. Las políticas RLS (ver `supabase/schema.sql`) permiten leer el contenido sin login y escribir solo con sesión.

## Deploy en Vercel

Ya está desplegado: https://underboi.vercel.app/ (panel en /admin.html). Si hay que volver a subir:

1. Subí los cambios al repositorio de GitHub (rama main).
2. En Vercel, abrí el proyecto (se conecta solo con el repo).
3. No hace falta configurar nada: no hay build ni dependencias; Vercel sirve los archivos tal cual.

No requiere programar: los cambios en GitHub se reflejan en el dominio automáticamente.
