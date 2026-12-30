/* On Repeat — exploration behaviours shared by all three directions. */
(function () {
  const OR = window.OR;
  if (!OR) return;

  const asset = (path) => String(path || "").replace(/^assets\//, "../assets/");

  document.documentElement.dataset.ready = "true";

  /* ---- Reveals ------------------------------------------------------- */
  const revealNodes = Array.from(document.querySelectorAll("[data-reveal]"));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce || !("IntersectionObserver" in window)) {
    revealNodes.forEach((node) => {
      node.dataset.reveal = "visible";
    });
  } else {
    revealNodes.forEach((node, index) => {
      const rect = node.getBoundingClientRect();
      const delay = Number(node.dataset.revealDelay || Math.min(index % 6, 4) * 45);
      node.style.setProperty("--delay", `${delay}ms`);
      if (rect.top < window.innerHeight * 0.94) {
        node.dataset.reveal = "visible";
        return;
      }
      node.dataset.reveal = "hidden";
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.dataset.reveal = "visible";
            observer.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.06 },
      );
      observer.observe(node);
    });
  }

  /* ---- Mobile navigation --------------------------------------------- */
  document.querySelectorAll("[data-nav]").forEach((nav) => {
    const toggle = nav.querySelector("[data-nav-toggle]");
    const panel = nav.querySelector("[data-nav-panel]");
    if (!toggle || !panel) return;

    const setOpen = (open) => {
      nav.dataset.open = open ? "true" : "false";
      panel.dataset.open = open ? "true" : "false";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      document.body.style.overflow = open ? "hidden" : "";
      if (open) {
        const first = panel.querySelector("a, button");
        first && first.focus({ preventScroll: true });
      }
    };

    toggle.addEventListener("click", () => setOpen(nav.dataset.open !== "true"));
    panel.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.dataset.open === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024) setOpen(false);
    });
    setOpen(false);
  });

  /* ---- Edition modal ------------------------------------------------- */
  const modal = document.getElementById("edition-modal");
  if (modal) {
    const cover = modal.querySelector("[data-edition-cover]");
    const artist = modal.querySelector("[data-edition-artist]");
    const title = modal.querySelector("[data-edition-title]");
    const meta = modal.querySelector("[data-edition-meta]");
    const text = modal.querySelector("[data-edition-text]");
    const close = modal.querySelector("[data-edition-close]");
    let lastFocus = null;

    const open = (index) => {
      const item = OR.magazines[index];
      if (!item) return;
      lastFocus = document.activeElement;
      cover.src = asset(item.cover);
      cover.alt = `${item.artist} — ${item.title}`;
      artist.textContent = item.artist;
      title.textContent = item.title;
      meta.textContent = `Edición impresa · ${item.date}`;
      text.textContent = item.description;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => close.focus({ preventScroll: true }));
      setTimeout(() => close.focus({ preventScroll: true }), 60);
    };

    const closeModal = () => {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      lastFocus && lastFocus.focus({ preventScroll: true });
    };

    document.querySelectorAll("[data-edition]").forEach((trigger) => {
      trigger.addEventListener("click", (event) => {
        event.preventDefault();
        open(Number(trigger.dataset.edition));
      });
    });

    close.addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal.classList.contains("is-open")) closeModal();
      if (event.key !== "Tab" || !modal.classList.contains("is-open")) return;
      const focusable = Array.from(
        modal.querySelectorAll('button, a[href], input, [tabindex]:not([tabindex="-1"])'),
      ).filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  /* ---- Prototype switcher -------------------------------------------- */
  const proto = document.body.dataset.proto;
  if (proto) {
    const page = (location.pathname.split("/").pop() || "index.html").replace(/[^a-z0-9.-]/gi, "") || "index.html";
    const link = (id, label) =>
      `<a href="../propuesta-${id}/${page}"${proto === id ? ' aria-current="true"' : ""}>${label}</a>`;
    const nav = document.createElement("nav");
    nav.className = "proto-switcher";
    nav.setAttribute("aria-label", "Cambiar prototipo");
    nav.innerHTML = [
      "<span>Exploración</span>",
      link("a", "A · Edición"),
      link("b", "B · Registro"),
      link("c", "C · Sala"),
      '<a href="../index.html">Hub</a>',
    ].join("");
    document.body.appendChild(nav);
  }

  /* ---- Small helpers -------------------------------------------------- */
  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  /* Missing local assets fall back to a flat Stone plate, not a broken icon. */
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener(
      "error",
      () => {
        img.style.background = "var(--stone)";
        img.removeAttribute("src");
      },
      { once: true },
    );
  });
})();
