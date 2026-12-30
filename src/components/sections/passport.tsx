import Link from "next/link";
import { Reveal } from "@/components/brand/Reveal";
import styles from "./passport.module.css";

// Plates approved in the plates phase — placed at their spec boxes with
// object-fit cover, exactly as the comp places them.
import spreadPaper from "../../../assets/plates/spread-paper.png";
import holderPhoto from "../../../assets/plates/holder-photo.png";
import cover1 from "../../../assets/plates/cover-plate-1.png";
import cover2 from "../../../assets/plates/cover-plate-2.png";
import cover3 from "../../../assets/plates/cover-plate-3.png";
import cover4 from "../../../assets/plates/cover-plate-4.png";
import cover5 from "../../../assets/plates/cover-plate-5.png";

// Words copied verbatim from the approved comp — rewording is a stated
// decision after the hero passes, never a silent one inside it.
const MRZ = `OR<BOGOTA<<ON<REPEAT${"<".repeat(16)}95VIDEOS180DIAS14M7K<<`;

const FIELDS: Array<[string, string, boolean]> = [
  ["Vistas acumuladas", "1.4M", false],
  ["Engagement", "14.3%", false],
  ["Videos sellados", "95", false],
  ["Promedio por video", "14,700", false],
  ["Periodo", "180 días", true],
  ["Procedencia", "Bogotá, CO", true],
];

const PROOF: Array<[string, string]> = [
  ["95", "Videos sin pausas"],
  ["180", "Días publicando"],
  ["7,800", "Views por día"],
  ["3×", "Engagement TikTok"],
];

const RECORDS: Array<[string, string, string]> = [
  ["№ 095", "Canción exclusiva de Bad Bunny en su último show en Medellín — DTMF World Tour", "Medellín · Válido"],
  ["№ 094", "Rauw Alejandro en concierto — Cosa Nuestra Tour en Bogotá", "Bogotá · Válido"],
  ["№ 093", "Eladio Carrión en Bogotá — DONKBRN World Tour, una de las mejores experiencias", "Bogotá · Válido"],
  ["№ 092", "Jowell & Randy en Bogotá con un show en 3D que lo tuvo todo", "Bogotá · Válido"],
  ["№ 091", "Mora cierra su tour “Lo Mismo De La Otra Vez” en el Choliseo de Puerto Rico", "PR · Válido"],
];

// Turbopack static image imports resolve to StaticImageData — read `.src`.
const COVERS: Array<{ n: string; cap: string; src: string }> = [
  { n: "01", cap: "Clarent — No pasa nada hombre", src: cover1.src },
  { n: "02", cap: "Feid — El Green Print: La Saga", src: cover2.src },
  { n: "03", cap: "STILLZ — Director de videoclips", src: cover3.src },
  { n: "04", cap: "BASSYY — El productor ahora artista", src: cover4.src },
  { n: "05", cap: "Mora — Nuevos vinilos", src: cover5.src },
];

export default function PassportSections() {
  return (
    <div className={styles.pp} data-r="passport">
      {/* 1 · SPREAD */}
      <section className={`${styles.spread} ${styles.secPage}`} data-r="spread-sec">
        <div className={styles.wrap}>
          <Reveal press className={styles.book}>
            <div className={`${styles.page} ${styles.pageLeft}`}>
              <div className={`${styles.docHead} ${styles.mono}`} data-r="doc-head">
                <span className={styles.docTitle} data-r="doc-head-title">
                  Registro de cobertura
                </span>
                <span className={styles.docCode}>OR · BOG · 001</span>
              </div>
              <div className={styles.holder}>
                <div className={styles.holderLbl} data-r="holder-lbl">
                  Titular
                </div>
                <h1 className={styles.holderName} data-r="holder-name">
                  On Repeat
                </h1>
              </div>
              <div className={styles.fields} data-r="data-fields">
                {FIELDS.map(([k, v, sm], i) => (
                  <div key={k}>
                    <div className={styles.fieldK}>{k}</div>
                    <div
                      className={`${styles.fieldV}${sm ? ` ${styles.fieldVSm}` : ""}`}
                      data-r={i === 0 ? "field-1" : undefined}
                    >
                      {v}
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles.photoSlot} data-r="holder-photo">
                <img src={holderPhoto.src} alt="" />
                <div className={styles.photoCap}>Fan access · cobertura propia</div>
              </div>
              <div className={styles.mrz} data-r="mrz">
                {MRZ}
              </div>
            </div>
            <div className={`${styles.page} ${styles.pageRight}`}>
              <div className={`${styles.rightHead} ${styles.mono}`} data-r="entries-head">
                <span>Páginas de entradas</span>
                <span>Escena urbana · Colombia</span>
              </div>
              <Reveal
                press
                delay={160}
                className={`${styles.stamp} ${styles.st1}`}
              >
                <span className={styles.stampBig}>Bogotá</span>
                <span className={styles.stampSm}>Cosa Nuestra Tour · Rauw Alejandro</span>
              </Reveal>
              <Reveal
                press
                delay={250}
                className={`${styles.stamp} ${styles.st2}`}
              >
                <span className={styles.stampBig}>Medellín</span>
                <span className={styles.stampSm}>DTMF World Tour</span>
                <span className={styles.stampSm}>Bad Bunny · Entrada válida</span>
              </Reveal>
              <Reveal
                press
                delay={340}
                className={`${styles.stamp} ${styles.st3}`}
              >
                <span className={styles.stampBig}>Choliseo</span>
                <span className={styles.stampSm}>Mora · Lo Mismo De La Otra Vez</span>
              </Reveal>
              <Reveal
                press
                delay={430}
                className={`${styles.stamp} ${styles.st4}`}
              >
                <span className={styles.stampBig}>Bogotá</span>
                <span className={styles.stampSm}>DONKBRN · Eladio Carrión</span>
              </Reveal>
              <Link href="/videos" className={styles.visa} data-r="visa-cta">
                <div className={styles.visaK}>Acceso primario</div>
                <div className={styles.visaGo}>↗ Ver videos</div>
              </Link>
            </div>
          </Reveal>

          <div className={styles.proof}>
            {PROOF.map(([n, l], i) => (
              <Reveal
                key={l}
                press
                delay={120 + i * 70}
                className={styles.proofCell}
              >
                <div className={styles.proofN} data-r={`proof-cell-${i + 1}-n`}>
                  {n}
                </div>
                <div className={styles.proofL}>{l}</div>
              </Reveal>
            ))}
          </div>
        </div>
        <div
          className={styles.spreadPaper}
          style={{ backgroundImage: `url(${spreadPaper.src})` }}
          aria-hidden="true"
          data-r="spread-paper"
        />
      </section>

      {/* 2 · RECORDS */}
      <section className={styles.records} data-r="records-sec">
        <div className={styles.wrap}>
          <Reveal press delay={70} as="h2" className={styles.recTitle}>
            Entradas selladas
          </Reveal>
          <Reveal press delay={140} as="p" className={styles.recDek}>
            Cobertura propia de conciertos y de los momentos que la escena recuerda. Cada show es
            una entrada en el registro.
          </Reveal>
          <div className={styles.recTable} data-r="rec-table">
            {RECORDS.map(([no, t, seal], i) => (
              <Reveal key={no} press delay={i * 70} className={styles.rec}>
                <span className={`${styles.recNo} ${styles.mono}`}>{no}</span>
                <span className={styles.recT}>{t}</span>
                <span className={styles.recSeal}>{seal}</span>
              </Reveal>
            ))}
          </div>
          <Link href="/videos" className={styles.recCta} data-r="rec-cta">
            Ver todos los videos
          </Link>
        </div>
      </section>

      {/* 3 · EDICIONES */}
      <section className={`${styles.eds} ${styles.secPage}`} data-r="eds-sec">
        <div className={styles.wrap}>
          <Reveal press as="h2" className={styles.edsTitle}>
            Todas las ediciones
          </Reveal>
          <Reveal press delay={70} as="p" className={styles.edsDek}>
            Portada, artista y una historia que se hojea. Son 11 ediciones hechas en Bogotá.
          </Reveal>
          <div className={styles.covers}>
            {COVERS.map((c, i) => (
              <Reveal key={c.n} press delay={i * 80} className={styles.pg}>
                <span className={styles.corner}>
                  OR
                  <br />
                  {c.n}
                </span>
                <img src={c.src} alt="" data-r={`cover-plate-${i + 1}`} />
                <div className={styles.pgCap} data-r={`cover-cap-${i + 1}`}>
                  {c.cap}
                </div>
              </Reveal>
            ))}
          </div>
          <div className={styles.rowBtn}>
            <Link href="/magazines" className={styles.edsCta} data-r="eds-cta">
              Ver todas las ediciones
            </Link>
          </div>
        </div>
      </section>

      {/* 4 · PRODUCCIÓN */}
      <section className={styles.prod} data-r="prod-sec">
        <div className={`${styles.wrap} ${styles.prodGrid}`}>
          <div>
            <Reveal press as="h2" className={styles.prodTitle}>
              Producción
            </Reveal>
            <Reveal press delay={70} as="p" className={styles.prodLead}>
              Contenido audiovisual para artistas, sellos, promotoras y marcas. El mismo criterio
              que ves en nuestro trabajo, aplicado a tu proyecto.
            </Reveal>
            <Reveal press delay={140} as="p" className={styles.prodQuote}>
              “Si eres una empresa, promotora, sello, artista o marca que quiere conectar con la
              escena urbana de verdad, <em className={styles.prodQuoteEm}>hablemos</em>.”
            </Reveal>
          </div>
          <Reveal press delay={120} className={styles.authority}>
            <div className={styles.authLbl} data-r="auth-lbl">
              Autoridad emisora
            </div>
            <div className={styles.authMail} data-r="auth-mail">
              onrepeattco@gmail.com
            </div>
            <div className={styles.authSocials} data-r="auth-social">
              <a href="https://www.instagram.com/onrepeat.col/" target="_blank" rel="noreferrer">
                Instagram
              </a>
              <span className={styles.authSocialSep} aria-hidden="true">
                ●
              </span>
              <a href="https://www.tiktok.com/@onrepeat.col" target="_blank" rel="noreferrer">
                TikTok
              </a>
              <span className={styles.authSocialSep} aria-hidden="true">
                ●
              </span>
              <a href="https://twitter.com/onrepeatcol" target="_blank" rel="noreferrer">
                Twitter
              </a>
            </div>
            <Link href="mailto:onrepeattco@gmail.com" className={styles.authCta} data-r="auth-cta">
              Contáctanos
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
