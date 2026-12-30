"use client";

import { useState } from "react";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";

export function ProductionCTA() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <>
      <section className="border-t border-[var(--or-line-ink)] bg-[var(--or-paper-cream)] py-12 text-[var(--or-ink)] md:py-16">
        <div className="or-wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="or-editorial text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.05]">
                ¿Tienes un proyecto?
              </h2>
              <p className="or-saans mt-3 max-w-xl text-[0.92rem] leading-[1.65] text-[var(--or-ink)]/70">
                Producimos contenido audiovisual para artistas, sellos, promotoras y marcas.
                El mismo criterio de nuestro trabajo, aplicado a tu historia.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/pricing"
                className="or-button or-button--solid"
              >
                Ver producción <span aria-hidden="true">→</span>
              </Link>
              <button
                type="button"
                onClick={() => setIsContactOpen(true)}
                className="or-link-arrow text-[var(--or-ink)] transition-colors hover:text-[var(--or-rust)]"
              >
                Hablemos
              </button>
            </div>
          </div>
        </div>
      </section>
      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  );
}

export default ProductionCTA;
