/* Shared inner-page bodies for the exploration prototypes.
   Same real content, re-skinned by each direction's stylesheet. */

export const contactBand = (label, title, text) => `
  <section class="contact-band">
    <div class="wrap">
      <p class="eyebrow">${label}</p>
      <h2>${title}</h2>
      <p>${text}</p>
      <div class="contact-band__actions">
        <a class="btn btn--butter" href="mailto:onrepeattco@gmail.com">Contáctanos <span aria-hidden="true">→</span></a>
        <a class="link" href="mailto:onrepeattco@gmail.com">onrepeattco@gmail.com</a>
      </div>
    </div>
  </section>`;

export const videosMain = `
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
      <p class="kicker page-head__proof">95 videos · 1.4M views · 14.3% engagement · 180 días</p>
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
  )}`;

export const magazinesMain = `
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

  <section class="wrap page-body">
    <div class="issue-grid" id="magazine-grid" data-reveal></div>
    <p class="kicker page-body__note">Toca una portada para leer la edición</p>

    <div class="page-body__archive">
      <div class="index-archive__head">
        <h2>Archivo visual</h2>
        <span data-count="covers" data-suffix="piezas"></span>
      </div>
      <div class="cover-grid" id="cover-grid" data-limit="6" data-reveal></div>
    </div>
  </section>

  <div data-edition-modal></div>

  ${contactBand(
    "Magazines · Edición impresa",
    "Cada edición, un objeto.",
    "Portada, artista y una historia que se hojea. Si tienes un lanzamiento o una historia que merece este formato, hablemos.",
  )}`;

export const productionMain = `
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

  <section class="wrap page-body">
    <div class="dossier" data-reveal>
      <figure class="production__still dossier__still">
        <img src="../assets/concert-fans-poster.jpg" alt="Público en un concierto cubierto por On Repeat" />
        <figcaption>Concierto · Bogotá · Producción On Repeat</figcaption>
      </figure>

      <div>
        <p class="eyebrow">El criterio</p>
        <p class="dossier__quote">“El mismo criterio que ves en nuestro trabajo, aplicado a tu proyecto.”</p>
        <p class="dossier__body">Cada proyecto se define contigo: alcance, entregables y tiempos. Construimos la propuesta desde cero, según lo que necesitas.</p>

        <div class="steps">
          <div class="step"><span class="n">01</span><div><h4>Conversamos</h4><p>Nos cuentas la idea, el artista o la marca.</p></div></div>
          <div class="step"><span class="n">02</span><div><h4>Definimos</h4><p>Alcance, entregables y tiempos según el proyecto.</p></div></div>
          <div class="step"><span class="n">03</span><div><h4>Producimos</h4><p>Cobertura, edición y entrega con nuestro criterio.</p></div></div>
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
  )}`;
