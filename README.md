# UNDERBOI — sitio web

Página estática de una sola pantalla para la banda de hardcore punk **Underboi** (Villa Mercedes, San Luis, Argentina), con un panel para que la banda edite el contenido sin tocar código.

## Manual

Guía de uso del sitio y del panel: [`MANUAL.md`](MANUAL.md).

## Archivos

```
index.html            Página completa
admin.html            Panel de la banda
css/styles.css        Estilos del sitio
css/admin.css         Estilos del panel
js/config.js          Configuración de Supabase (empezar acá)
js/content.js         Contenido por defecto del sitio
js/site.js            Carga el contenido guardado y dibuja las secciones
js/main.js            Menú móvil, galería con visor, videos, animaciones
js/admin.js           Editor del panel
favicon.svg           Ícono
img/                  Fotos provistas por la banda
  somos/              Retratos y fotos de la banda
  estudio/            Fotos de grabación
  otras/              Fotos en vivo / collage
  disco/              Tapa del disco
supabase/schema.sql   Tabla, permisos y bucket para Supabase
```

## Ver la página

La forma más simple es abrir `index.html` con doble clic. Para que los reproductores de Spotify y YouTube funcionen sin restricciones del navegador, conviene servirla con un servidor local:

```bash
npx serve .
```

Después abrí `http://localhost:3000` (o el puerto que muestre `serve`).

## Panel de la banda

El panel está en **`/admin.html`**. Tiene secciones para:

- **Fechas**: recitales con fecha, lugar, ciudad, estado y link de entradas.
- **Videos**: ID o link de YouTube, título, etiqueta y subtítulo.
- **Galería**: subir fotos o pegar una URL, categoría (en vivo / estudio / nosotros), epígrafe y texto alternativo.
- **Integrantes**: nombre, rol y foto.
- **Disco**: tapa, subtítulo, descripción, créditos y tracklist.
- **Diseño**: plantilla visual, color de acento, fondo, color papel y fuentes (Google Fonts + fuentes punk locales).
- **Textos y links**: hero, biografía, textos de “En vivo”, pie de página y todas las redes.

Arriba a la derecha está **Guardar cambios** (o `Ctrl/Cmd + S`). El orden de las listas se cambia con las flechas; el tacho elimina.

### Modo local (sin Supabase)

Mientras `js/config.js` esté vacío, el panel funciona en **modo local**: los cambios se guardan en el navegador (`localStorage`) y se ven solo en esa computadora y ese navegador. Sirve para probar todo antes de publicar.

Las fotos subidas en modo local se guardan como data URL y tienen un límite de 1,2 MB. Con Supabase configurado se suben originales al bucket `media`.

### Conectar Supabase (recomendado)

1. Creá un proyecto en [supabase.com](https://supabase.com).
2. Abrí **SQL Editor**, pegá el contenido de `supabase/schema.sql` y ejecutalo. Crea:
   - la tabla `public.site_content` (una sola fila con todo el contenido en JSON),
   - las políticas RLS: lectura pública, escritura solo para usuarios logueados,
   - el bucket público `media` para las fotos.
3. En **Authentication → Users → Add user**, creá un usuario por cada persona de la banda (email + contraseña). Marcá el email como confirmado; no hace falta que usen un correo real para recibir mails, pero sí uno que recuerden para entrar.
4. En **Project Settings → API**, copiá:
   - `Project URL` → `supabaseUrl`
   - `anon public` key → `supabaseAnonKey`

   Y completalos en `js/config.js`:

   ```js
   window.UNDERBOI_CONFIG = {
     supabaseUrl: "https://xxxxxxxx.supabase.co",
     supabaseAnonKey: "eyJhbGciOi...",
     contentTable: "site_content",
     contentRow: 1,
     storageBucket: "media",
   };
   ```

5. Abrí el sitio y `admin.html` de nuevo. El panel ahora pide login y guarda en la nube. La primera vez que guardes se crea la fila `id = 1`.

> La `anon key` es pública y está pensada para ir en el navegador. **Nunca** pongas la `service_role` key en el sitio. Las políticas RLS del `schema.sql` son las que impiden que alguien sin login escriba.

## Publicar en Vercel

1. Subí la carpeta a un repositorio de GitHub (o arrastrá la carpeta en Vercel).
2. En Vercel, **Add New → Project** e importá el repo.
3. Framework preset: **Other**. Build command: vacío. Output directory: `.` (raíz del repo).
4. Deploy. No hay build ni dependencias: Vercel sirve los archivos tal cual.
5. Cuando tengas el dominio, cambiá `og:image` en `index.html` por la URL absoluta de la foto principal (`https://tudominio.com/img/otras/igexport-DfBlKIBjhiV.jpg`) para que se vea bien al compartir el link.

El panel queda en `https://tudominio.com/admin.html`. Tiene `noindex, nofollow` para que no aparezca en buscadores, pero igual conviene no linkearlo desde otro lado que no sea el pie del sitio (ya está el link “Panel de la banda”).

## Cómo funciona el contenido

- `js/content.js` tiene el contenido por defecto y es la fuente de verdad inicial. Si algo no está guardado todavía, el sitio usa estos valores.
- `js/site.js` lee primero Supabase (si está configurado); si no hay conexión o fila guardada, usa la copia en caché del navegador y, al final, los valores por defecto. Después vuelve a dibujar tracklist, videos, integrantes, galería, fechas y textos.
- El panel guarda **todo** el contenido como un único documento JSON. Es simple y alcanza para el tamaño del sitio.

## Detalles técnicos

- Tipografías: Anton (títulos), Archivo (texto), Space Mono (etiquetas), vía Google Fonts. Si preferís no depender de Google, se pueden descargar y servir localmente.
- Las fotos se usan directamente desde `img/`; no hay proceso de compilación ni optimización.
- El visor de fotos y el reproductor de video usan `<dialog>` nativo y se cierran con `Esc`.
- Respeta `prefers-reduced-motion`.
- El sitio público no carga el SDK de Supabase: usa `fetch` contra la API REST. El panel sí carga `supabase-js` desde CDN para el login y las subidas.
- Sin frameworks, sin build, sin dependencias locales.
