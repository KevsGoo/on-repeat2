"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Button } from "glisse";
import BrandNav from "@/components/brand/BrandNav";
import BrandFooter from "@/components/brand/BrandFooter";
import { SkipLink } from "@/components/brand/SkipLink";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/brand/Reveal";
import { ContactChannels } from "@/components/brand/ContactChannels";
import { PRODUCTION_CAPABILITIES, PRODUCTION_STEPS } from "@/lib/production";

export default function PricingPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="onrepeat pp-page min-h-screen bg-[#e8dcc0] text-[#2b2018]">
      <SkipLink />
      <BrandNav />

      <main id="main">
        {/* 1 · CHAPTER HEAD */}
        <section className="pp-paper pp-sec">
          <div className="pp-wrap">
            <div className="pp-doc pp-mono">
              <span>Autoridad emisora · Solicitudes</span>
              <strong>OR · PRD · 001</strong>
            </div>
            <Button
              variant="glass"
              icon={<ArrowLeft aria-hidden="true" />}
              className="mb-8"
              onClick={() =>
                window.history.length > 1 ? window.history.back() : window.location.assign("/")
              }
            >
              Volver al inicio
            </Button>
            <Reveal press>
              <h1 className="pp-title">Producción</h1>
              <p className="pp-dek">
                Contenido audiovisual para artistas, sellos, promotoras y marcas. Cuéntanos qué
                necesitas y lo pensamos contigo.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Button
                  variant="filled"
                  tint="#5a1a2b"
                  className="pp-glisse"
                  onClick={() => setIsContactOpen(true)}
                >
                  Contáctanos
                </Button>
                <a href="mailto:onrepeattco@gmail.com" className="pp-link">
                  onrepeattco@gmail.com
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 2 · CRITERIO — cream field: still, quote, steps, capabilities, authority card */}
        <section className="pp-cream pp-sec">
          <div className="pp-wrap">
            <Reveal press as="figure" className="pp-frame mb-12 aspect-[16/9] w-full md:aspect-[2.6/1]">
              <Image
                src="/videos/concert-fans-poster.jpg"
                alt="Fotograma de la cobertura de On Repeat en un concierto de Bogotá"
                fill
                loading="eager"
                sizes="(max-width: 768px) 100vw, 90vw"
                className="object-cover"
              />
              <figcaption className="pp-frame-cap">
                Cobertura propia · Bogotá · On Repeat
              </figcaption>
            </Reveal>

            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <blockquote
                  className="border-l-[6px] border-[#5a1a2b] pl-6 text-[clamp(1.5rem,3.2vw,2.6rem)] font-extrabold leading-[1.2] text-[#2b2018]"
                >
                  “El mismo criterio que ves en nuestro trabajo, aplicado a tu proyecto.”
                </blockquote>
                <p className="mt-6 max-w-prose text-[0.95rem] leading-[1.75]" style={{ color: "#5b4a33" }}>
                  Cada proyecto se define contigo: alcance, entregables y tiempos. Construimos la
                  propuesta desde cero, según lo que necesitas.
                </p>
              </div>
              <div className="lg:col-span-4 lg:col-start-9">
                <p className="pp-meta">Hablemos de tu proyecto</p>
                <p className="mt-2 text-[0.86rem] leading-[1.6]" style={{ color: "#5b4a33" }}>
                  En On Repeat estamos siempre abiertos a nuevas colaboraciones. Producimos piezas
                  pensadas para la escena, no contenido genérico.
                </p>
                <a href="mailto:onrepeattco@gmail.com" className="pp-link mt-3">
                  onrepeattco@gmail.com
                </a>
              </div>
            </div>

            <div className="mt-12 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                {/* steps */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  {PRODUCTION_STEPS.map((step, index) => (
                    <Reveal key={step.title} press delay={index * 60} className="border-t-2 border-[#2b2018] pt-4">
                      <span
                        className="text-[2rem] leading-none text-[#5a1a2b]"
                        style={{ fontFamily: '"Passport Archivo", sans-serif', fontWeight: 900 }}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="pp-mono mt-3 text-[12px] uppercase tracking-[0.14em] text-[#2b2018]">
                        {step.title}
                      </p>
                      <p className="mt-2 text-[0.82rem] leading-[1.5]" style={{ color: "#5b4a33" }}>
                        {step.text}
                      </p>
                    </Reveal>
                  ))}
                </div>

                <div className="mt-10 border-t-2 border-[#2b2018] pt-5">
                  <p className="pp-meta">Lo que podemos poner sobre la mesa</p>
                  <ul className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                    {PRODUCTION_CAPABILITIES.map((capability) => (
                      <li
                        key={capability}
                        className="flex items-center justify-between gap-4 border-b border-[rgba(43,32,24,0.28)] py-4"
                      >
                        <span className="pp-mono text-[12px] uppercase tracking-[0.1em] text-[#2b2018]">
                          {capability}
                        </span>
                        <span aria-hidden="true" className="text-[#8a6d3b]">
                          ↗
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-4 lg:col-start-9">
                {/* authority card — the comp's production square */}
                <Reveal press className="pp-card-flat p-8 text-center">
                  <span className="pp-stamp mx-auto" style={{ color: "#5a1a2b" }}>
                    Autoridad emisora
                  </span>
                  <p
                    className="mt-5 uppercase text-[#2b2018]"
                    style={{
                      fontFamily: '"Passport Archivo", sans-serif',
                      fontWeight: 900,
                      fontVariationSettings: '"wdth" 80',
                      fontSize: "clamp(1.8rem, 3vw, 2.4rem)",
                    }}
                  >
                    ON REPEAT
                  </p>
                  <p className="mt-3 text-[1.05rem] italic leading-snug" style={{ color: "#5a1a2b" }}>
                    Cada proyecto empieza con una conversación.
                  </p>
                  <a
                    href="mailto:onrepeattco@gmail.com"
                    className="pp-mono mt-4 block break-all text-[13px] uppercase tracking-[0.1em] text-[#2b2018] underline decoration-[#5a1a2b] underline-offset-4"
                  >
                    onrepeattco@gmail.com
                  </a>
                  <Button
                    variant="filled"
                    tint="#5a1a2b"
                    className="pp-glisse mt-6 w-full"
                    onClick={() => setIsContactOpen(true)}
                  >
                    Contáctanos <span aria-hidden="true">→</span>
                  </Button>
                </Reveal>
                <p className="mt-4 text-[0.82rem] leading-[1.6]" style={{ color: "#5b4a33" }}>
                  También puedes escribirnos directo a{" "}
                  <a
                    href="mailto:onrepeattco@gmail.com"
                    className="border-b border-[rgba(43,32,24,0.4)] font-semibold text-[#2b2018]"
                  >
                    onrepeattco@gmail.com
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="mt-14">
              <div className="pp-doc pp-mono">
                <span>Canales oficiales</span>
                <strong>OR · CON · 005</strong>
              </div>
              <div className="mt-6">
                <ContactChannels />
              </div>
            </div>
          </div>
        </section>

        {/* 3 · WINE BAND — closing */}
        <section className="pp-wine pp-sec">
          <div className="pp-wrap">
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Image
                  src="/on-repeat-logo.png"
                  alt="On Repeat"
                  width={512}
                  height={512}
                  className="mb-6 h-20 w-20 object-contain md:h-28 md:w-28"
                />
                <h2 className="pp-title pp-title-sm">Del concierto al corte final.</h2>
              </div>
              <div className="lg:col-span-4 lg:col-start-9">
                <p className="text-[0.92rem] leading-[1.65]" style={{ color: "rgba(232,220,192,0.75)" }}>
                  Cobertura, edición y entrega con el criterio editorial de On Repeat. Si el
                  proyecto lo pide, también lo pensamos contigo desde cero.
                </p>
                <Button
                  variant="filled"
                  tint="#e8dcc0"
                  style={{ color: "#5a1a2b" }}
                  className="pp-glisse mt-5"
                  onClick={() => setIsContactOpen(true)}
                >
                  Contáctanos
                </Button>
              </div>
            </div>
            <div className="pp-mrz pp-mono mt-12" style={{ color: "rgba(232,220,192,0.9)" }}>
              {`OR<BOGOTA<<PRODUCCION${"<".repeat(14)}CONTACTO<<HABLEMOS<<`}
            </div>
          </div>
        </section>
      </main>

      <BrandFooter />
      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
