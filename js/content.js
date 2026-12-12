/* ==========================================================================
   UNDERBOI ? Contenido por defecto del sitio
   --------------------------------------------------------------------------
   Este archivo es la fuente de verdad del contenido editable. El panel
   (admin.html) parte de estos datos y el sitio los usa como respaldo cuando
   todav?a no hay una copia guardada en Supabase o en el navegador.
   ========================================================================== */

window.UNDERBOI_DEFAULTS = {
  version: 1,

  theme: {
    template: "punk-zine",
    accent: "#ff3b30",
    bg: "#0a0a0b",
    paper: "#f2eee5",
    fontDisplay: "Anton",
    fontBody: "Archivo",
    fontMono: "Space Mono",
  },

  hero: {
    lead:
      "Cuatro tipos, un disco y el volumen siempre al palo. Hardcore punk desde Villa Mercedes, San Luis, Argentina.",
    badge: "LP 01 — 2026",
    mainImage: "img/otras/igexport-DfBlKIBjhiV.jpg",
    mainAlt: "Bajista de Underboi tocando en vivo bajo luces rojas y azules",
    subImage: "img/estudio/igexport-DcsAnCWjLWl-7.webp",
    subAlt: "Vocalista de Underboi grabando frente al micrófono en el estudio",
    backgroundImage: "",
  },

  links: {
    spotifyArtist: "https://open.spotify.com/artist/4YMx3HhLkm5BGOnwVuE3ii",
    spotifyEmbed:
      "https://open.spotify.com/embed/artist/4YMx3HhLkm5BGOnwVuE3ii?utm_source=generator&theme=0",
    youtube: "https://www.youtube.com/@UNDERBOI-cb6uv",
    instagram: "https://www.instagram.com/underboi.vm/",
    bandcamp: "https://underboi.bandcamp.com/",
    bandcampAlbum: "https://underboi.bandcamp.com/album/viejas-armas-para-las-nuevas-guerras",
  },

  album: {
    title: "Viejas Armas para las Nuevas Guerras",
    cover: "img/disco/viejas-armas.jpg",
    coverAlt:
      "Tapa de «Viejas Armas para las Nuevas Guerras»: ilustración de la banda en rosa, verde y azul",
    kicker: "Primer disco · 21 nov 2026 · 30:10",
    description:
      "Diez canciones de hardcore punk sin relleno. Guitarras que cortan, ritmos que corren y estribillos para cantar con el puño arriba. El primer disco de Underboi, grabado con amor y con todo lo que teníamos a mano.",
    credits:
      "Grabado en Casa de la Música (técnico: Juan Soloa) y Pandora Estudios. Producción: Underboi y Nicolás Ocampo. Mix y master: Nicolás Ocampo.",
    tracks: [
      { title: "Nuevas Guerras", duration: "3:29", url: "https://open.spotify.com/track/2aXYFddjzn9RwF8HSBXGvZ" },
      { title: "Derrotado/perdido", duration: "3:33", url: "https://open.spotify.com/track/43yRUENiLv2FhyLkt52uGg" },
      { title: "El Final", duration: "3:39", url: "https://open.spotify.com/track/7BqIGj8b7yrlk0OozIWpmE" },
      { title: "Patito", duration: "3:28", url: "https://open.spotify.com/track/6HUstkFxsGoCRYwYLWBCUV" },
      { title: "Venlafaxina", duration: "3:09", url: "https://open.spotify.com/track/1s6s5b8NYgmNj4MfiOIHuy" },
      { title: "Actriz", duration: "3:20", url: "https://open.spotify.com/track/3pQAyn5nuEDInaNdEms0mX" },
      { title: "Burainow", duration: "2:43", url: "https://open.spotify.com/track/57eMNHjx4C51oRSmu0XAH1" },
      { title: "Sisi", duration: "2:02", url: "https://open.spotify.com/track/6nrw2vOZ7xW8uwxkhjTlgY" },
      { title: "Todo Arde", duration: "2:34", url: "https://open.spotify.com/track/5RmNxPAiqe7VrXB1AcAeY1" },
      { title: "Meu Coração", duration: "2:13", url: "https://open.spotify.com/track/1LVTJbkhhU1u3koosk4iPm" },
    ],
  },

  videos: {
    channelLabel: "YouTube / @UNDERBOI-cb6uv",
    note: "Videoclips, visualizers y registros en vivo. Suscribite y hacé ruido.",
    items: [
      { id: "sP8TwsAk_N8", title: "El Final", sub: "Videoclip oficial · 2026", tag: "Videoclip", featured: true },
      { id: "S_OLedQD2hs", title: "SISI", sub: "Visualizer oficial", tag: "Visualizer", featured: false },
      { id: "BGUN90rflGI", title: "Patito", sub: "Video oficial", tag: "Video", featured: false },
      { id: "BuKm1HsdeUw", title: "Todo Arde", sub: "Video oficial", tag: "Video", featured: false },
      { id: "xEM1cOESFco", title: "Calle Angosta", sub: "En vivo · 2026", tag: "En vivo", featured: false },
      { id: "5fLZX3ctdBA", title: "UDB", sub: "Video oficial", tag: "Video", featured: false },
    ],
  },

  band: {
    lead:
      "Somos Valentín, Lautaro, Tomás y León. Hacemos hardcore punk en Villa Mercedes y lo grabamos como sale: fuerte, rápido y sin demasiadas vueltas.",
    text:
      "En 2026 editamos «Viejas Armas para las Nuevas Guerras», nuestro primer disco: diez canciones que juntan los singles «Sisi» y «El Final» con material nuevo. La banda se completa en el escenario, con la gente adelante y el volumen al mango.",
    data: [
      { label: "Origen", value: "Villa Mercedes, San Luis, Argentina" },
      { label: "Género", value: "Hardcore punk" },
      { label: "LP debut", value: "Viejas Armas para las Nuevas Guerras (2026)" },
      { label: "Integrantes", value: "Valentín, Lautaro, Tomás y León" },
    ],
    members: [
      {
        name: "Valentín Guevara",
        role: "Voz y guitarra",
        photo: "img/somos/igexport-Dcr_hFzDM4K.webp",
        alt: "Retrato de Valentín Guevara, voz y guitarra de Underboi",
      },
      {
        name: "Lautaro Carrizo",
        role: "Bajo y coros",
        photo: "img/somos/igexport-Dcr_hFzDM4K-2.webp",
        alt: "Retrato de Lautaro Carrizo, bajo y coros de Underboi",
      },
      {
        name: "Tomás Rochet",
        role: "Guitarra y coros",
        photo: "img/somos/igexport-Dcr_hFzDM4K-3.webp",
        alt: "Retrato de Tomás Rochet, guitarra y coros de Underboi",
      },
      {
        name: "León Mora",
        role: "Batería",
        photo: "img/somos/igexport-Dcr_hFzDM4K-4.webp",
        alt: "Retrato de León Mora, batería de Underboi",
      },
    ],
  },

  gallery: {
    categories: [
      { id: "vivo", label: "En vivo" },
      { id: "estudio", label: "Estudio" },
      { id: "nosotros", label: "Nosotros" },
    ],
    items: [
      { category: "vivo", caption: "En vivo · Villa Mercedes", src: "img/otras/igexport-DfBlKIBjhiV.jpg", alt: "Bajista de Underboi tocando en vivo bajo luces rojas y azules" },
      { category: "vivo", caption: "En vivo · Tríptico", src: "img/otras/igexport-DfBlKIBjhiV-2.jpg", alt: "Collage de Underboi en vivo en tres viñetas" },
      { category: "vivo", caption: "En vivo · Batería", src: "img/otras/igexport-DfBlKIBjhiV-3.jpg", alt: "Baterista de Underboi tocando en vivo, foto estilo polaroid" },
      { category: "vivo", caption: "En vivo · Voz", src: "img/otras/igexport-DfBlKIBjhiV-4.jpg", alt: "Collage en blanco y negro de la voz de Underboi en vivo" },
      { category: "vivo", caption: "En vivo · Micrófono", src: "img/otras/igexport-DfBlKIBjhiV-5.jpg", alt: "Collage en blanco y negro del cantante de Underboi con micrófono" },
      { category: "vivo", caption: "En vivo · Movimiento", src: "img/otras/igexport-DfBlKIBjhiV-6.jpg", alt: "Collage en blanco y negro de Underboi en vivo con movimiento" },
      { category: "vivo", caption: "En vivo · Guitarra", src: "img/otras/igexport-DfBlKIBjhiV-7.jpg", alt: "Guitarrista de Underboi en vivo bajo luz roja" },
      { category: "vivo", caption: "En vivo · Batería", src: "img/otras/igexport-DfBlKIBjhiV-8.jpg", alt: "Collage del baterista de Underboi en vivo, color y blanco y negro" },
      { category: "vivo", caption: "En vivo · Guitarra", src: "img/otras/igexport-DfBlKIBjhiV-9.jpg", alt: "Guitarrista de Underboi en vivo en blanco y negro" },
      { category: "vivo", caption: "En vivo · Bajo", src: "img/otras/igexport-DfBlKIBjhiV-10.jpg", alt: "Bajista de Underboi en vivo en blanco y negro" },
      { category: "vivo", caption: "En vivo · Público", src: "img/otras/igexport-DfBlKIBjhiV-13.jpg", alt: "Collage en blanco y negro de Underboi y el público en vivo" },
      { category: "vivo", caption: "En vivo · Luces", src: "img/otras/igexport-DfBlKIBjhiV-15.jpg", alt: "Collage de Underboi en vivo con luces amarillas y azules" },
      { category: "vivo", caption: "En vivo · Batería y guitarra", src: "img/otras/igexport-DfBlKIBjhiV-16.jpg", alt: "Collage de Underboi en vivo con batería y guitarra" },
      { category: "vivo", caption: "En vivo · Movimiento", src: "img/otras/igexport-DfBlKIBjhiV-17.jpg", alt: "Guitarrista de Underboi en movimiento, blanco y negro" },
      { category: "vivo", caption: "En vivo · Dos tomas", src: "img/otras/igexport-DfBlKIBjhiV-18.jpg", alt: "Dos fotos de Underboi en vivo, cantante y bajista" },
      { category: "vivo", caption: "En vivo · Underboi", src: "img/otras/igexport-DfBlKIBjhiV-20.jpg", alt: "Logo de Underboi proyectado y banda tocando en vivo" },
      { category: "estudio", caption: "Estudio · Voz", src: "img/estudio/igexport-DcsAnCWjLWl.webp", alt: "Vocalista de Underboi grabando frente al micrófono" },
      { category: "estudio", caption: "Estudio · Voz", src: "img/estudio/igexport-DcsAnCWjLWl-2.webp", alt: "Vocalista de Underboi en el estudio, imagen en movimiento" },
      { category: "estudio", caption: "Estudio · Bajo", src: "img/estudio/igexport-DcsAnCWjLWl-3.webp", alt: "Bajista de Underboi grabando en el estudio" },
      { category: "estudio", caption: "Estudio · Batería", src: "img/estudio/igexport-DcsAnCWjLWl-4.webp", alt: "Baterista de Underboi grabando en el estudio" },
      { category: "estudio", caption: "Estudio · Batería", src: "img/estudio/igexport-DcsAnCWjLWl-5.webp", alt: "Baterista de Underboi en el estudio con las manos en alto" },
      { category: "estudio", caption: "Estudio · Guitarra", src: "img/estudio/igexport-DcsAnCWjLWl-6.webp", alt: "Guitarrista de Underboi grabando frente al micrófono" },
      { category: "estudio", caption: "Estudio · Voz", src: "img/estudio/igexport-DcsAnCWjLWl-7.webp", alt: "Vocalista de Underboi con micrófono en el estudio" },
      { category: "estudio", caption: "Estudio · Bajo", src: "img/estudio/igexport-DcsAnCWjLWl-8.webp", alt: "Bajista de Underboi en el estudio junto a una consola de grabación" },
      { category: "estudio", caption: "Estudio · Batería", src: "img/estudio/igexport-DcsAnCWjLWl-9.webp", alt: "Baterista de Underboi tocando en el estudio" },
      { category: "nosotros", caption: "Nosotros · Retrato", src: "img/somos/igexport-Dcr_hFzDM4K.webp", alt: "Retrato de Valentín Guevara de Underboi bajo luz roja" },
      { category: "nosotros", caption: "Nosotros · Retrato", src: "img/somos/igexport-Dcr_hFzDM4K-2.webp", alt: "Retrato de Lautaro Carrizo de Underboi bajo luz roja" },
      { category: "nosotros", caption: "Nosotros · Retrato", src: "img/somos/igexport-Dcr_hFzDM4K-3.webp", alt: "Retrato de Tomás Rochet de Underboi bajo luz roja" },
      { category: "nosotros", caption: "Nosotros · Retrato", src: "img/somos/igexport-Dcr_hFzDM4K-4.webp", alt: "Retrato de León Mora de Underboi bajo luz roja" },
      { category: "nosotros", caption: "Nosotros · Retrato", src: "img/somos/igexport-Dcr_hFzDM4K-5.webp", alt: "Retrato de León Mora de Underboi con gorra" },
      { category: "nosotros", caption: "Nosotros · La banda", src: "img/somos/igexport-Dcr_hFzDM4K-6.webp", alt: "Los cuatro integrantes de Underboi reunidos junto a una mesa de pool" },
      { category: "nosotros", caption: "Nosotros · La banda", src: "img/somos/igexport-Dcr_hFzDM4K-7.webp", alt: "Underboi posando junto a una mesa de pool, foto en gran angular" },
    ],
  },

  live: {
    lead:
      "Ahí es donde las canciones dejan de ser nuestras y pasan a ser de quien canta. Si querés que llevemos el ruido a tu ciudad, tu festival o tu sótano, escribinos.",
    bookingLabel: "Contacto / Booking",
    backgroundImage: "img/otras/igexport-DfBlKIBjhiV-20.jpg",
    shows: [
      {
        date: "2026-12-04",
        venue: "Calle Angosta Rock",
        city: "Villa Mercedes, San Luis",
        status: "pasada",
        link: "",
      },
    ],
    emptyNote: "Anunciando en Instagram",
  },

  footer: {
    about:
      "Hardcore punk desde Villa Mercedes, San Luis, Argentina. Cuatro tipos, un disco y el volumen siempre al palo.",
  },
};

(function () {
  const THEME_PRESETS = {
    "punk-zine": { name: "Punk Zine", accent: "#ff3b30", bg: "#0a0a0b", paper: "#f2eee5", fontDisplay: "Anton", fontBody: "Archivo", fontMono: "Space Mono" },
    "blanco-crudo": { name: "Blanco crudo", accent: "#f2eee5", bg: "#0a0a0b", paper: "#f2eee5", fontDisplay: "Bebas Neue", fontBody: "Space Grotesk", fontMono: "IBM Plex Mono" },
    acido: { name: "?cido", accent: "#b7ff3c", bg: "#0a0a0b", paper: "#eef2df", fontDisplay: "Teko", fontBody: "IBM Plex Sans", fontMono: "IBM Plex Mono" },
    sangre: { name: "Sangre", accent: "#e1062c", bg: "#050505", paper: "#f3ece8", fontDisplay: "Oswald", fontBody: "Archivo", fontMono: "Space Mono" },
    "naranja-oxidado": { name: "Naranja oxidado", accent: "#ff6a1a", bg: "#0d0b09", paper: "#f2eadf", fontDisplay: "Staatliches", fontBody: "Work Sans", fontMono: "Roboto Mono" },
  };
  const LOCAL_FONTS = ["All Ages","Broken Bold","Gravel Gang","Haveron","London Presley","Misdemeanor","Serial Publication","Spooky Punk","Trashed","Urban Jungle"];
  const FONT_OPTIONS = {
    display: ["Anton", "Bebas Neue", "Oswald", "Teko", "Staatliches", "Bungee", ...LOCAL_FONTS],
    body: ["Archivo", "Space Grotesk", "IBM Plex Sans", "Work Sans", "DM Sans", "Rubik"],
    mono: ["Space Mono", "IBM Plex Mono", "JetBrains Mono", "Roboto Mono"],
  };
  function normalizeHex(value, fallback) { const v = String(value || "").trim(); return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(v) ? v : fallback; }
  function darkenHex(hex, amount) {
    const clean = normalizeHex(hex, "#ff3b30").replace("#", "");
    const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
    const num = parseInt(full, 16);
    const clamp = (n) => Math.max(0, Math.min(255, n));
    const r = clamp(((num >> 16) & 255) * (1 - amount));
    const g = clamp(((num >> 8) & 255) * (1 - amount));
    const b = clamp((num & 255) * (1 - amount));
    return "#" + [r, g, b].map((n) => Math.round(n).toString(16).padStart(2, "0")).join("");
  }
  function fontQuery(name) {
    const map = { Anton:"Anton", "Bebas Neue":"Bebas+Neue", Oswald:"Oswald:wght@400;500;700", Teko:"Teko:wght@400;500;700", Staatliches:"Staatliches", Bungee:"Bungee", Archivo:"Archivo:wght@400;500;600;700", "Space Grotesk":"Space+Grotesk:wght@400;500;700", "IBM Plex Sans":"IBM+Plex+Sans:wght@400;500;600;700", "Work Sans":"Work+Sans:wght@400;500;600;700", "DM Sans":"DM+Sans:wght@400;500;700", Rubik:"Rubik:wght@400;500;700", "Space Mono":"Space+Mono:wght@400;700", "IBM Plex Mono":"IBM+Plex+Mono:wght@400;700", "JetBrains Mono":"JetBrains+Mono:wght@400;700", "Roboto Mono":"Roboto+Mono:wght@400;700" };
    return map[name] || name.replace(/ /g, "+") + ":wght@400;700";
  }
  function ensureFonts(theme) {
    const families = [theme.fontDisplay, theme.fontBody, theme.fontMono].filter(Boolean).filter((v, i, a) => a.indexOf(v) === i);
    const defaults = ["Anton", "Archivo", "Space Mono"];
    const local = new Set(LOCAL_FONTS);
    const needed = families.filter((f) => !defaults.includes(f) && !local.has(f));
    const existing = document.getElementById("site-fonts-dynamic");
    if (!needed.length) { if (existing) existing.remove(); return; }
    const href = "https://fonts.googleapis.com/css2?" + needed.map((f) => "family=" + fontQuery(f)).join("&") + "&display=swap";
    let link = existing;
    if (!link) { link = document.createElement("link"); link.id = "site-fonts-dynamic"; link.rel = "stylesheet"; document.head.appendChild(link); }
    if (link.getAttribute("href") !== href) link.setAttribute("href", href);
  }
  function applyTheme(themeInput) {
    const base = (window.UNDERBOI_DEFAULTS && window.UNDERBOI_DEFAULTS.theme) || THEME_PRESETS["punk-zine"];
    const preset = THEME_PRESETS[themeInput && themeInput.template] || null;
    const merged = Object.assign({}, base, preset || {}, themeInput || {});
    const theme = {
      template: merged.template || "punk-zine",
      accent: normalizeHex(merged.accent, base.accent),
      bg: normalizeHex(merged.bg, base.bg),
      paper: normalizeHex(merged.paper, base.paper),
      fontDisplay: merged.fontDisplay || base.fontDisplay,
      fontBody: merged.fontBody || base.fontBody,
      fontMono: merged.fontMono || base.fontMono,
    };
    const root = document.documentElement;
    root.style.setProperty("--red", theme.accent);
    root.style.setProperty("--red-ink", darkenHex(theme.accent, 0.18));
    root.style.setProperty("--bg", theme.bg);
    root.style.setProperty("--bg-soft", darkenHex(theme.bg, -0.06));
    root.style.setProperty("--bg-card", darkenHex(theme.bg, -0.1));
    root.style.setProperty("--paper", theme.paper);
    root.style.setProperty("--paper-deep", darkenHex(theme.paper, 0.06));
    root.style.setProperty("--font-display", '"' + theme.fontDisplay + '", "Arial Narrow", Impact, sans-serif');
    root.style.setProperty("--font-body", '"' + theme.fontBody + '", "Helvetica Neue", Arial, sans-serif');
    root.style.setProperty("--font-mono", '"' + theme.fontMono + '", "Courier New", monospace');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme.bg);
    ensureFonts(theme);
    window.UNDERBOI_THEME = theme;
    return theme;
  }
  window.UNDERBOI_THEME_PRESETS = THEME_PRESETS;
  window.UNDERBOI_FONT_OPTIONS = FONT_OPTIONS;
  window.UNDERBOI_LOCAL_FONTS = LOCAL_FONTS;
  window.UNDERBOI_APPLY_THEME = applyTheme;
})();
