import fs from "node:fs";
import path from "node:path";
import { videosMain, magazinesMain, productionMain } from "./_parts.mjs";

const root = path.dirname(new URL(import.meta.url).pathname);
const content = JSON.parse(fs.readFileSync(path.join(root, "data", "content.json"), "utf8"));

const nav = [
  ["index.html", "Inicio", "inicio"],
  ["videos.html", "Videos", "videos"],
  ["magazines.html", "Magazines", "magazines"],
  ["index.html#archivo", "Cover", "cover"],
  ["produccion.html", "Producción", "produccion"],
];

const navLinks = (current, mobile = false) =>
  nav
    .map(
      ([href, label, key]) =>
        `<a href="${href}"${current === key ? ' aria-current="page"' : ""}>${label}${mobile ? ' <span aria-hidden="true">↗</span>' : ""}</a>`,
    )
    .join("");

const num = (index) => String(index + 1).padStart(2, "0");

const footer = `
  <footer class="b-foot">
    <div class="wrap">
      <div class="b-foot__top">
        <div>
          <p class="b-foot__wordmark">ON<br />REPEAT</p>
          <p class="b-foot__desc">Medio musical y productora audiovisual. Contenido de conciertos, magazines y cultura urbana desde Bogotá.</p>
        </div>
        <div class="b-foot__cols">
          <div>
            <h3>Explora</h3>
            <a href="index.html">Inicio</a>
            <a href="videos.html">Videos</a>
            <a href="magazines.html">Magazines</a>
            <a href="index.html#archivo">Cover</a>
          </div>
          <div>
            <h3>Producción</h3>
            <a href="produccion.html">Producción</a>
            <a href="mailto:onrepeattco@gmail.com">Hablemos</a>
            <a href="https://www.tiktok.com/@onrepeat.col" target="_blank" rel="noopener noreferrer">Videos en vivo</a>
          </div>
          <div>
            <h3>Sigue</h3>
            <a href="https://www.tiktok.com/@onrepeat.col" target="_blank" rel="noopener noreferrer">TikTok</a>
            <a href="https://www.instagram.com/onrepeat.col/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://open.spotify.com/user/31h3wf3qxpang7mencnlcpr7j6jy" target="_blank" rel="noopener noreferrer">Spotify</a>
          </div>
          <div>
            <h3>Contacto</h3>
            <a href="mailto:onrepeattco@gmail.com">onrepeattco@gmail.com</a>
            <a href="mailto:onrepeattco@gmail.com">@kevsgoo · @juliaanasep</a>
          </div>
        </div>
      </div>
      <div class="b-foot__bottom">
        <span>© <span data-year></span> On Repeat · Prototipo de exploración</span>
        <span>Bogotá · Colombia</span>
      </div>
    </div>
  </footer>`;

function shell({ title, description, current, view, main }) {
  return `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title} — On Repeat · Propuesta B</title>
    <meta name="description" content="${description}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400..700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="../assets/base.css" />
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body data-proto="b" data-view="${view}">
    <a class="skip" href="#main">Saltar al contenido</a>

    <header class="b-head" data-nav>
      <div class="wrap">
        <div class="b-top">
          <a class="b-brand" href="index.html" aria-label="On Repeat — inicio">
            <img src="../assets/on-repeat-logo.png" alt="" width="34" height="34" />
            <span>On Repeat</span>
          </a>
          <nav class="b-nav" aria-label="Navegación principal">${navLinks(current)}</nav>
          <div class="b-tools">
            <a class="b-talk" href="mailto:onrepeattco@gmail.com">Hablemos</a>
            <button class="b-toggle" type="button" data-nav-toggle aria-expanded="false" aria-controls="b-mobile-nav">
              <span aria-hidden="true"></span>
              <span class="sr-only">Abrir menú</span>
            </button>
          </div>
        </div>
        <div class="b-meta">
          <span>Registro · Bogotá</span>
          <span>04°35′N 74°04′W</span>
          <span>2026 · @onrepeat.col</span>
        </div>
      </div>

      <div class="b-drawer" id="b-mobile-nav" data-nav-panel>
        <nav aria-label="Navegación móvil">${navLinks(current, true)}</nav>
        <div class="b-drawer__foot">
          <a class="btn btn--cherry" href="produccion.html">Hablemos de tu proyecto <span aria-hidden="true">→</span></a>
          <a class="btn" href="mailto:onrepeattco@gmail.com">onrepeattco@gmail.com</a>
        </div>
      </div>
    </header>

    <main id="main">${main}</main>
    ${footer}

    <script src="../data/content.js"></script>
    <script src="../assets/views.js"></script>
    <script src="../assets/base.js"></script>
  </body>
</html>`;
}

/* ------------------------------------------------------------------ Home */
const frames = content.hero.images
  .slice(0, 5)
  .map(
    (src, index) => `
      <figure class="b-frame${index === 0 ? " b-frame--lead" : ""}">
        <img src="../${src}" alt="On Repeat en vivo — fotografía de concierto ${index + 1}" ${index === 0 ? "" : 'loading="lazy"'} />
        <figcaption class="b-frame__label">Frame ${num(index)} · ${index === 0 ? "En vivo" : "Cobertura"}</figcaption>
      </figure>`,
  )
  .join("");

const posts = content.highlights
  .slice(0, 6)
  .map(
    (item, index) => `
      <a class="b-post" href="${item.url}" target="_blank" rel="noopener noreferrer">
        <span class="b-post__no">${num(index)}</span>
        <div>
          <p class="b-post__text">${item.description}</p>
          <p class="b-post__meta"><span>TikTok · Cobertura</span><span>Ver ↗</span></p>
        </div>
      </a>`,
  )
  .join("");

const rail = content.magazines
  .map(
    (item, index) => `
      <button class="issue" type="button" data-edition="${index}" aria-label="Abrir edición de ${item.artist}: ${item.title}">
        <span class="issue__frame"><img src="../${item.cover}" alt="${item.artist} — ${item.title}" loading="lazy" /><span class="issue__no">Ed. ${num(index)}</span></span>
        <span class="issue__meta"><span class="artist">${item.artist}</span><span>${item.date.slice(0, 4)}</span></span>
        <span class="issue__title">${item.title}</span>
      </button>`,
  )
  .join("");

const stats = content.metrics
  .map(
    (metric, index) => `
      <div class="b-stat">
        <p class="b-stat__value">${metric.value}</p>
        <p class="b-stat__label">${metric.label}</p>
        <p class="b-stat__text">${[
          "95 videos en menos de 180 días. Un promedio de 7,800 views diarios, sin pausas.",
          "El promedio en TikTok es 2–5%. Nosotros triplicamos esa cifra.",
          "Cada pieza de contenido promedia 14,700 views.",
          "Conciertos, reviews, playlists y tendencias en tiempo real.",
        ][index]}</p>
      </div>`,
  )
  .join("");

const steps = content.production.steps
  .map(
    (step, index) => `
      <div class="step"><span class="n">${num(index)}</span><div><h4>${step.title}</h4><p>${step.text}</p></div></div>`,
  )
  .join("");

const homeMain = `
  <section class="b-hero">
    <div class="wrap">
      <div class="b-hero__grid">
        <div class="b-hero__copy">
          <p class="b-coord">On Repeat · Registro 2026 · Bogotá</p>
          <h1 class="b-display">Sin fórmulas,<br /><em>sin atajos</em></h1>
          <p class="b-deck">Medio musical y productora audiovisual. Contenido de conciertos, magazines y cultura urbana desde Bogotá.</p>
          <div class="b-actions">
            <a class="btn btn--butter" href="videos.html">Ver el registro <span aria-hidden="true">→</span></a>
            <a class="btn" href="produccion.html">Producción</a>
          </div>
        </div>
        <div class="b-sheet">
          ${frames}
          <div class="b-frame b-frame--note">
            <p>Presencia real<br />en la escena</p>
            <p><strong>95<br />videos</strong></p>
            <p>1.4M views<br />14.3% engagement</p>
          </div>
        </div>
      </div>
    </div>

    <div class="b-ticker" aria-hidden="true">
      <div class="b-ticker__track">
        <span>95 videos</span><span>1.4M views</span><span>14.3% engagement</span><span>Bogotá · Colombia</span><span>@onrepeat.col</span>
        <span>95 videos</span><span>1.4M views</span><span>14.3% engagement</span><span>Bogotá · Colombia</span><span>@onrepeat.col</span>
      </div>
    </div>
  </section>

  <section class="b-section" id="archivo" aria-labelledby="b-archive-title">
    <div class="wrap">
      <div class="b-head">
        <div>
          <p class="b-head__no">Capítulo 01 · Archivo</p>
          <h2 class="b-head__title" id="b-archive-title">En vivo</h2>
        </div>
        <div class="b-head__side">
          <p>Cobertura propia de conciertos, reviews y momentos de la escena. Piezas producidas por On Repeat, no reposts.</p>
          <a class="link" href="videos.html">Ver el archivo completo <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div class="b-posts" data-reveal>${posts}</div>
    </div>
  </section>

  <section class="b-section b-section--paper" id="ediciones" aria-labelledby="b-mag-title">
    <div class="wrap">
      <div class="b-head">
        <div>
          <p class="b-head__no">Capítulo 02 · Inserto</p>
          <h2 class="b-head__title" id="b-mag-title">Magazines</h2>
        </div>
        <div class="b-head__side">
          <p>Magazines diseñados como objetos editoriales. Portada, artista y una historia que se hojea, no un feed de noticias.</p>
          <a class="link" href="magazines.html">Ver todas las ediciones <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div class="b-rail" data-reveal>${rail}</div>
      <div class="b-rail__note"><span>Archivo de ediciones · ${String(content.magazines.length).padStart(2, "0")}</span><span>Desliza →</span></div>
    </div>
  </section>

  <section class="b-section b-section--cherry" id="constancia" aria-labelledby="b-stats-title">
    <div class="wrap">
      <div class="b-head">
        <div>
          <p class="b-head__no">Capítulo 03 · Constancia</p>
          <h2 class="b-head__title" id="b-stats-title">La constancia</h2>
        </div>
        <div class="b-head__side">
          <p>Presencia sin pausas en la escena, medida con números reales. Sin virales comprados, sin trucos.</p>
          <a class="link" href="videos.html">Ver los videos <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div class="b-stats" data-reveal>${stats}</div>
    </div>
  </section>

  <section class="b-section" id="archivo-visual" aria-labelledby="b-cover-title">
    <div class="wrap">
      <div class="b-head">
        <div>
          <p class="b-head__no">Capítulo 04 · Cover</p>
          <h2 class="b-head__title" id="b-cover-title">Archivo visual</h2>
        </div>
        <div class="b-head__side">
          <p>Portafolio de fotografía, artistas y momentos capturados por On Repeat.</p>
          <a class="link" href="magazines.html">Ver archivo <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div class="cover-grid" id="cover-grid" data-limit="6" data-reveal></div>
    </div>
  </section>

  <section class="b-section" id="produccion" aria-labelledby="b-prod-title">
    <div class="wrap">
      <div class="b-head">
        <div>
          <p class="b-head__no">Capítulo 05 · Contratapa</p>
          <h2 class="b-head__title" id="b-prod-title">Producción</h2>
        </div>
        <div class="b-head__side">
          <p>Contenido audiovisual para artistas, sellos, promotoras y marcas. El mismo criterio, aplicado a tu proyecto.</p>
          <a class="link" href="produccion.html">Ver dossier <span aria-hidden="true">→</span></a>
        </div>
      </div>

      <div class="b-prod" data-reveal>
        <figure class="b-prod__still">
          <img src="../assets/concert-fans-poster.jpg" alt="Público en un concierto cubierto por On Repeat" loading="lazy" />
          <figcaption>Concierto · Bogotá · Producción On Repeat</figcaption>
        </figure>
        <div>
          <p class="b-prod__quote">“Si eres una empresa, promotora, sello, artista o marca que quiere conectar con la escena urbana de verdad, hablemos.”</p>
          <div class="steps">${steps}</div>
        </div>
        <div>
          <p class="eyebrow">Hablemos</p>
          <p class="b-stat__text" style="color: rgba(244, 239, 229, 0.75)">Cada proyecto se piensa desde cero: alcance, entregables y tiempos se definen contigo.</p>
          <a class="btn btn--butter" href="mailto:onrepeattco@gmail.com" style="margin-top: 1.2rem">Contáctanos <span aria-hidden="true">→</span></a>
          <ul class="b-prod__channels">
            <li><a href="https://www.tiktok.com/@onrepeat.col" target="_blank" rel="noopener noreferrer"><span>TikTok</span><span>@onrepeat.col ↗</span></a></li>
            <li><a href="https://www.instagram.com/onrepeat.col/" target="_blank" rel="noopener noreferrer"><span>Instagram</span><span>@onrepeat.col ↗</span></a></li>
            <li><a href="https://open.spotify.com/user/31h3wf3qxpang7mencnlcpr7j6jy" target="_blank" rel="noopener noreferrer"><span>Spotify</span><span>Playlist oficial ↗</span></a></li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <div data-edition-modal></div>`;

/* --------------------------------------------------------- Inner pages */
const pages = {
  "videos.html": {
    title: "Videos",
    description: "Archivo de cobertura propia. Prototipo B.",
    current: "videos",
    view: "videos",
    main: videosMain,
  },
  "magazines.html": {
    title: "Magazines",
    description: "Archivo editorial impreso. Prototipo B.",
    current: "magazines",
    view: "magazines",
    main: magazinesMain,
  },
  "produccion.html": {
    title: "Producción",
    description: "Producción audiovisual. Prototipo B.",
    current: "produccion",
    view: "produccion",
    main: productionMain,
  },
};

fs.writeFileSync(
  path.join(root, "propuesta-b", "index.html"),
  shell({
    title: "Registro",
    description: "Prototipo B — On Repeat como registro vivo de la escena.",
    current: "inicio",
    view: "home",
    main: homeMain,
  }),
);

for (const [file, page] of Object.entries(pages)) {
  fs.writeFileSync(path.join(root, "propuesta-b", file), shell(page));
}

console.log("B pages written");
