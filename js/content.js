/* ==========================================================================
   UNDERBOI — Contenido por defecto del sitio
   --------------------------------------------------------------------------
   Este archivo es la fuente de verdad del contenido editable. El panel
   (admin.html) parte de estos datos y el sitio los usa como respaldo cuando
   todavía no hay una copia guardada en Supabase o en el navegador.
   ========================================================================== */

window.UNDERBOI_DEFAULTS = {
  version: 1,

  hero: {
    lead:
      "Cuatro tipos, un disco y el volumen siempre al palo. Hardcore punk desde Villa Mercedes, San Luis, Argentina.",
    badge: "LP 01 — 2026",
    mainImage: "img/otras/igexport-DfBlKIBjhiV.jpg",
    mainAlt: "Bajista de Underboi tocando en vivo bajo luces rojas y azules",
    subImage: "img/estudio/igexport-DcsAnCWjLWl-7.webp",
    subAlt: "Vocalista de Underboi grabando frente al micrófono en el estudio",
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
