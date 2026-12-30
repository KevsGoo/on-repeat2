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

interface Magazine {
  id: string;
  title: string;
  artista: string;
  descripcion?: string | null;
  portada_url: string;
  slug: string;
  created_at?: string;
}

function MagazineCard({ magazine, index }: { magazine: Magazine; index: number }) {
  return (
    <Reveal delay={Math.min(index, 6) * 45} press>
      <Link
        href={`/magazines/${magazine.slug}`}
        className="pp-card group block w-full p-[10px] text-left no-underline"
      >
        <span className="pp-corner">
          OR
          <br />
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="relative aspect-[3/4] w-full overflow-hidden" style={{ background: "#2b2018" }}>
          <img
            src={displayImageUrl(magazine.portada_url)}
            alt={`${magazine.artista} — ${magazine.title}`}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-[var(--motion-ease)] motion-safe:group-hover:scale-[1.03]"
          />
        </div>
        <div className="mt-3 border-t-2 px-1 pb-1 pt-3" style={{ borderColor: "rgba(43,32,24,0.55)" }}>
          <p className="text-[1.4rem] font-black uppercase leading-[1.05] text-[#2b2018]" style={{ fontFamily: '"Passport Archivo", sans-serif' }}>
            {magazine.artista}
          </p>
          <p className="pp-mono mt-2 line-clamp-2 text-[11px] uppercase leading-[1.4] tracking-[0.1em] text-[#6b5b3f]">
            {magazine.title}
          </p>
        </div>
      </Link>
    </Reveal>
  );
}

export default function MagazinesPage() {
  const [magazines, setMagazines] = useState<Magazine[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    let active = true;

    const fetchMagazines = async () => {
      const { data } = await supabase
        .from("magazines")
        .select("id,title,artista,descripcion,portada_url,slug,created_at")
        .order("created_at", { ascending: false });

      if (active && data) setMagazines(data);
      setIsLoading(false);
    };

    fetchMagazines();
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
              <span>Edición impresa · Registro de publicaciones</span>
              <strong>OR · MAG · 011</strong>
            </div>
            <Reveal press>
              <h1 className="pp-title">Edición impresa</h1>
              <p className="pp-dek">
                Magazines diseñados como objetos editoriales. Portada, artista y una historia que se
                hojea, no un feed de noticias.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Button
                  variant="filled"
                  tint="#5a1a2b"
                  className="pp-glisse"
                  onClick={() => router.push("/videos")}
                >
                  Ver videos
                </Button>
                <span className="pp-meta">
                  {isLoading ? "Cargando registro…" : `${magazines.length} ediciones en el archivo`}
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 2 · ARCHIVO DE EDICIONES */}
        <section className="pp-cream pp-sec">
          <div className="pp-wrap">
            {isLoading ? (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4" aria-busy="true">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-[3/4] w-full animate-pulse"
                    style={{ background: "rgba(43,32,24,0.1)" }}
                  />
                ))}
              </div>
            ) : magazines.length === 0 ? (
              <div className="py-16 text-center">
                <p className="text-[0.9rem]" style={{ color: "#5b4a33" }}>
                  No hay revistas disponibles aún.
                </p>
              </div>
            ) : (
              <>
                <div className="pp-doc pp-mono">
                  <span>Archivo de ediciones</span>
                  <strong>
                    {String(magazines.length).padStart(2, "0")}{" "}
                    {magazines.length === 1 ? "edición" : "ediciones"}
                  </strong>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
                  {magazines.map((magazine, index) => (
                    <MagazineCard key={magazine.id} magazine={magazine} index={index} />
                  ))}
                </div>
              </>
            )}

            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <Button
                variant="filled"
                tint="#2b2018"
                className="pp-glisse"
                onClick={() => router.push("/cover")}
              >
                Ver cover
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
