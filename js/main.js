/* ==========================================================================
   UNDERBOI — Interacciones
   ========================================================================== */

(() => {
  "use strict";

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

  const body = document.body;
  const header = $(".site-header");
  const nav = $("#site-nav");
  const navToggle = $(".nav-toggle");
  const mobileQuery = window.matchMedia("(max-width: 920px)");

  /* Año del pie ---------------------------------------------------------- */
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* Menú móvil ----------------------------------------------------------- */
  let menuOpen = false;

  function setMenu(open) {
    if (!nav || !navToggle) return;
    menuOpen = open;
    navToggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    body.classList.toggle("menu-open", open);
    body.classList.toggle("no-scroll", open);
    const label = $(".nav-toggle .sr-only");
    if (label) label.textContent = open ? "Cerrar menú" : "Abrir menú";
  }

  if (navToggle) {
    navToggle.addEventListener("click", () => setMenu(!menuOpen));
  }

  if (nav) {
    $$("a", nav).forEach((link) => {
      link.addEventListener("click", () => {
        if (mobileQuery.matches) setMenu(false);
      });
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuOpen) setMenu(false);
  });

  const handleViewportChange = (event) => {
    if (!event.matches && menuOpen) setMenu(false);
  };
  if (mobileQuery.addEventListener) {
    mobileQuery.addEventListener("change", handleViewportChange);
  } else {
    mobileQuery.addListener(handleViewportChange);
  }

  /* Header + sección activa --------------------------------------------- */
  const navLinks = $$(".site-nav > a");
  const spySections = navLinks
    .map((link) => document.getElementById(link.hash.slice(1)))
    .filter(Boolean);

  let ticking = false;

  function updateHeader() {
    header?.classList.toggle("is-scrolled", window.scrollY > 24);

    if (spySections.length) {
      const marker = window.scrollY + window.innerHeight * 0.33;
      let activeId = "";

      spySections.forEach((section) => {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) activeId = section.id;
      });

      navLinks.forEach((link) => {
        const active = link.hash === `#${activeId}`;
        link.classList.toggle("is-active", active);
        if (active) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    ticking = false;
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateHeader);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  updateHeader();

  /* Revelado al hacer scroll --------------------------------------------- */
  let revealObserver = null;

  function observeReveals() {
    const revealItems = $$("[data-reveal]").filter(
      (item) => !item.classList.contains("is-in")
    );
    if (!revealItems.length) return;

    if ("IntersectionObserver" in window) {
      if (!revealObserver) {
        revealObserver = new IntersectionObserver(
          (entries, observer) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-in");
                observer.unobserve(entry.target);
              }
            });
          },
          { rootMargin: "0px 0px -7% 0px", threshold: 0.08 }
        );
      }
      revealItems.forEach((item) => revealObserver.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add("is-in"));
    }
  }

  observeReveals();
  document.addEventListener("underboi:rendered", observeReveals);

  /* Galería: pestañas ----------------------------------------------------- */
  const tabs = $$(".tab");
  const panels = $$(".gallery-panel");

  function activateTab(tab, focusTab = false) {
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
    });

    panels.forEach((panel) => {
      panel.hidden = panel.id !== tab.getAttribute("aria-controls");
    });

    if (focusTab) tab.focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(tab));

    tab.addEventListener("keydown", (event) => {
      let next = null;

      if (event.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
      else if (event.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
      else if (event.key === "Home") next = tabs[0];
      else if (event.key === "End") next = tabs[tabs.length - 1];

      if (next) {
        event.preventDefault();
        activateTab(next, true);
      }
    });
  });

  /* Galería: visor -------------------------------------------------------- */
  const lightbox = $("#lightbox");
  const lightboxImg = $("#lightbox-img");
  const lightboxTag = $("#lightbox-tag");
  const lightboxCaption = $("#lightbox-caption");
  const lightboxCount = $("#lightbox-count");

  let lightboxItems = [];
  let lightboxIndex = 0;
  let lightboxTrigger = null;

  function renderLightbox() {
    const item = lightboxItems[lightboxIndex];
    if (!item || !lightboxImg) return;

    const image = $("img", item);
    lightboxImg.src = image.src;
    lightboxImg.alt = image.alt;

    const panel = item.closest(".gallery-panel");
    lightboxTag.textContent = panel?.dataset.label || "Galería";
    lightboxCaption.textContent = item.dataset.caption || "";
    lightboxCount.textContent = `${String(lightboxIndex + 1).padStart(2, "0")} / ${String(lightboxItems.length).padStart(2, "0")}`;
  }

  function openLightbox(items, index, trigger) {
    lightboxItems = items;
    lightboxIndex = index;
    lightboxTrigger = trigger;
    renderLightbox();
    lightbox.showModal();
    body.classList.add("no-scroll");
  }

  function stepLightbox(direction) {
    if (!lightboxItems.length) return;
    lightboxIndex = (lightboxIndex + direction + lightboxItems.length) % lightboxItems.length;
    renderLightbox();
  }

  document.addEventListener("click", (event) => {
    const shot = event.target.closest(".shot");
    if (!shot) return;
    const panel = shot.closest(".gallery-panel");
    if (!panel) return;
    const items = $$(".shot", panel);
    openLightbox(items, items.indexOf(shot), shot);
  });

  $(".lightbox__close")?.addEventListener("click", () => lightbox.close());
  $(".lightbox__nav--prev")?.addEventListener("click", () => stepLightbox(-1));
  $(".lightbox__nav--next")?.addEventListener("click", () => stepLightbox(1));

  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });

  lightbox?.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepLightbox(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepLightbox(1);
    }
  });

  lightbox?.addEventListener("close", () => {
    body.classList.remove("no-scroll");
    lightboxImg?.removeAttribute("src");
    lightboxTrigger?.focus();
  });

  /* Videos ---------------------------------------------------------------- */
  const videoModal = $("#video-modal");
  const videoFrame = $("#video-frame");
  const videoModalTitle = $("#video-modal-title");

  let videoTrigger = null;

  function openVideo(id, title, trigger) {
    if (!id || !videoModal || !videoFrame) return;

    const titleText = title || "Underboi";
    videoModalTitle.textContent = titleText;

    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&modestbranding=1`;
    iframe.title = titleText;
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";

    videoFrame.replaceChildren(iframe);
    videoTrigger = trigger || null;
    videoModal.showModal();
    body.classList.add("no-scroll");
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest(".js-video");
    if (!button) return;
    openVideo(button.dataset.video, button.dataset.title, button);
  });

  $(".video-modal__close")?.addEventListener("click", () => videoModal.close());

  videoModal?.addEventListener("click", (event) => {
    if (event.target === videoModal) videoModal.close();
  });

  videoModal?.addEventListener("close", () => {
    if (videoFrame) videoFrame.replaceChildren();
    body.classList.remove("no-scroll");
    videoTrigger?.focus();
  });
})();
