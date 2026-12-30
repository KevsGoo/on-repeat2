"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "glisse";
import BrandNav from "@/components/brand/BrandNav";
import BrandFooter from "@/components/brand/BrandFooter";
import { SkipLink } from "@/components/brand/SkipLink";
import { Reveal } from "@/components/brand/Reveal";
import { supabase } from "@/lib/supabase";
import { displayImageUrl } from "@/lib/images";
import { ContactForm } from "@/components/contact-form";

interface CoverImage {
  id: string;
  image_url: string;
  title: string | null;
  description: string | null;
  position: number;
}

function CoverCard({ image, index }: { image: CoverImage; index: number }) {
  return (
    <Reveal
      as="figure"
      delay={Math.min(index, 6) * 45}
      className="pp-card group p-[10px]"
    >
      <span className="pp-corner">
        OR
        <br />
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="aspect-square overflow-hidden" style={{ background: "#2b2018" }}>
        <img
          src={displayImageUrl(image.image_url)}
          alt={image.title || "Fotografía de On Repeat"}
          className="h-full w-full object-cover transition-transform duration-500 ease-[var(--motion-ease)] motion-safe:group-hover:scale-[1.02]"
          loading="lazy"
        />
      </div>
      {(image.title || image.description) && (
        <figcaption className="flex items-baseline justify-between gap-3 px-1 pb-1 pt-3">
          {image.title && (
            <p className="text-[1.1rem] font-bold leading-[1.15] text-[#2b2018]">{image.title}</p>
          )}
          {image.description && (
            <p className="pp-mono text-right text-[11px] uppercase leading-[1.2] tracking-[0.1em] text-[#6b5b3f]">
              {image.description}
            </p>
          )}
        </figcaption>
      )}
    </Reveal>
  );
}

export default function CoverPage() {
  const [images, setImages] = useState<CoverImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    let active = true;

    const fetchImages = async () => {
      const { data } = await supabase
        .from("cover_images")
        .select("*")
        .eq("is_visible", true)
        .order("position");

      if (active && data) setImages(data);
      setIsLoading(false);
    };

    fetchImages();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="onrepeat pp-page min-h-screen bg-[#e8dcc0] text-[#2b2018]">
      <SkipLink />
      <BrandNav />

      <main id="main">
        {/* 1 · CHAPTER HEAD */}
        <section className="pp-paper pp-sec">
          <div className="pp-wrap">
            <div className="pp-doc pp-mono">
              <span>Archivo visual</span>
              <strong>OR · COV · 001</strong>
            </div>
            <Reveal press>
              <h1 className="pp-title">Cover</h1>
              <p className="pp-dek">
                Portafolio visual: fotografía de conciertos, artistas y momentos capturados por On
                Repeat.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Button
                  variant="filled"
                  tint="#2b2018"
                  className="pp-glisse"
                  onClick={() => router.push("/magazines")}
                >
                  Ver magazines
                </Button>
                <span className="pp-meta">
                  {isLoading ? "Cargando registro…" : `${images.length} imágenes · archivo vivo`}
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 2 · ARCHIVO — the full image register */}
        <section className="pp-cream pp-sec">
          <div className="pp-wrap">
            {isLoading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-busy="true">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-square w-full animate-pulse"
                    style={{ background: "rgba(43,32,24,0.1)" }}
                  />
                ))}
              </div>
            ) : images.length === 0 ? (
              <div className="py-16 text-center">
                <p className="text-[0.9rem]" style={{ color: "#5b4a33" }}>
                  No hay imágenes disponibles. Ve al panel de administración para agregar contenido.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {images.map((image, index) => (
                  <CoverCard key={image.id} image={image} index={index} />
                ))}
              </div>
            )}

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button
                variant="filled"
                tint="#2b2018"
                className="pp-glisse"
                onClick={() => router.push("/magazines")}
              >
                Ver todas las ediciones
              </Button>
              <Button
                variant="filled"
                tint="#e8dcc0"
                style={{ color: "#5a1a2b" }}
                className="pp-glisse"
                onClick={() => setIsContactOpen(true)}
              >
                Hablemos
              </Button>
              <Link href="/pricing" className="pp-link" style={{ alignSelf: "center" }}>
                Ver producción <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <BrandFooter />
      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
