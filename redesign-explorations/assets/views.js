/* On Repeat — exploration views.
   Renders the database-backed lists (magazines, video archive, cover archive)
   into every direction so the prototypes all use the same real content. */
(function () {
  const OR = window.OR;
  if (!OR) return;

  const asset = (path) => String(path || "").replace(/^assets\//, "../assets/");
  const esc = (value) =>
    String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  const num = (index) => String(index + 1).padStart(2, "0");
  const count = (value) => String(value).padStart(2, "0");

  const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  const date = (iso) => {
    if (!iso) return "";
    const [y, m, d] = iso.slice(0, 10).split("-");
    if (!y || !m || !d) return "";
    return `${d} ${MONTHS[Number(m) - 1]} ${y}`;
  };

  /* Counts ------------------------------------------------------------- */
  document.querySelectorAll("[data-count]").forEach((node) => {
    const key = node.dataset.count;
    const value =
      key === "magazines"
        ? OR.magazines.length
        : key === "videos"
          ? OR.archive.length
          : key === "covers"
            ? OR.covers.length
            : 0;
    node.textContent = `${count(value)} ${node.dataset.suffix || ""}`.trim();
  });

  /* Magazines ---------------------------------------------------------- */
  const magazineGrid = document.getElementById("magazine-grid");
  if (magazineGrid) {
    const limit = Number(magazineGrid.dataset.limit || OR.magazines.length);
    magazineGrid.innerHTML = OR.magazines
      .slice(0, limit)
      .map(
        (item, index) => `
        <button class="issue" type="button" data-edition="${index}" aria-label="Abrir edición de ${esc(item.artist)}: ${esc(item.title)}">
          <span class="issue__frame"><img src="${asset(item.cover)}" alt="${esc(item.artist)} — ${esc(item.title)}" loading="lazy" /><span class="issue__no">Ed. ${num(index)}</span></span>
          <span class="issue__meta"><span class="artist">${esc(item.artist)}</span><span class="issue__date">${date(item.date)}</span></span>
          <span class="issue__title">${esc(item.title)}</span>
        </button>`,
      )
      .join("");
  }

  /* Video archive ------------------------------------------------------ */
  const videoArchive = document.getElementById("video-archive");
  if (videoArchive) {
    videoArchive.innerHTML = OR.archive
      .map(
        (item) => `
        <a class="archive-row${item.curated ? " curated" : ""}" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">
          <span class="n">${num(item.n - 1)}</span>
          <span class="caption">${esc(item.description)}</span>
          <span class="tag">${item.curated ? "Destacado" : "TikTok"} ↗</span>
        </a>`,
      )
      .join("");
  }

  /* Highlight list ----------------------------------------------------- */
  const highlightList = document.getElementById("highlight-list");
  if (highlightList) {
    const limit = Number(highlightList.dataset.limit || 5);
    highlightList.innerHTML = OR.highlights
      .slice(0, limit)
      .map(
        (item, index) => `
        <a class="archive-row curated" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">
          <span class="n">${num(index)}</span>
          <span class="caption">${esc(item.description)}</span>
          <span class="tag">TikTok ↗</span>
        </a>`,
      )
      .join("");
  }

  /* Cover archive ------------------------------------------------------ */
  const coverGrid = document.getElementById("cover-grid");
  if (coverGrid) {
    const limit = Number(coverGrid.dataset.limit || OR.covers.length);
    coverGrid.innerHTML = OR.covers
      .slice(0, limit)
      .map(
        (item, index) => `
        <figure class="cover">
          <img src="${asset(item.image)}" alt="${esc(item.title || item.artist || "Fotografía de On Repeat")}" loading="lazy" />
          <figcaption><span>${num(index)}</span><span>${esc(item.artist || item.title || "On Repeat")}</span></figcaption>
        </figure>`,
      )
      .join("");
  }

  /* Edition modal ------------------------------------------------------ */
  document.querySelectorAll("[data-edition-modal]").forEach((host) => {
    const modal = document.createElement("div");
    modal.id = "edition-modal";
    modal.className = "or-modal";
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML = `
      <div class="or-modal__panel" role="dialog" aria-modal="true" aria-labelledby="edition-title">
        <div class="or-modal__cover"><img data-edition-cover src="" alt="" /></div>
        <div class="or-modal__body">
          <p class="kicker" data-edition-meta>Edición impresa</p>
          <p class="kicker" data-edition-artist style="color: var(--cherry-deep)"></p>
          <h2 id="edition-title" data-edition-title></h2>
          <p class="or-modal__text" data-edition-text></p>
          <a class="link" href="magazines.html" style="margin-top: 1.2rem">Ver archivo completo</a>
        </div>
        <button class="or-modal__close" type="button" data-edition-close aria-label="Cerrar edición">✕</button>
      </div>`;
    host.replaceWith(modal);
  });
})();
