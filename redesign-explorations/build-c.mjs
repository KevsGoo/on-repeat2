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
  <footer class="c-foot">
    <div class="wrap">
      <div class="c-foot__top">
        <div>
          <p class="c-foot__wordmark">ON<br />REPEAT</p>
          <p class="c-foot__desc">Medio musical y productora audiovisual. Contenido de conciertos, magazines y cultura urbana desde Bogotá.</p>
        </div>
        <div class="c-foot__cols">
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
      <div class="c-foot__bottom">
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
    <title>${title} — On Repeat · Propuesta C</title>
    <meta name="description" content="${description}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400..700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="../assets/base.css" />
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body data-proto="c" data-view="${view}">
    <a class="skip" href="#main">Saltar al contenido</a>

    <header class="c-head" data-nav>
      <div class="wrap c-top">
        <a class="c-brand" href="index.html" aria-label="On Repeat — inicio">
          <img src="../assets/on-repeat-logo.png" alt="" width="30" height="30" />
          <span>On Repeat</span>
        </a>
        <nav class="c-nav" aria-label="Navegación principal">${navLinks(current)}</nav>
        <div class="c-tools">
          <a class="c-talk" href="mailto:onrepeattco@gmail.com">Hablemos</a>
          <button class="c-toggle" type="button" data-nav-toggle aria-expanded="false" aria-controls="c-mobile-nav">
            <span aria-hidden="true"></span>
            <span class="sr-only">Abrir menú</span>
          </button>
        </div>
      </div>

      <div class="c-drawer" id="c-mobile-nav" data-nav-panel>
        <nav aria-label="Navegación móvil">${navLinks(current, true)}</nav>
        <div class="c-drawer__foot">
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
const featured = content.magazines[0];
const rail = content.magazines
  .slice(1, 8)
  .map(
    (item, index) => `
      <button class="issue" type="button" data-edition="${index + 1}" aria-label="Abrir edición de ${item.artist}: ${item.title}">
        <span class="issue__frame"><img src="../${item.cover}" alt="${item.artist} — ${item.title}" loading="lazy" /><span class="issue__no">Ed. ${num(index + 1)}</span></span>
        <span class="issue__meta"><span class="artist">${item.artist}</span><span>${item.date.slice(0, 4)}</span></span>
        <span class="issue__title">${item.title}</span>
      </button>`,
  )
  .join("");

const liveList = content.highlights
  .slice(2, 5)
  .map(
    (item, index) => `
      <li><a href="${item.url}" target="_blank" rel="noopener noreferrer"><span class="n">${num(index + 2)}</span><span>${item.description}</span></a></li>`,
  )
  .join("");

const stats = content.metrics
  .map(
    (metric, index) => `
      <div class="c-stat">
        <p class="c-stat__value">${metric.value}</p>
        <p class="c-stat__label">${metric.label}</p>
        <p class="c-stat__text">${[
          "95 videos en menos de 180 días, sin pausas.",
          "El promedio en TikTok es 2–5%. Nosotros triplicamos.",
          "Promedio de views por cada pieza publicada.",
          "Géneros, épocas y artistas en seis meses.",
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
  <section class="c-hero">
    <div class="wrap">
      <div class="c-hero__grid">
        <div class="c-hero__copy">
          <p class="c-kicker">Medio musical y productora audiovisual</p>
          <h1>Lo vivimos, lo sentimos y lo <span>celebramos</span>.</h1>
          <p class="c-hero__deck">Sin fórmulas, sin atajos: presencia real en la escena, contada con criterio editorial y producción propia.</p>
          <div class="c-actions">
            <a class="btn" href="videos.html">Ver el archivo <span aria-hidden="true">→</span></a>
            <a class="link" href="produccion.html">Producción</a>
          </div>
        </div>
        <figure class="c-hero__image">
          <img src="../assets/img/hero-01.jpg" alt="On Repeat en vivo — fotografía de concierto" />
          <figcaption><span>En vivo · Bogotá</span><span>Registro 2026</span></figcaption>
        </figure>
      </div>
      <div class="c-hero__meta">
        <span>Bogotá · Colombia</span>
        <span>@onrepeat.col</span>
        <span>95 videos · 1.4M views</span>
      </div>
    </div>
  </section>

  <section class="c-sala" id="salas" aria-labelledby="c-sala-1">
    <div class="wrap">
      <div class="c-sala__head">
        <div>
          <p class="c-sala__no">01 <span>Sala</span></p>
          <h2 class="c-sala__title" id="c-sala-1">En vivo</h2>
        </div>
        <div class="c-sala__side">
          <p class="c-sala__deck">Cobertura propia de conciertos, reviews y momentos de la escena. Piezas producidas por On Repeat, no reposts.</p>
          <a class="link" href="videos.html">Ver el archivo completo <span aria-hidden="true">→</span></a>
        </div>
      </div>

      <div class="c-live" data-reveal>
        <figure class="c-live__figure">
          <img src="../assets/img/hero-02.jpg" alt="On Repeat en vivo — fotografía de concierto" loading="lazy" />
          <figcaption class="c-live__caption"><span>Concierto · Cobertura On Repeat</span><span>Bogotá · Colombia</span></figcaption>
        </figure>
        <div>
          <p class="c-live__quote">“${content.highlights[2].description}”</p>
          <ul class="c-live__list">${liveList}</ul>
          <a class="link c-live__more" href="https://www.tiktok.com/@onrepeat.col" target="_blank" rel="noopener noreferrer">Abrir TikTok <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </div>
  </section>

  <section class="c-sala c-sala--stone" id="ediciones" aria-labelledby="c-sala-2">
    <div class="wrap">
      <div class="c-sala__head">
        <div>
          <p class="c-sala__no">02 <span>Sala</span></p>
          <h2 class="c-sala__title" id="c-sala-2">Edición impresa</h2>
        </div>
        <div class="c-sala__side">
          <p class="c-sala__deck">Magazines diseñados como objetos editoriales. Portada, artista y una historia que se hojea, no un feed de noticias.</p>
          <a class="link" href="magazines.html">Ver todas las ediciones <span aria-hidden="true">→</span></a>
        </div>
      </div>

      <div class="c-feature" data-reveal>
        <figure class="c-feature__cover">
          <img src="../${featured.cover}" alt="${featured.artist} — ${featured.title}" loading="lazy" />
          <figcaption class="c-feature__label"><span>Edición ${num(0)}</span><span>${featured.date}</span></figcaption>
        </figure>
        <div class="c-feature__text">
          <p class="c-kicker">Portada</p>
          <h3>${featured.artist}</h3>
          <p class="c-feature__title">${featured.title}</p>
          <p class="c-feature__excerpt">${featured.excerpt}</p>
          <button class="btn" type="button" data-edition="0">Leer la edición <span aria-hidden="true">→</span></button>
          <div class="c-rail">${rail}</div>
          <div class="c-rail__note"><span>Archivo de ediciones · ${String(content.magazines.length).padStart(2, "0")}</span><span>Desliza →</span></div>
        </div>
      </div>
    </div>
  </section>

  <section class="c-sala" id="banda" aria-labelledby="c-sala-3">
    <div class="wrap">
      <div class="c-sala__head">
        <div>
          <p class="c-sala__no">03 <span>Sala</span></p>
          <h2 class="c-sala__title" id="c-sala-3">La banda sonora</h2>
        </div>
        <div class="c-sala__side">
          <p class="c-sala__deck">${content.playlist.deck}</p>
          <a class="link" href="${content.brand.playlist}" target="_blank" rel="noopener noreferrer">Abrir playlist <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <div class="c-sound" data-reveal>
        <div>
          <p class="c-sound__quote">“${content.playlist.quote}”</p>
          <p class="c-sound__body">${content.playlist.body}</p>
          <a class="btn btn--cherry" href="${content.brand.playlist}" target="_blank" rel="noopener noreferrer">Abrir en Spotify <span aria-hidden="true">↗</span></a>
        </div>
        <div>
          <div class="c-sound__embed">
            <iframe title="Playlist de On Repeat en Spotify" src="${content.brand.playlistEmbed}" height="352" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>
          </div>
          <div class="c-sound__note"><span>Playlist semanal</span><span>Spotify · On Repeat</span></div>
        </div>
      </div>
    </div>
  </section>

  <section class="c-sala" id="constancia" aria-labelledby="c-sala-4">
    <div class="wrap">
      <div class="c-sala__head">
        <div>
          <p class="c-sala__no">04 <span>Sala</span></p>
          <h2 class="c-sala__title" id="c-sala-4">La constancia</h2>
        </div>
        <div class="c-sala__side">
          <p class="c-sala__deck">Presencia sin pausas en la escena, medida con números reales. Sin virales comprados, sin trucos.</p>
          <a class="link" href="videos.html">Ver los videos <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div class="c-stats" data-reveal>${stats}</div>
    </div>
  </section>

  <section class="c-sala c-sala--stone" id="archivo" aria-labelledby="c-sala-5">
    <div class="wrap">
      <div class="c-sala__head">
        <div>
          <p class="c-sala__no">05 <span>Sala</span></p>
          <h2 class="c-sala__title" id="c-sala-5">Archivo visual</h2>
        </div>
        <div class="c-sala__side">
          <p class="c-sala__deck">Portafolio de fotografía, artistas y momentos capturados por On Repeat.</p>
          <a class="link" href="magazines.html">Ver archivo <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div class="c-covers" data-reveal>
        <div class="cover-grid" id="cover-grid" data-limit="6"></div>
      </div>
    </div>
  </section>

  <section class="c-sala c-sala--ink" id="produccion" aria-labelledby="c-sala-6">
    <div class="wrap">
      <div class="c-sala__head">
        <div>
          <p class="c-sala__no">06 <span>Sala</span></p>
          <h2 class="c-sala__title" id="c-sala-6">Producción</h2>
        </div>
        <div class="c-sala__side">
          <p class="c-sala__deck">Contenido audiovisual para artistas, sellos, promotoras y marcas. El mismo criterio, aplicado a tu proyecto.</p>
          <a class="link" href="produccion.html" style="border-color: rgba(244, 239, 229, 0.5)">Ver dossier <span aria-hidden="true">→</span></a>
        </div>
      </div>

      <div class="c-prod" data-reveal>
        <figure class="c-prod__still">
          <img src="../assets/concert-fans-poster.jpg" alt="Público en un concierto cubierto por On Repeat" loading="lazy" />
          <figcaption>Concierto · Bogotá · Producción On Repeat</figcaption>
        </figure>
        <div>
          <p class="c-prod__quote">“${content.production.quote}”</p>
          <div class="steps">${steps}</div>
        </div>
        <div>
          <p class="c-kicker" style="color: rgba(244, 239, 229, 0.6)">Hablemos</p>
          <p class="c-sala__deck" style="color: rgba(244, 239, 229, 0.72); margin-top: 0.8rem">${content.production.promise}</p>
          <a class="btn btn--butter" href="mailto:onrepeattco@gmail.com" style="margin-top: 1.2rem">Contáctanos <span aria-hidden="true">→</span></a>
          <ul class="c-prod__channels">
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
    description: "Archivo de cobertura propia. Prototipo C.",
    current: "videos",
    view: "videos",
    main: videosMain,
  },
  "magazines.html": {
    title: "Magazines",
    description: "Archivo editorial impreso. Prototipo C.",
    current: "magazines",
    view: "magazines",
    main: magazinesMain,
  },
  "produccion.html": {
    title: "Producción",
    description: "Producción audiovisual. Prototipo C.",
    current: "produccion",
    view: "produccion",
    main: productionMain,
  },
};

fs.writeFileSync(
  path.join(root, "propuesta-c", "index.html"),
  shell({
    title: "Sala",
    description: "Prototipo C — On Repeat como sala editorial abierta.",
    current: "inicio",
    view: "home",
    main: homeMain,
  }),
);

for (const [file, page] of Object.entries(pages)) {
  fs.writeFileSync(path.join(root, "propuesta-c", file), shell(page));
}

console.log("C pages written");
