"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { ContactChannels } from "@/components/brand/ContactChannels";
import { ProductionStill } from "@/components/brand/ProductionStill";
import { RainbowTile } from "@/components/brand/RainbowMark";
import { PRODUCTION_STEPS } from "@/lib/production";

const STEP_ACCENTS = ["text-[var(--rb-tangerine)]", "text-[var(--rb-pink)]", "text-[#37b36a]"];

export default function ConnectCollaborateSection() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <>
      <section
        id="collaborate"
        className="rb-sans rb-cotton py-20 text-[var(--rb-ink)] md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-5">
          <div>
            <h2 className="text-balance text-[42px] font-black leading-[1.1] tracking-[-0.028em] md:text-[56px]">
              Producción
            </h2>
            <p className="mt-4 max-w-[640px] text-[20px] font-medium leading-[1.25] text-[#454754]">
              Contenido audiovisual para artistas, sellos, promotoras y marcas. El mismo criterio
              que ves en nuestro trabajo, aplicado a tu proyecto.
            </p>
            <Link href="/pricing" className="rb-btn rb-btn-white rb-frame mt-7">
              Ver producción
            </Link>
          </div>

          <div className="rb-frame mt-12 rounded-[32px] bg-white p-2">
            <ProductionStill />
          </div>

          <div className="mt-12 grid items-start gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
                <p className="text-[24px] font-extrabold leading-[1.2] tracking-[-0.031px] text-[var(--rb-ink)]">
                  “Si eres una empresa, promotora, sello, artista o marca que quiere conectar con
                  la escena urbana de verdad, hablemos.”
                </p>

                <ol className="mt-8">
                  {PRODUCTION_STEPS.map((step, index) => (
                    <li
                      key={step.title}
                      className="flex gap-5 border-t border-[#0f101a]/15 py-5 last:border-b"
                    >
                      <span
                        className={`text-[32px] font-black leading-[1] tracking-[-0.018em] ${STEP_ACCENTS[index % STEP_ACCENTS.length]}`}
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>
                        <span className="block text-[16px] font-extrabold leading-[1.2] text-[var(--rb-ink)]">
                          {step.title}
                        </span>
                        <span className="mt-1 block text-[16px] font-medium leading-[1.4] text-[#454754]">
                          {step.text}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
            </div>

            <div className="md:col-span-4 md:col-start-9">
              <div className="rounded-[32px] bg-[var(--rb-ink)] p-8 text-white">
                <div className="flex items-center justify-between gap-4">
                  <Image
                    src="/on-repeat-logo.png"
                    alt="On Repeat"
                    width={512}
                    height={512}
                    loading="eager"
                    className="h-16 w-16 object-contain"
                  />
                  <span className="text-right text-[12px] font-bold uppercase leading-[1.4] tracking-wide text-[var(--rb-mist)]">
                    On Repeat
                    <br />
                    Producción
                  </span>
                </div>

                <p className="mt-6 text-[16px] font-medium leading-[1.4] text-[var(--rb-cloud)]">
                  Cada proyecto se piensa desde cero: alcance, entregables y tiempos se definen
                  contigo.
                </p>

                <button
                  type="button"
                  onClick={() => setIsContactOpen(true)}
                  className="rb-btn rb-btn-tangerine mt-7 w-full"
                >
                  Contáctanos
                  <RainbowTile />
                </button>
              </div>

              <p className="mt-5 text-[16px] font-medium leading-[1.4] text-[#454754]">
                En On Repeat estamos siempre abiertos a nuevas colaboraciones. Producimos piezas
                pensadas para la escena, no contenido genérico.
              </p>
              <a
                href="mailto:onrepeattco@gmail.com"
                className="mt-3 inline-block text-[16px] font-bold leading-[1.2] text-[var(--rb-pink)] transition-colors hover:text-[var(--rb-tangerine)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[var(--rb-tangerine)]"
              >
                onrepeattco@gmail.com
              </a>
            </div>
          </div>

          <div className="mt-14">
            <ContactChannels tone="ink" />
          </div>
        </div>
      </section>

      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  );
}
