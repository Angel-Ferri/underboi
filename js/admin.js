/* ==========================================================================
   UNDERBOI — Panel de la banda
   --------------------------------------------------------------------------
   Editor de contenido. Funciona de dos maneras:
   - Con Supabase configurado en js/config.js: login y guardado en la nube.
   - Sin Supabase: modo local, guarda en el navegador para previsualizar.
   ========================================================================== */

(() => {
  "use strict";

  const CONFIG = window.UNDERBOI_CONFIG || {};
  const DEFAULTS = window.UNDERBOI_DEFAULTS || {};
  const STORAGE_KEY = window.UNDERBOI_STORAGE_KEY || "underboi:content:v1";
  const TABLE = CONFIG.contentTable || "site_content";
  const ROW = CONFIG.contentRow || 1;
  const BUCKET = CONFIG.storageBucket || "media";
  const hasSupabase = Boolean(CONFIG.supabaseUrl && CONFIG.supabaseAnonKey);

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const esc = (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  const pad = (n) => String(n).padStart(2, "0");

  const clone = (value) => JSON.parse(JSON.stringify(value));

  function isPlainObject(value) {
    return value && typeof value === "object" && !Array.isArray(value);
  }

  function deepMerge(base, override) {
    if (Array.isArray(override)) return override.slice();
    if (!isPlainObject(override)) return override === undefined ? base : override;
    const out = isPlainObject(base) ? { ...base } : {};
    Object.keys(override).forEach((key) => {
      out[key] = deepMerge(out[key], override[key]);
    });
    return out;
  }

  function getPath(object, path) {
    return String(path)
      .split(".")
      .reduce((value, key) => (value == null ? undefined : value[key]), object);
  }

  function setPath(object, path, value) {
    const keys = String(path).split(".");
    let target = object;
    keys.slice(0, -1).forEach((key) => {
      if (target[key] == null) target[key] = /^\d+$/.test(key) ? [] : {};
      target = target[key];
    });
    target[keys[keys.length - 1]] = value;
  }

  function extractYouTubeId(value) {
    const raw = String(value || "").trim();
    const match = raw.match(
      /(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([A-Za-z0-9_-]{11})/
    );
    return match ? match[1] : raw;
  }

  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("No se pudo leer el archivo."));
      reader.readAsDataURL(file);
    });
  }

  const TAB_INFO = {
    fechas: ["Fechas", "Agregá recitales, cambiá lugares y estados."],
    videos: ["Videos", "Videos de YouTube, visualizers y registros en vivo."],
    galeria: ["Galería", "Subí fotos, ordenalas y elegí en qué sección aparecen."],
    integrantes: ["Integrantes", "Nombres, roles y fotos de la banda."],
    disco: ["Disco", "Tapa, créditos y tracklist del último lanzamiento."],
    diseno: ["Diseño", "Plantilla, colores y fuentes del sitio."],
    textos: ["Textos y links", "La voz del sitio y todas las redes en un solo lugar."],
  };

  const AUTH_ERRORS = {
    "Invalid login credentials": "Email o contraseña incorrectos.",
    "Email not confirmed":
      "El email todavía no está confirmado. Avisale a quien administra Supabase.",
    "Failed to fetch":
      "No se pudo conectar con Supabase. Revisá la URL del proyecto y tu conexión.",
  };

  /* Estado ---------------------------------------------------------------- */
  let state = null;
  let client = null;
  let session = null;
  let started = false;
  let dirty = false;
  let galleryFilter = "todas";
  let toastTimer = null;

  const isCloud = () => hasSupabase && Boolean(client);

  /* Utilidades de UI ------------------------------------------------------ */
  function toast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-on"), 3800);
  }

  function markDirty() {
    dirty = true;
    const el = $("#save-state");
    if (!el) return;
    el.textContent = "Cambios sin guardar";
    el.classList.add("is-dirty");
    el.classList.remove("is-saved");
  }

  function markSaved(message) {
    dirty = false;
    const el = $("#save-state");
    if (el) {
      el.textContent = message;
      el.classList.remove("is-dirty");
      el.classList.add("is-saved");
    }
    const last = $("#last-saved");
    if (last) {
      const time = new Date().toLocaleTimeString("es-AR", {
        hour: "2-digit",
        minute: "2-digit",
      });
      last.textContent = `Último guardado: ${time}`;
    }
  }

  function showPanel(tab) {
    const info = TAB_INFO[tab] || TAB_INFO.fechas;
    $$(".tab-item").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.tab === tab);
    });
    $$(".panel").forEach((panel) => {
      panel.hidden = panel.dataset.panel !== tab;
    });
    $("#panel-eyebrow").textContent = "Panel de la banda";
    $("#panel-title").textContent = info[0];
    $("#panel-hint").textContent = info[1];
    if (history.replaceState) history.replaceState(null, "", `#${tab}`);
  }

  function updateCounts() {
    const counts = {
      shows: state.live?.shows?.length || 0,
      videos: state.videos?.items?.length || 0,
      gallery: state.gallery?.items?.length || 0,
      members: state.band?.members?.length || 0,
      tracks: state.album?.tracks?.length || 0,
    };
    Object.entries(counts).forEach(([key, value]) => {
      const el = $(`[data-count="${key}"]`);
      if (el) el.textContent = String(value);
    });
  }

  /* Campos ---------------------------------------------------------------- */
  function field(label, path, value, options = {}) {
    const {
      type = "text",
      placeholder = "",
      full = false,
      span2 = false,
      textarea = false,
      hint = "",
    } = options;
    const classes = ["field"];
    if (full) classes.push("field--full");
    if (span2) classes.push("span-2");
    const labelHtml = `<span>${esc(label)}${hint ? ` <em>${esc(hint)}</em>` : ""}</span>`;
    const control = textarea
      ? `<textarea data-path="${esc(path)}" rows="3" placeholder="${esc(
          placeholder
        )}">${esc(value)}</textarea>`
      : `<input type="${type}" data-path="${esc(path)}" value="${esc(
          value
        )}" placeholder="${esc(placeholder)}">`;
    return `<label class="${classes.join(" ")}">${labelHtml}${control}</label>`;
  }

  function selectField(label, path, value, options) {
    const opts = options
      .map(
        (option) =>
          `<option value="${esc(option.value)}"${
            option.value === value ? " selected" : ""
          }>${esc(option.label)}</option>`
      )
      .join("");
    return `<label class="field"><span>${esc(label)}</span><select data-path="${esc(
      path
    )}">${opts}</select></label>`;
  }

  function checkField(label, path, checked) {
    return `<label class="field field--check"><input type="checkbox" data-path="${esc(
      path
    )}"${checked ? " checked" : ""}><span>${esc(label)}</span></label>`;
  }

  function mediaField(label, path, value, options = {}) {
    const { full = true, preview = true } = options;
    const src = String(value || "").trim();
    const previewHtml = preview
      ? `<img class="row-preview${src ? "" : " is-empty"}" data-preview="${esc(path)}" ${src ? `src="${esc(src)}"` : ""} alt="" loading="lazy" onerror="this.classList.add('is-empty');this.removeAttribute('src')" onload="this.classList.toggle('is-empty',!this.getAttribute('src'))">`
      : "";
    return `<div class="field ${full ? "field--full" : ""}">
        <span>${esc(label)}</span>
        <div class="media-field">
          <input type="text" data-path="${esc(path)}" value="${esc(value)}" placeholder="https://… o img/…">
          <label class="upload">
            Subir
            <input type="file" accept="image/*" data-upload="${esc(path)}">
          </label>
        </div>
        ${previewHtml}
      </div>`;
  }

  function tools(index) {
    return `<div class="row__tools">
        <button class="icon-btn" type="button" data-action="up" data-index="${index}" title="Subir" aria-label="Subir">
          <svg class="icon" aria-hidden="true"><use href="#i-up"></use></svg>
        </button>
        <button class="icon-btn" type="button" data-action="down" data-index="${index}" title="Bajar" aria-label="Bajar">
          <svg class="icon" aria-hidden="true"><use href="#i-down"></use></svg>
        </button>
        <button class="icon-btn icon-btn--danger" type="button" data-action="remove" data-index="${index}" title="Eliminar" aria-label="Eliminar">
          <svg class="icon" aria-hidden="true"><use href="#i-trash"></use></svg>
        </button>
      </div>`;
  }

  /* Render: fechas -------------------------------------------------------- */
  function renderShows() {
    const list = $("#list-shows");
    const shows = state.live?.shows || [];
    if (!shows.length) {
      list.innerHTML = `<p class="empty">No hay fechas cargadas. El sitio va a mostrar “Anunciando en Instagram”.</p>`;
      return;
    }
    list.innerHTML = shows
      .map(
        (show, index) => `<article class="row" data-row="shows" data-index="${index}">
          <div class="row__body">
            <div class="row__top"><span class="index">${pad(index + 1)}</span></div>
            <div class="row__fields">
              ${field("Fecha", `live.shows.${index}.date`, show.date, { type: "date" })}
              ${field("Lugar / festival", `live.shows.${index}.venue`, show.venue, {
                placeholder: "Calle Angosta Rock",
              })}
              ${field("Ciudad", `live.shows.${index}.city`, show.city, {
                placeholder: "Villa Mercedes, San Luis",
              })}
              ${selectField("Estado", `live.shows.${index}.status`, show.status, [
                { value: "anunciada", label: "Anunciada" },
                { value: "confirmada", label: "Confirmada" },
                { value: "agotada", label: "Entradas agotadas" },
                { value: "pasada", label: "Tocamos (ya pasó)" },
              ])}
              ${field(
                "Link de entradas (opcional)",
                `live.shows.${index}.link`,
                show.link,
                { span2: true, placeholder: "https://…" }
              )}
            </div>
          </div>
          ${tools(index)}
        </article>`
      )
      .join("");
  }

  /* Render: videos -------------------------------------------------------- */
  function renderVideos() {
    const list = $("#list-videos");
    const items = state.videos?.items || [];
    if (!items.length) {
      list.innerHTML = `<p class="empty">No hay videos cargados.</p>`;
      return;
    }
    list.innerHTML = items
      .map(
        (video, index) => `<article class="row" data-row="videos" data-index="${index}">
          <div class="row__body">
            <div class="row__top"><span class="index">${pad(index + 1)}</span></div>
            <div class="row__fields">
              ${field("Video de YouTube", `videos.items.${index}.id`, video.id, {
                span2: true,
                placeholder: "ID o link de YouTube",
              })}
              ${field("Título", `videos.items.${index}.title`, video.title, {
                placeholder: "El Final",
              })}
              ${field("Etiqueta", `videos.items.${index}.tag`, video.tag, {
                placeholder: "Videoclip",
              })}
              ${field("Subtítulo", `videos.items.${index}.sub`, video.sub, {
                span2: true,
                placeholder: "Videoclip oficial · 2026",
              })}
              ${checkField("Destacado (ocupa dos columnas)", `videos.items.${index}.featured`, video.featured)}
            </div>
          </div>
          ${tools(index)}
        </article>`
      )
      .join("");
  }

  /* Render: galería ------------------------------------------------------- */
  function renderGallery() {
    const list = $("#list-gallery");
    const items = state.gallery?.items || [];

    $$("#gallery-filter .chip").forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.filter === galleryFilter);
    });

    const visible = items
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => galleryFilter === "todas" || item.category === galleryFilter);

    if (!visible.length) {
      list.innerHTML = `<p class="empty">No hay fotos en esta categoría.</p>`;
      return;
    }

    list.innerHTML = visible
      .map(
        ({ item, index }) => `<article class="gallery-row" data-row="gallery" data-index="${index}">
          <img class="gallery-row__thumb" src="${esc(item.src)}" alt="" loading="lazy" data-preview="gallery.items.${index}.src">
          <div class="gallery-row__fields">
            ${field("Epígrafe", `gallery.items.${index}.caption`, item.caption, {
              placeholder: "En vivo · Villa Mercedes",
            })}
            ${selectField("Categoría", `gallery.items.${index}.category`, item.category, [
              { value: "vivo", label: "En vivo" },
              { value: "estudio", label: "Estudio" },
              { value: "nosotros", label: "Nosotros" },
            ])}
            ${mediaField("Foto (URL o subida)", `gallery.items.${index}.src`, item.src, { preview: false })}
            ${field("Texto alternativo", `gallery.items.${index}.alt`, item.alt, {
              span2: true,
              placeholder: "Descripción para lectores de pantalla",
            })}
          </div>
          <div class="gallery-row__tools">
            <button class="icon-btn" type="button" data-action="up" data-index="${index}" aria-label="Subir">
              <svg class="icon" aria-hidden="true"><use href="#i-up"></use></svg>
            </button>
            <button class="icon-btn" type="button" data-action="down" data-index="${index}" aria-label="Bajar">
              <svg class="icon" aria-hidden="true"><use href="#i-down"></use></svg>
            </button>
            <button class="icon-btn icon-btn--danger" type="button" data-action="remove" data-index="${index}" aria-label="Eliminar">
              <svg class="icon" aria-hidden="true"><use href="#i-trash"></use></svg>
            </button>
          </div>
        </article>`
      )
      .join("");
  }

  /* Render: integrantes --------------------------------------------------- */
  function renderMembers() {
    const list = $("#list-members");
    const members = state.band?.members || [];
    if (!members.length) {
      list.innerHTML = `<p class="empty">No hay integrantes cargados.</p>`;
      return;
    }
    list.innerHTML = members
      .map(
        (member, index) => `<article class="row" data-row="members" data-index="${index}">
          <div class="row__body">
            <div class="row__top"><span class="index">${pad(index + 1)}</span></div>
            <div class="row__fields">
              ${field("Nombre", `band.members.${index}.name`, member.name, {
                span2: true,
                placeholder: "Valentín Guevara",
              })}
              ${field("Rol", `band.members.${index}.role`, member.role, {
                span2: true,
                placeholder: "Voz y guitarra",
              })}
              ${mediaField("Foto", `band.members.${index}.photo`, member.photo)}
              ${field("Texto alternativo", `band.members.${index}.alt`, member.alt, {
                span2: true,
                placeholder: "Retrato de…",
              })}
            </div>
          </div>
          ${tools(index)}
        </article>`
      )
      .join("");
  }

  /* Render: disco --------------------------------------------------------- */
  function renderAlbum() {
    const album = state.album || {};
    $("#album-fields").innerHTML = `<div class="form-grid">
        ${field("Subtítulo del disco", "album.kicker", album.kicker, {
          full: true,
          placeholder: "Primer disco · 21 nov 2026 · 30:10",
        })}
        ${mediaField("Tapa", "album.cover", album.cover)}
        ${field("Texto alternativo de la tapa", "album.coverAlt", album.coverAlt, {
          full: true,
        })}
        ${field("Descripción", "album.description", album.description, {
          full: true,
          textarea: true,
        })}
        ${field("Créditos", "album.credits", album.credits, {
          full: true,
          textarea: true,
        })}
      </div>`;

    const list = $("#list-tracks");
    const tracks = album.tracks || [];
    if (!tracks.length) {
      list.innerHTML = `<p class="empty">No hay canciones cargadas.</p>`;
      return;
    }
    list.innerHTML = tracks
      .map(
        (track, index) => `<article class="row" data-row="tracks" data-index="${index}">
          <div class="row__body">
            <div class="row__top"><span class="index">${pad(index + 1)}</span></div>
            <div class="row__fields">
              ${field("Canción", `album.tracks.${index}.title`, track.title, {
                span2: true,
                placeholder: "Nuevas Guerras",
              })}
              ${field("Duración", `album.tracks.${index}.duration`, track.duration, {
                placeholder: "3:29",
              })}
              ${field("Link", `album.tracks.${index}.url`, track.url, {
                span2: true,
                placeholder: "https://open.spotify.com/track/…",
              })}
            </div>
          </div>
          ${tools(index)}
        </article>`
      )
      .join("");
  }

  /* Render: diseño -------------------------------------------------------- */
  function colorField(label, path, value) {
    const safe = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(String(value || "")) ? value : "#000000";
    return `<label class="field field--color">
        <span>${esc(label)}</span>
        <div class="color-input">
          <input type="color" data-path="${esc(path)}" data-color="${esc(path)}" value="${esc(safe)}">
          <input type="text" data-color-text="${esc(path)}" value="${esc(value || "")}" placeholder="#ff3b30" maxlength="7">
        </div>
      </label>`;
  }

  function fontSelect(label, path, value, options) {
    const opts = options
      .map((name) => `<option value="${esc(name)}"${name === value ? " selected" : ""}>${esc(name)}</option>`)
      .join("");
    return `<label class="field"><span>${esc(label)}</span><select data-path="${esc(path)}">${opts}</select></label>`;
  }

  function renderDesign() {
    const theme = state.theme || (window.UNDERBOI_DEFAULTS && window.UNDERBOI_DEFAULTS.theme) || {};
    const presets = window.UNDERBOI_THEME_PRESETS || {};
    const fonts = window.UNDERBOI_FONT_OPTIONS || { display: [], body: [], mono: [] };
    const current = theme.template || "punk-zine";

    const presetCards = Object.entries(presets)
      .map(([id, preset]) => {
        const active = id === current ? " is-active" : "";
        return `<button class="preset${active}" type="button" data-preset="${esc(id)}">
          <span class="preset__swatches">
            <span style="background:${esc(preset.bg)}"></span>
            <span style="background:${esc(preset.accent)}"></span>
            <span style="background:${esc(preset.paper)}"></span>
          </span>
          <span class="preset__name">${esc(preset.name)}</span>
          <span class="preset__meta">${esc(preset.fontDisplay)} / ${esc(preset.fontBody)}</span>
        </button>`;
      })
      .join("");

    $("#design-fields").innerHTML = `
      <div class="presets" id="theme-presets">${presetCards}</div>
      <h3 class="subhead">Colores</h3>
      <div class="form-grid">
        ${colorField("Color de acento", "theme.accent", theme.accent)}
        ${colorField("Fondo", "theme.bg", theme.bg)}
        ${colorField("Color papel/claro", "theme.paper", theme.paper)}
      </div>
      <h3 class="subhead">Fuentes</h3>
      <div class="form-grid">
        ${fontSelect("Títulos", "theme.fontDisplay", theme.fontDisplay, fonts.display, window.UNDERBOI_LOCAL_FONTS)}
        ${fontSelect("Texto", "theme.fontBody", theme.fontBody, fonts.body, window.UNDERBOI_LOCAL_FONTS)}
        ${fontSelect("Etiquetas / mono", "theme.fontMono", theme.fontMono, fonts.mono, window.UNDERBOI_LOCAL_FONTS)}
      </div>
      <p class="panel__hint" style="padding-top:14px">Tip: elegí una plantilla como base y después ajustá lo que quieras. Si querés volver al look original, elegí “Punk Zine”.</p>
    `;
  }

  /* Render: textos -------------------------------------------------------- */
  function renderTexts() {
    const { hero = {}, band = {}, live = {}, footer = {} } = state;
    $("#text-fields").innerHTML = `<div class="form-grid">
        ${field("Frase principal (hero)", "hero.lead", hero.lead, {
          full: true,
          textarea: true,
        })}
        ${field("Etiqueta del hero", "hero.badge", hero.badge, {
          placeholder: "LP 01 — 2026",
        })}
        ${mediaField("Foto principal", "hero.mainImage", hero.mainImage)}
        ${mediaField("Foto secundaria", "hero.subImage", hero.subImage)}
        ${mediaField("Imagen de fondo del hero", "hero.backgroundImage", hero.backgroundImage)}
        ${field("Alt de la foto principal", "hero.mainAlt", hero.mainAlt, {
          span2: true,
        })}
        ${field("Alt de la foto secundaria", "hero.subAlt", hero.subAlt, {
          span2: true,
        })}
        ${field("La banda: entrada", "band.lead", band.lead, {
          full: true,
          textarea: true,
        })}
        ${field("La banda: texto", "band.text", band.text, {
          full: true,
          textarea: true,
        })}
        ${field("En vivo: texto", "live.lead", live.lead, {
          full: true,
          textarea: true,
        })}
        ${field("En vivo: texto sin fechas", "live.emptyNote", live.emptyNote, {
          full: true,
        })}
        ${mediaField("En vivo: imagen de fondo", "live.backgroundImage", live.backgroundImage)}
        ${field("Pie de página", "footer.about", footer.about, {
          full: true,
          textarea: true,
        })}
      </div>`;

    const { links = {} } = state;
    $("#link-fields").innerHTML = `<div class="form-grid">
        ${field("Spotify (artista)", "links.spotifyArtist", links.spotifyArtist)}
        ${field("Spotify (embed)", "links.spotifyEmbed", links.spotifyEmbed)}
        ${field("YouTube", "links.youtube", links.youtube)}
        ${field("Instagram", "links.instagram", links.instagram)}
        ${field("Bandcamp", "links.bandcamp", links.bandcamp)}
        ${field("Bandcamp (disco)", "links.bandcampAlbum", links.bandcampAlbum)}
      </div>`;
  }

  function renderAll() {
    renderShows();
    renderVideos();
    renderGallery();
    renderMembers();
    renderAlbum();
    renderDesign();
    renderTexts();
    updateCounts();
    if (typeof window.UNDERBOI_APPLY_THEME === "function") {
      window.UNDERBOI_APPLY_THEME(state.theme || {});
    }
  }

  /* Sincronización de formularios ----------------------------------------- */
  function sync() {
    $$("[data-path]").forEach((el) => {
      let value;
      if (el.type === "checkbox") value = el.checked;
      else value = el.value;
      if (/^videos\.items\.\d+\.id$/.test(el.dataset.path)) {
        value = extractYouTubeId(value);
        if (value && value !== el.value) el.value = value;
      }
      setPath(state, el.dataset.path, value);
    });
  }

  function listFor(kind) {
    if (kind === "shows") return state.live.shows;
    if (kind === "videos") return state.videos.items;
    if (kind === "gallery") return state.gallery.items;
    if (kind === "members") return state.band.members;
    if (kind === "tracks") return state.album.tracks;
    return null;
  }

  function addItem(kind) {
    sync();
    if (kind === "shows") {
      state.live.shows.push({
        date: "",
        venue: "",
        city: "",
        status: "anunciada",
        link: "",
      });
    } else if (kind === "videos") {
      state.videos.items.push({
        id: "",
        title: "",
        sub: "",
        tag: "Video",
        featured: false,
      });
    } else if (kind === "gallery") {
      state.gallery.items.unshift({
        category: galleryFilter === "todas" ? "vivo" : galleryFilter,
        caption: "Nueva foto",
        src: "img/otras/igexport-DfBlKIBjhiV.jpg",
        alt: "Underboi en vivo",
      });
    } else if (kind === "members") {
      state.band.members.push({ name: "", role: "", photo: "", alt: "" });
    } else if (kind === "tracks") {
      state.album.tracks.push({ title: "", duration: "", url: "" });
    }
    markDirty();
    renderAll();
  }

  function moveItem(list, index, direction) {
    const next = index + direction;
    if (!list || next < 0 || next >= list.length) return false;
    const [item] = list.splice(index, 1);
    list.splice(next, 0, item);
    return true;
  }

  function removeItem(list, index) {
    if (!list || index < 0 || index >= list.length) return false;
    const label =
      list[index]?.title || list[index]?.name || list[index]?.caption || "este ítem";
    if (!window.confirm(`¿Eliminar ${label}?`)) return false;
    list.splice(index, 1);
    return true;
  }

  function findListByRow(rowName) {
    return listFor(rowName);
  }

  /* Guardar --------------------------------------------------------------- */
  async function save() {
    sync();

    if (isCloud()) {
      if (!session) {
        toast("La sesión venció. Volvé a ingresar.");
        return;
      }
      const button = $("#save");
      button.disabled = true;
      button.textContent = "Guardando…";
      const { error } = await client.from(TABLE).upsert(
        {
          id: ROW,
          data: state,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "id" }
      );
      button.disabled = false;
      button.textContent = "Guardar cambios";
      if (error) {
        toast(`No se pudo guardar: ${error.message}`);
        return;
      }
      markSaved("Guardado en Supabase ✓");
      toast("Listo. Los cambios ya están publicados.");
      return;
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      markSaved("Guardado en este navegador ✓");
      toast("Guardado local. Abrí el sitio en esta misma compu para verlo.");
    } catch (error) {
      toast("No hay espacio para guardar. Probá con fotos más livianas.");
    }
  }

  /* Subida de imágenes ---------------------------------------------------- */
  async function handleUpload(input) {
    const file = input.files && input.files[0];
    if (!file) return;
    const path = input.dataset.upload;
    const wrapper = input.closest(".media-field");
    const textInput = wrapper ? $("[data-path]", wrapper) : null;
    const label = input.closest(".upload");

    if (!file.type.startsWith("image/")) {
      toast("El archivo tiene que ser una imagen.");
      return;
    }

    label?.classList.add("is-busy");
    try {
      let url;
      if (isCloud() && session) {
        const extension = (file.name.split(".").pop() || "jpg").toLowerCase();
        const safe = path.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
        const fileName = `${safe}-${Date.now()}.${extension}`;
        const { error } = await client.storage.from(BUCKET).upload(fileName, file, {
          cacheControl: "3600",
          upsert: true,
        });
        if (error) throw error;
        const { data } = client.storage.from(BUCKET).getPublicUrl(fileName);
        url = data.publicUrl;
      } else {
        if (file.size > 1200000) {
          throw new Error(
            "En modo local la imagen tiene que pesar menos de 1,2 MB. Configurá Supabase para subir originales."
          );
        }
        url = await fileToDataUrl(file);
      }

      if (textInput) textInput.value = url;
      setPath(state, path, url);
      $("[data-preview]").forEach((img) => {
        if (img.dataset.preview === path) { img.src = url; img.classList.remove("is-empty"); }
      });
      markDirty();
      toast("Imagen lista. Acordate de guardar los cambios.");
    } catch (error) {
      toast(error.message || "No se pudo subir la imagen.");
    } finally {
      label?.classList.remove("is-busy");
      input.value = "";
    }
  }

  /* Login y arranque ------------------------------------------------------ */
  function showLogin(message = "") {
    $("#login").hidden = false;
    $("#admin").hidden = true;
    const error = $("#login-error");
    if (error) error.textContent = message;
    setTimeout(() => $("#login-email")?.focus(), 60);
  }

  function startEditor(data) {
    if (started) return;
    started = true;
    state = deepMerge(clone(DEFAULTS), data || {});
    if (!state.live) state.live = {};
    if (!Array.isArray(state.live.shows)) state.live.shows = [];
    if (!Array.isArray(state.gallery?.items)) {
      state.gallery = state.gallery || {};
      state.gallery.items = [];
    }
    if (!Array.isArray(state.gallery.categories)) {
      state.gallery.categories = clone(DEFAULTS.gallery?.categories || []);
    }

    $("#login").hidden = true;
    $("#admin").hidden = false;
    $("#logout").hidden = !isCloud();
    $("#local-banner").hidden = isCloud();

    const note = $("#mode-note");
    if (note) {
      note.textContent = isCloud()
        ? `Conectado a Supabase${session?.user?.email ? ` · ${session.user.email}` : ""}`
        : "Modo local · sin Supabase";
    }

    renderAll();
    const hash = window.location.hash.replace("#", "");
    showPanel(TAB_INFO[hash] ? hash : "fechas");
    window.addEventListener("beforeunload", (event) => {
      if (!dirty) return;
      event.preventDefault();
      event.returnValue = "";
    });
  }

  async function loadRemote() {
    const { data, error } = await client
      .from(TABLE)
      .select("data")
      .eq("id", ROW)
      .maybeSingle();
    if (error) {
      toast(`No se pudo leer el contenido: ${error.message}`);
      return null;
    }
    return data?.data || null;
  }

  async function loadSupabaseSdk() {
    if (window.supabase?.createClient) return true;
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src =
        "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js";
      script.onload = () => resolve(Boolean(window.supabase?.createClient));
      script.onerror = () => resolve(false);
      document.head.appendChild(script);
    });
  }

  async function boot() {
    $("#mode-note").textContent = hasSupabase
      ? "Conectando con Supabase…"
      : "Modo local · configurá Supabase para publicar";

    if (!hasSupabase) {
      let local = null;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        local = raw ? JSON.parse(raw) : null;
      } catch (error) {
        local = null;
      }
      startEditor(local);
      return;
    }

    const sdk = await loadSupabaseSdk();
    if (!sdk) {
      showLogin("No se pudo cargar el cliente de Supabase. Revisá tu conexión.");
      return;
    }

    client = window.supabase.createClient(CONFIG.supabaseUrl, CONFIG.supabaseAnonKey, {
      auth: { persistSession: true, autoRefreshToken: true },
    });

    const { data } = await client.auth.getSession();
    session = data.session || null;
    if (session) {
      startEditor(await loadRemote());
    } else {
      showLogin();
    }

    client.auth.onAuthStateChange((_event, nextSession) => {
      session = nextSession;
    });
  }

  /* Eventos --------------------------------------------------------------- */
  $("#login-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = $("#login-email").value.trim();
    const password = $("#login-password").value;
    const button = $("#login-submit");
    const error = $("#login-error");

    if (!email || !password) {
      error.textContent = "Completá email y contraseña.";
      return;
    }

    if (!client) {
      error.textContent = "No se pudo cargar Supabase. Revisá tu conexión y recargá.";
      return;
    }

    button.disabled = true;
    button.textContent = "Ingresando…";
    error.textContent = "";

    const { data, error: authError } = await client.auth.signInWithPassword({
      email,
      password,
    });

    button.disabled = false;
    button.innerHTML = `Ingresar <svg class="icon" aria-hidden="true"><use href="#i-external"></use></svg>`;

    if (authError) {
      error.textContent =
        AUTH_ERRORS[authError.message] || authError.message;
      return;
    }

    session = data.session;
    const content = await loadRemote();
    started = false;
    startEditor(content);
  });

  $("#logout")?.addEventListener("click", async () => {
    if (dirty && !window.confirm("Tenés cambios sin guardar. ¿Salir igual?")) return;
    dirty = false;
    await client.auth.signOut();
    window.location.reload();
  });

  $("#tabs")?.addEventListener("click", (event) => {
    const button = event.target.closest(".tab-item");
    if (button) showPanel(button.dataset.tab);
  });

  document.addEventListener("click", (event) => {
    const add = event.target.closest("[data-add]");
    if (add) {
      addItem(add.dataset.add);
      return;
    }

    const action = event.target.closest("[data-action]");
    if (action) {
      const list = findListByRow(action.closest("[data-row]")?.dataset.row);
      const index = Number(action.dataset.index);
      sync();
      let changed = false;
      if (action.dataset.action === "remove") {
        changed = removeItem(list, index);
      } else if (action.dataset.action === "up") {
        changed = moveItem(list, index, -1);
      } else if (action.dataset.action === "down") {
        changed = moveItem(list, index, 1);
      }
      if (changed) {
        markDirty();
        renderAll();
      }
      return;
    }

    const chip = event.target.closest("#gallery-filter .chip");
    if (chip) {
      sync();
      galleryFilter = chip.dataset.filter;
      renderGallery();
      return;
    }

    const preset = event.target.closest("[data-preset]");
    if (preset) {
      const presets = window.UNDERBOI_THEME_PRESETS || {};
      const selected = presets[preset.dataset.preset];
      if (selected) {
        sync();
        state.theme = {
          template: preset.dataset.preset,
          accent: selected.accent,
          bg: selected.bg,
          paper: selected.paper,
          fontDisplay: selected.fontDisplay,
          fontBody: selected.fontBody,
          fontMono: selected.fontMono,
        };
        markDirty();
        renderDesign();
        if (typeof window.UNDERBOI_APPLY_THEME === "function") {
          window.UNDERBOI_APPLY_THEME(state.theme);
        }
      }
    }
  });

  document.addEventListener("input", (event) => {
    const colorText = event.target.closest("[data-color-text]");
    if (colorText) {
      markDirty();
      const pathColor = colorText.dataset.colorText;
      const picker = document.querySelector(`[data-color="${CSS.escape(pathColor)}"]`);
      const val = colorText.value.trim();
      if (picker && /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(val)) {
        picker.value = val;
        setPath(state, pathColor, val);
        state.theme = state.theme || {};
        state.theme.template = "custom";
        if (typeof window.UNDERBOI_APPLY_THEME === "function") window.UNDERBOI_APPLY_THEME(state.theme);
      }
      return;
    }

    const el = event.target.closest("[data-path]");
    if (!el) return;
    markDirty();
    const path = el.dataset.path;

    if (el.dataset.color) {
      const text = document.querySelector(`[data-color-text="${CSS.escape(path)}"]`);
      if (text) text.value = el.value;
    }

    if (path.startsWith("theme.")) {
      sync();
      state.theme = state.theme || {};
      state.theme.template = "custom";
      if (typeof window.UNDERBOI_APPLY_THEME === "function") {
        window.UNDERBOI_APPLY_THEME(state.theme);
      }
    }

    $("[data-preview]").forEach((img) => {
      if (img.dataset.preview === path) {
        const v = String(el.value || "").trim();
        if (v) { img.src = v; img.classList.remove("is-empty"); }
        else { img.removeAttribute("src"); img.classList.add("is-empty"); }
      }
    });
  });

  document.addEventListener("change", (event) => {
    const upload = event.target.closest("[data-upload]");
    if (upload) {
      handleUpload(upload);
      return;
    }
    if (event.target.closest("[data-path]")) markDirty();
  });

  function preview() {
    sync();
    try {
      window.localStorage.setItem("underboi:content:preview", JSON.stringify(state));
      window.open("index.html?preview=1", "underboi-preview");
      toast("Vista previa abierta. Eso no publica los cambios.");
    } catch (error) {
      toast("No se pudo abrir la vista previa.");
    }
  }

  $("#save")?.addEventListener("click", save);
  $("#preview")?.addEventListener("click", preview);

  /* Ayuda: modal con dudas comunes */
  function openHelp() {
    const modal = $("#help-modal");
    const backdrop = $("#help-backdrop");
    if (modal) modal.hidden = false;
    if (backdrop) backdrop.hidden = false;
  }
  function closeHelp() {
    const modal = $("#help-modal");
    const backdrop = $("#help-backdrop");
    if (modal) modal.hidden = true;
    if (backdrop) backdrop.hidden = true;
  }
  $("#help")?.addEventListener("click", openHelp);
  $("#help-sidebar")?.addEventListener("click", openHelp);
  $("#help-close")?.addEventListener("click", closeHelp);
  const helpBackdrop = $("#help-backdrop");
  if (helpBackdrop) helpBackdrop.addEventListener("click", closeHelp);
  $("#help-modal")?.addEventListener("click", (e) => { if (e.target === e.currentTarget) closeHelp(); });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && $("#help-modal") && !$("#help-modal").hidden) closeHelp();
  });

  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
      if ($("#admin").hidden) return;
      event.preventDefault();
      save();
    }
  });

  boot();
})();
