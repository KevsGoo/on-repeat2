import fs from "node:fs";
import path from "node:path";

const root = path.dirname(new URL(import.meta.url).pathname);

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
        `<a href="${href}"${current === key ? ' aria-current="page"' : ""}>${label}${mobile ? ' <span aria-hidden="true">→</span>' : ""}</a>`,
    )
    .join("");

function shell({ title, description, current, view, main }) {
  return `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title} — On Repeat · Propuesta A</title>
    <meta name="description" content="${description}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400..700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="../assets/base.css" />
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body data-proto="a" data-view="${view}">
    <a class="skip" href="#main">Saltar al contenido</a>

    <header class="masthead" data-nav>
      <div class="wrap">
        <div class="masthead__bar">
          <a class="brand" href="index.html" aria-label="On Repeat — inicio">
            <img src="../assets/on-repeat-logo.png" alt="" width="40" height="40" />
            <span>On Repeat</span>
          </a>
          <nav class="nav" aria-label="Navegación principal">${navLinks(current)}</nav>
          <div class="masthead__tools">
            <a class="masthead__talk" href="mailto:onrepeattco@gmail.com">Hablemos</a>
            <button class="nav-toggle" type="button" data-nav-toggle aria-expanded="false" aria-controls="mobile-nav">
              <span aria-hidden="true"></span>
              <span class="sr-only">Abrir menú</span>
            </button>
          </div>
        </div>

        <div class="masthead__edition">
          <p><b>Edición N.º 01</b> · Registro 2026</p>
          <p>Bogotá, Colombia · Medio musical y productora audiovisual</p>
          <p>Contenido de conciertos, magazines y cultura urbana</p>
        </div>
      </div>

      <div class="mobile-nav" id="mobile-nav" data-nav-panel>
        <nav aria-label="Navegación móvil">${navLinks(current, true)}</nav>
        <div class="mobile-nav__foot">
          <a class="btn btn--cherry" href="produccion.html">Hablemos de tu proyecto <span aria-hidden="true">→</span></a>
          <a class="btn" href="mailto:onrepeattco@gmail.com">onrepeattco@gmail.com</a>
        </div>
      </div>
    </header>

    <main id="main">${main}</main>

    <footer class="footer">
      <div class="wrap">
        <div class="footer__top">
          <div>
            <p class="footer__wordmark">ON<br />REPEAT</p>
            <p class="footer__desc">Medio musical y productora audiovisual. Contenido de conciertos, magazines y cultura urbana desde Bogotá.</p>
          </div>
          <div class="footer__cols">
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
        <div class="footer__bottom">
          <span>© <span data-year></span> On Repeat · Prototipo de exploración</span>
          <span>Bogotá · Colombia</span>
        </div>
      </div>
    </footer>

    <script src="../data/content.js"></script>
    <script src="../assets/views.js"></script>
    <script src="../assets/base.js"></script>
    <script src="app.js"></script>
  </body>
</html>`;
}

const contactBand = (label, title, text) => `
  <section class="contact-band">
    <div class="wrap">
      <p class="eyebrow" style="color: var(--bone)">${label}</p>
      <h2>${title}</h2>
      <p>${text}</p>
      <div style="display: flex; flex-wrap: wrap; gap: 0.9rem; align-items: center">
        <a class="btn btn--butter" href="mailto:onrepeattco@gmail.com">Contáctanos <span aria-hidden="true">→</span></a>
        <a class="link" href="mailto:onrepeattco@gmail.com" style="border-color: var(--bone)">onrepeattco@gmail.com</a>
      </div>
    </div>
  </section>`;

/* ---------------------------------------------------------------- Videos */
const videosPage = shell({
  title: "Videos",
  description: "Cobertura propia de conciertos, reviews y momentos de la escena. Prototipo A.",
  current: "videos",
  view: "videos",
  main: `
    <section class="page-head">
      <div class="wrap">
        <div class="page-head__meta">
          <span>Archivo · TikTok</span>
          <span data-count="videos" data-suffix="publicaciones"></span>
          <span>@onrepeat.col</span>
        </div>
        <h1>Videos</h1>
        <div class="page-head__intro">
          <p>Cobertura propia de conciertos, reviews y momentos de la escena. Piezas producidas por On Repeat, no reposts.</p>
          <a class="link" href="https://www.tiktok.com/@onrepeat.col" target="_blank" rel="noopener noreferrer">Abrir TikTok <span aria-hidden="true">↗</span></a>
        </div>
        <p class="kicker" style="margin-top: 1.2rem; opacity: 0.7">95 videos · 1.4M views · 14.3% engagement · 180 días</p>
      </div>
    </section>

    <section class="wrap">
      <div class="film" data-reveal>
        <div>
          <div class="film__player">
            <video controls playsinline preload="metadata" poster="../assets/concert-fans-poster.jpg">
              <source src="../assets/concert-fans.MP4" type="video/mp4" />
              Tu navegador no soporta video HTML5.
            </video>
          </div>
          <div class="film__caption"><span>Concert fans · Bogotá · Producción On Repeat</span><span>En vivo</span></div>
        </div>
        <div class="film__side">
          <p class="eyebrow">Archivo en movimiento</p>
          <h2>No reposts.<br />Presencia real.</h2>
          <p>Grabamos en la escena, no desde el escritorio. Cada pieza nace de estar en el concierto, con acceso y criterio editorial.</p>
          <a class="btn btn--cherry" href="https://www.tiktok.com/@onrepeat.col" target="_blank" rel="noopener noreferrer">Abrir TikTok <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <div class="index-archive">
        <div class="index-archive__head">
          <h2>Archivo</h2>
          <span>Publicaciones recientes · <span data-count="videos"></span></span>
        </div>
        <div class="archive-grid" id="video-archive" data-reveal></div>
      </div>
    </section>

    ${contactBand(
      "Producción · Después de la cobertura",
      "Tu proyecto, en el archivo.",
      "Contenido audiovisual para artistas, sellos, promotoras y marcas. El mismo criterio que ves en nuestro trabajo, aplicado a tu proyecto.",
    )}
  `,
});

/* ------------------------------------------------------------- Magazines */
const magazinesPage = shell({
  title: "Magazines",
  description: "Magazines diseñados como objetos editoriales. Prototipo A.",
  current: "magazines",
  view: "magazines",
  main: `
    <section class="page-head">
      <div class="wrap">
        <div class="page-head__meta">
          <span>Archivo editorial</span>
          <span data-count="magazines" data-suffix="ediciones"></span>
          <span>Edición impresa</span>
        </div>
        <h1>Magazines</h1>
        <div class="page-head__intro">
          <p>Magazines diseñados como objetos editoriales. Portada, artista y una historia que se hojea, no un feed de noticias.</p>
          <a class="link" href="videos.html">Ver videos <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>

    <section class="wrap" style="padding-bottom: clamp(2.5rem, 6vw, 4.5rem)">
      <div class="issue-grid" id="magazine-grid" data-reveal></div>
      <p class="kicker" style="margin-top: 1.4rem; opacity: 0.65">Toca una portada para leer la edición</p>

      <div style="margin-top: clamp(2.5rem, 6vw, 4rem)">
        <div class="index-archive__head" style="border-top: 1px solid var(--ink)">
          <h2>Archivo visual</h2>
          <a class="link" href="index.html#archivo">Ver portadas <span aria-hidden="true">→</span></a>
        </div>
        <div class="cover-grid" id="cover-grid" data-limit="6" data-reveal></div>
      </div>
    </section>

    <div data-edition-modal></div>

    ${contactBand(
      "Magazines · Edición impresa",
      "Cada edición, un objeto.",
      "Portada, artista y una historia que se hojea. Si tienes un lanzamiento o una historia que merece este formato, hablemos.",
    )}
  `,
});

/* ------------------------------------------------------------ Producción */
const productionPage = shell({
  title: "Producción",
  description: "Producción audiovisual para artistas, sellos, promotoras y marcas. Prototipo A.",
  current: "produccion",
  view: "produccion",
  main: `
    <section class="page-head">
      <div class="wrap">
        <div class="page-head__meta">
          <span>On Repeat · Producción</span>
          <span>Bogotá · Colombia</span>
          <span>Dossier</span>
        </div>
        <h1>Producción</h1>
        <div class="page-head__intro">
          <p>Contenido audiovisual para artistas, sellos, promotoras y marcas. Cuéntanos qué necesitas y lo pensamos contigo.</p>
          <a class="link" href="mailto:onrepeattco@gmail.com">Hablemos <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>

    <section class="wrap">
      <div class="dossier" data-reveal>
        <figure class="production__still dossier__still">
          <img src="../assets/concert-fans-poster.jpg" alt="Público en un concierto cubierto por On Repeat" />
          <figcaption>Concierto · Bogotá · Producción On Repeat</figcaption>
        </figure>

        <div>
          <p class="eyebrow">El criterio</p>
          <p class="dossier__quote">“El mismo criterio que ves en nuestro trabajo, aplicado a tu proyecto.”</p>
          <p class="dossier__body">Cada proyecto se define contigo: alcance, entregables y tiempos. Construimos la propuesta desde cero, según lo que necesitas.</p>

          <div class="steps" style="border-color: var(--line)">
            <div class="step" style="border-color: var(--line)">
              <span class="n" style="color: var(--cherry)">01</span>
              <div><h4 style="color: var(--ink)">Conversamos</h4><p style="color: var(--muted)">Nos cuentas la idea, el artista o la marca.</p></div>
            </div>
            <div class="step" style="border-color: var(--line)">
              <span class="n" style="color: var(--cherry)">02</span>
              <div><h4 style="color: var(--ink)">Definimos</h4><p style="color: var(--muted)">Alcance, entregables y tiempos según el proyecto.</p></div>
            </div>
            <div class="step" style="border-color: var(--line)">
              <span class="n" style="color: var(--cherry)">03</span>
              <div><h4 style="color: var(--ink)">Producimos</h4><p style="color: var(--muted)">Cobertura, edición y entrega con nuestro criterio.</p></div>
            </div>
          </div>
        </div>

        <div>
          <p class="eyebrow">Sobre la mesa</p>
          <ul class="cap-list">
            <li><span>Cobertura de conciertos</span><span>✦</span></li>
            <li><span>Producción audiovisual</span><span>✦</span></li>
            <li><span>Magazines editoriales</span><span>✦</span></li>
            <li><span>Playlists y curaduría</span><span>✦</span></li>
          </ul>
          <p class="dossier__body">En On Repeat estamos siempre abiertos a nuevas colaboraciones. Producimos piezas pensadas para la escena, no contenido genérico.</p>
        </div>
      </div>
    </section>

    ${contactBand(
      "Hablemos de tu proyecto",
      "Del concierto al corte final.",
      "Si eres una empresa, promotora, sello, artista o marca que quiere conectar con la escena urbana de verdad, hablemos.",
    )}
  `,
});

fs.writeFileSync(path.join(root, "propuesta-a", "videos.html"), videosPage);
fs.writeFileSync(path.join(root, "propuesta-a", "magazines.html"), magazinesPage);
fs.writeFileSync(path.join(root, "propuesta-a", "produccion.html"), productionPage);
console.log("A pages written");
