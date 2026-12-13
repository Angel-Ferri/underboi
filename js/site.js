/* ==========================================================================
   UNDERBOI — Contenido dinámico
   --------------------------------------------------------------------------
   Lee el contenido guardado (Supabase o navegador), lo combina con los
   valores por defecto y vuelve a dibujar las partes editables del sitio.
   Si todavía no hay contenido guardado, deja el HTML original intacto.
   ========================================================================== */

(() => {
  "use strict";

  const DEFAULTS = window.UNDERBOI_DEFAULTS || {};
  const CONFIG = window.UNDERBOI_CONFIG || {};
  const STORAGE_KEY = window.UNDERBOI_STORAGE_KEY || "underboi:content:v1";
  const CACHE_KEY = window.UNDERBOI_CACHE_KEY || "underboi:content:cache";
  const PREVIEW_KEY = "underboi:content:preview";


  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const esc = (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  const pad = (n) => String(n).padStart(2, "0");

  const hasSupabase = Boolean(CONFIG.supabaseUrl && CONFIG.supabaseAnonKey);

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

  function readLocal(key) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  }

  function writeLocal(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      /* sin espacio o storage bloqueado */
    }
  }

  async function loadRemote() {
    if (!hasSupabase) return null;
    const url =
      `${CONFIG.supabaseUrl.replace(/\/$/, "")}/rest/v1/` +
      `${encodeURIComponent(CONFIG.contentTable || "site_content")}` +
      `?id=eq.${encodeURIComponent(CONFIG.contentRow || 1)}&select=data`;
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 8000) : null;
    try {
      const response = await fetch(url, {
        headers: {
          apikey: CONFIG.supabaseAnonKey,
          Authorization: `Bearer ${CONFIG.supabaseAnonKey}`,
          Accept: "application/json",
        },
        signal: controller ? controller.signal : undefined,
      });
      if (!response.ok) return null;
      const rows = await response.json();
      if (!Array.isArray(rows) || !rows.length || !rows[0].data) return null;
      writeLocal(CACHE_KEY, rows[0].data);
      return rows[0].data;
    } catch (error) {
      return null;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function refreshRemote(cached) {
    loadRemote()
      .then((remote) => {
        if (!remote) return;
        let same = false;
        try { same = JSON.stringify(remote) === JSON.stringify(cached); } catch (e) { same = false; }
        if (same) return;
        const data = deepMerge(DEFAULTS, remote);
        window.UNDERBOI_CONTENT = data;
        if (typeof window.UNDERBOI_APPLY_THEME === "function") window.UNDERBOI_APPLY_THEME(data.theme || {});
        render(data);
        document.documentElement.dataset.contentSource = "supabase";
      })
      .catch(() => {});
  }

  async function resolveContent() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("preview") === "1") {
      const preview = readLocal(PREVIEW_KEY);
      if (preview) return { data: deepMerge(DEFAULTS, preview), source: "preview" };
    }
    if (hasSupabase) {
      const cache = readLocal(CACHE_KEY);
      if (cache) {
        // Mostrar la última versión guardada al instante y actualizar en segundo plano.
        refreshRemote(cache);
        return { data: deepMerge(DEFAULTS, cache), source: "cache" };
      }
      // Sin cache local: mostrar el contenido por defecto ya pintado y traer Supabase en segundo plano.
      refreshRemote(null);
      return { data: DEFAULTS, source: "default" };
    }
    const local = readLocal(STORAGE_KEY);
    if (local) return { data: deepMerge(DEFAULTS, local), source: "local" };
    return { data: DEFAULTS, source: "default" };
  }

  /* Renderizadores -------------------------------------------------------- */

  function formatShowDate(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || "").trim());
    if (!match) return String(value || "").trim();
    return `${match[3]}.${match[2]}.${match[1].slice(2)}`;
  }

  const SHOW_STATUS = {
    pasada: { label: "Tocamos", cls: "tag--red" },
    confirmada: { label: "Confirmada", cls: "" },
    agotada: { label: "Agotadas", cls: "tag--red" },
    anunciada: { label: "Pronto", cls: "" },
  };

  function renderShows(container, data) {
    const shows = Array.isArray(data.live?.shows) ? data.live.shows : [];

    const sorted = shows
      .slice()
      .sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")));

    const rows = sorted
      .map((show) => {
        const status = SHOW_STATUS[show.status] || SHOW_STATUS.confirmada;
        const action = show.link
          ? `<a class="date-row__link" href="${esc(show.link)}" target="_blank" rel="noopener">
                Entradas
                <svg class="icon" aria-hidden="true"><use href="#i-external"></use></svg>
              </a>`
          : `<span class="tag ${status.cls}">${status.label}</span>`;
        return `<div class="date-row">
            <span class="date-row__date">${esc(formatShowDate(show.date))}</span>
            <span class="date-row__info"><strong>${esc(show.venue)}</strong><span>${esc(show.city)}</span></span>
            ${action}
          </div>`;
      })
      .join("");

    container.innerHTML =
      rows +
      `<div class="date-row date-row--next">
        <span class="date-row__date">—</span>
        <span class="date-row__info"><strong>Próximas fechas</strong><span>${esc(
          data.live?.emptyNote || "Anunciando en Instagram"
        )}</span></span>
        <a class="date-row__link" href="${esc(
          data.links?.instagram || "#"
        )}" target="_blank" rel="noopener">
          Seguir
          <svg class="icon" aria-hidden="true"><use href="#i-external"></use></svg>
        </a>
      </div>`;

    const note = $("[data-live-note]");
    if (note) {
      const first = sorted[0];
      note.innerHTML = first
        ? `${esc(first.venue)}<br>${esc(formatShowDate(first.date))}`
        : "Fechas<br>Próximamente";
    }
  }

  function renderTracks(container, data) {
    const tracks = Array.isArray(data.album?.tracks) ? data.album.tracks : [];
    container.innerHTML = tracks
      .map(
        (track, index) => `<li>
            <a class="track" href="${esc(track.url || "#")}" target="_blank" rel="noopener">
              <span class="track__num">${pad(index + 1)}</span><span class="track__name">${esc(
          track.title
        )}</span><span class="track__dur">${esc(track.duration)}</span>
              <span class="sr-only">Escuchar en Spotify</span>
              <svg class="icon track__icon" aria-hidden="true"><use href="#i-spotify"></use></svg>
            </a>
          </li>`
      )
      .join("");
  }

  function renderVideos(container, data) {
    const items = Array.isArray(data.videos?.items) ? data.videos.items : [];
    const featuredIndex = Math.max(
      0,
      items.findIndex((item) => item.featured)
    );
    const ordered = items.slice();
    const [featured] = ordered.splice(featuredIndex, 1);

    const card = (video, index, isFeatured) => {
      const delay = index % 3 === 0 ? 0 : index % 3 === 1 ? 80 : 160;
      const classes = ["video-card", "js-video"];
      if (isFeatured) classes.push("video-card--feature");
      else if (index === 1) classes.push("video-card--side");
      return `<button class="${classes.join(" ")}" type="button" data-video="${esc(
        video.id
      )}" data-title="${esc(`${video.title} — ${video.sub || ""}`)}" data-reveal${
        delay ? ` style="--reveal-delay:${delay}ms"` : ""
      }>
          <span class="video-card__thumb">
            <img src="https://i.ytimg.com/vi/${esc(video.id)}/maxresdefault.jpg" alt="Miniatura del video «${esc(
        video.title
      )}» de Underboi" width="1280" height="720" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${esc(
        video.id
      )}/hqdefault.jpg'">
            <span class="video-card__shade" aria-hidden="true"></span>
            <span class="tag ${
              isFeatured ? "tag--red" : ""
            }">${esc(video.tag || "Video")}</span>
            <span class="video-card__play" aria-hidden="true"><svg class="icon"><use href="#i-play"></use></svg></span>
          </span>
          <span class="video-card__meta">
            <span class="video-card__title">${esc(video.title)}</span>
            <span class="video-card__sub">${esc(video.sub || "")}</span>
          </span>
        </button>`;
    };

    const html = [];
    if (featured) html.push(card(featured, 0, true));
    ordered.forEach((video, index) => html.push(card(video, index + 1, false)));
    html.push(`<a class="channel-tile" href="${esc(
      data.links?.youtube || "#"
    )}" target="_blank" rel="noopener" data-reveal style="--reveal-delay:80ms">
        <span class="channel-tile__label">${esc(
          data.videos?.channelLabel || "YouTube / @UNDERBOI-cb6uv"
        )}</span>
        <span class="channel-tile__title">Mirá todo<br>el canal <svg class="icon" aria-hidden="true"><use href="#i-arrow"></use></svg></span>
        <span class="channel-tile__note">${esc(
          data.videos?.note || ""
        )}</span>
      </a>`);

    container.innerHTML = html.join("");
  }

  function renderMembers(container, data) {
    const members = Array.isArray(data.band?.members) ? data.band.members : [];
    container.innerHTML = members
      .map(
        (member, index) => `<figure class="member" data-reveal${
          index ? ` style="--reveal-delay:${index * 80}ms"` : ""
        }>
            <span class="member__index">${pad(index + 1)}</span>
            <img src="${esc(member.photo)}" alt="${esc(member.alt || member.name)}" width="1440" height="1800" loading="lazy" decoding="async">
            <figcaption class="member__meta">
              <span class="member__name">${esc(member.name)}</span>
              <span class="member__role">${esc(member.role)}</span>
            </figcaption>
          </figure>`
      )
      .join("");
  }

  function renderBandData(container, data) {
    const rows = Array.isArray(data.band?.data) ? data.band.data : [];
    container.innerHTML = rows
      .map(
        (row) => `<div><dt>${esc(row.label)}</dt><dd>${esc(row.value)}</dd></div>`
      )
      .join("");
  }

  function renderGallery(data) {
    const categories = Array.isArray(data.gallery?.categories)
      ? data.gallery.categories
      : [];
    const items = Array.isArray(data.gallery?.items) ? data.gallery.items : [];

    categories.forEach((category) => {
      const panel = $(`[data-gallery-panel="${category.id}"]`);
      if (!panel) return;
      const grid = $(".gallery-grid", panel);
      if (!grid) return;
      const shots = items.filter((item) => item.category === category.id);
      grid.innerHTML = shots
        .map(
          (item, index) => `<button class="shot" type="button" data-caption="${esc(
            item.caption
          )}">
              <span class="shot__index">${pad(index + 1)}</span>
              <img src="${esc(item.src)}" alt="${esc(item.alt || item.caption)}" loading="lazy" decoding="async">
              <span class="shot__overlay"><span>Ampliar</span><svg class="icon" aria-hidden="true"><use href="#i-external"></use></svg></span>
            </button>`
        )
        .join("");

      const count = $(`[data-gallery-count="${category.id}"]`);
      if (count) count.textContent = pad(shots.length);
      const tab = $(`#tab-${category.id}`);
      if (tab) tab.hidden = false;
    });

    const total = $("[data-gallery-total]");
    if (total) total.textContent = String(items.length);
    const emptyCats = categories.filter(
      (category) => !items.some((item) => item.category === category.id)
    );
    emptyCats.forEach((category) => {
      const tab = $(`#tab-${category.id}`);
      if (tab) tab.hidden = true;
    });
  }

  function computeDuration(tracks) {
    let seconds = 0;
    (tracks || []).forEach((track) => {
      const match = /^(\d+):(\d{2})$/.exec(String(track.duration || "").trim());
      if (match) seconds += Number(match[1]) * 60 + Number(match[2]);
    });
    if (!seconds) return "";
    return `${Math.floor(seconds / 60)}:${pad(seconds % 60)}`;
  }

  function getPath(object, path) {
    return String(path)
      .split(".")
      .reduce((value, key) => (value == null ? undefined : value[key]), object);
  }

  function applyBindings(data) {
    $$("[data-bind]").forEach((el) => {
      const value = getPath(data, el.dataset.bind);
      if (value !== undefined && value !== null) el.textContent = value;
    });
    $$("[data-href]").forEach((el) => {
      const value = getPath(data, el.dataset.href);
      if (value) el.setAttribute("href", value);
    });
    $$("[data-attr-src]").forEach((el) => {
      const value = getPath(data, el.dataset.attrSrc);
      if (value) el.setAttribute("src", value);
    });
    $$("[data-attr-alt]").forEach((el) => {
      const value = getPath(data, el.dataset.attrAlt);
      if (value) el.setAttribute("alt", value);
    });
    $$("[data-stat]").forEach((el) => {
      const stat = el.dataset.stat;
      if (stat === "members") el.textContent = pad((data.band?.members || []).length);
      if (stat === "tracks") el.textContent = pad((data.album?.tracks || []).length);
      if (stat === "duration") {
        const duration = computeDuration(data.album?.tracks);
        if (duration) el.textContent = duration;
      }
    });
  }

  function render(data) {
    applyBindings(data);

    const liveBg = $("[data-live-bg]");
    if (liveBg && data.live?.backgroundImage) {
      liveBg.style.backgroundImage = `url("${String(data.live.backgroundImage).replace(/"/g, '\\"')}")`;
    }

    const heroBg = $("[data-hero-bg]");
    if (heroBg) {
      const img = data.hero?.backgroundImage ? String(data.hero.backgroundImage) : "";
      heroBg.style.backgroundImage = img ? `url("${img.replace(/"/g, '\\"')}")` : "";
      heroBg.classList.toggle("has-image", Boolean(img));
    }

    const tracks = $("[data-render='tracks']");
    if (tracks) renderTracks(tracks, data);

    const videos = $("[data-render='videos']");
    if (videos) renderVideos(videos, data);

    const members = $("[data-render='members']");
    if (members) renderMembers(members, data);

    const bandData = $("[data-render='band-data']");
    if (bandData) renderBandData(bandData, data);

    const shows = $("[data-render='shows']");
    if (shows) renderShows(shows, data);

    renderGallery(data);

    document.dispatchEvent(new CustomEvent("underboi:rendered"));
  }

  // Aplicar tema lo antes posible (cache/preview/local) para evitar flash del tema por defecto.
  (function applyInitialTheme() {
    if (typeof window.UNDERBOI_APPLY_THEME !== "function") return;
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("preview") === "1") {
        const preview = readLocal(PREVIEW_KEY);
        if (preview) { window.UNDERBOI_APPLY_THEME(deepMerge(DEFAULTS, preview).theme || {}); return; }
      }
      if (hasSupabase) {
        const cache = readLocal(CACHE_KEY);
        if (cache) { window.UNDERBOI_APPLY_THEME(deepMerge(DEFAULTS, cache).theme || {}); return; }
      } else {
        const local = readLocal(STORAGE_KEY);
        if (local) { window.UNDERBOI_APPLY_THEME(deepMerge(DEFAULTS, local).theme || {}); return; }
      }
    } catch (e) { /* fallback abajo */ }
    window.UNDERBOI_APPLY_THEME((DEFAULTS && DEFAULTS.theme) || {});
  })();

  function showPreviewBanner() {
    if (document.getElementById("preview-banner")) return;
    const bar = document.createElement("div");
    bar.id = "preview-banner";
    bar.style.cssText = "position:fixed;left:16px;bottom:16px;z-index:9999;display:flex;align-items:center;gap:10px;padding:10px 14px;background:#ff3b30;color:#0a0a0b;font-family:'Space Mono',monospace;font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;box-shadow:0 10px 30px rgba(0,0,0,.35)";
    bar.innerHTML = '<span>Vista previa (no guardada)</span><button type="button" id="preview-exit" style="padding:6px 8px;border:1px solid #0a0a0b;background:transparent;color:#0a0a0b;font:inherit;cursor:pointer">CERRAR</button>';
    document.body.appendChild(bar);
    bar.querySelector("#preview-exit").addEventListener("click", () => {
      const url = new URL(window.location.href);
      url.searchParams.delete("preview");
      window.location.href = url.toString();
    });
  }

  resolveContent().then(({ data, source }) => {
    window.UNDERBOI_CONTENT = data;
    if (typeof window.UNDERBOI_APPLY_THEME === "function") {
      window.UNDERBOI_APPLY_THEME(data.theme || {});
    }
    if (source === "preview") showPreviewBanner();
    if (source === "default") return;
    render(data);
    document.documentElement.dataset.contentSource = source;
  });
})();
