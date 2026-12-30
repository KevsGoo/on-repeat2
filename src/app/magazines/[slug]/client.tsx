"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "glisse";
import BrandNav from "@/components/brand/BrandNav";
import BrandFooter from "@/components/brand/BrandFooter";
import { SkipLink } from "@/components/brand/SkipLink";
import { Reveal } from "@/components/brand/Reveal";
import { supabase } from "@/lib/supabase";
import { displayImageUrl } from "@/lib/images";

interface Magazine {
  id: string;
  title: string;
  artista: string;
  descripcion: string | null;
  portada_url: string;
  slug: string;
}

interface MagazinePage {
  id: string;
  image_url: string;
  position: number;
}

export default function MagazineDetailClient({ slug }: { slug: string }) {
  const router = useRouter();
  const [magazine, setMagazine] = useState<Magazine | null>(null);
  const [pages, setPages] = useState<MagazinePage[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const fetchMagazine = async () => {
      const { data: mag } = await supabase
        .from("magazines")
        .select("*")
        .eq("slug", slug)
        .single();

      if (!active) return;

      if (mag) {
        setMagazine(mag);
        const { data: pgs } = await supabase
          .from("magazine_pages")
          .select("*")
          .eq("magazine_id", mag.id)
          .order("position");
        if (active && pgs) setPages(pgs);
      }

      setIsLoading(false);
    };

    fetchMagazine();
    return () => {
      active = false;
    };
  }, [slug]);

  return (
    <div className="onrepeat pp-page min-h-screen bg-[#e8dcc0] text-[#2b2018]">
      <SkipLink />
      <BrandNav />

      <main id="main">
        {isLoading ? (
          <div className="pp-wrap flex min-h-[60vh] items-center justify-center">
            <p className="pp-meta">Cargando edición…</p>
          </div>
        ) : !magazine ? (
          <div className="pp-wrap flex min-h-[60vh] flex-col items-center justify-center text-center">
            <p
              className="uppercase text-[#2b2018]"
              style={{
                fontFamily: '"Passport Archivo", sans-serif',
                fontWeight: 900,
                fontVariationSettings: '"wdth" 78',
                fontSize: "clamp(2rem, 6vw, 3.6rem)",
                lineHeight: 0.95,
              }}
            >
              Edición no encontrada
            </p>
            <p className="mt-3 max-w-md text-[0.9rem]" style={{ color: "#5b4a33" }}>
              La revista que buscas no existe o ya no está disponible.
            </p>
            <Button
              variant="filled"
              tint="#5a1a2b"
              className="pp-glisse mt-6"
              onClick={() => router.push("/magazines")}
            >
              Volver a magazines
            </Button>
          </div>
        ) : (
          <>
            <section className="pp-paper pp-sec">
              <div className="pp-wrap">
                <div className="pp-doc pp-mono">
                  <span>Edición impresa · Registro de publicaciones</span>
                  <strong>OR · MAG · ABIERTA</strong>
                </div>
                <Button
                  variant="glass"
                  icon={<ArrowLeft aria-hidden="true" />}
                  className="mb-8 mt-2"
                  onClick={() => router.push("/magazines")}
                >
                  Volver a magazines
                </Button>

                <div className="grid items-end gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-8">
                    <h1
                      className="pp-title mt-4 text-balance"
                    >
                      {magazine.artista}
                    </h1>
                    <p className="mt-3 text-[clamp(1.2rem,2vw,1.6rem)] italic" style={{ color: "#5a1a2b" }}>
                      {magazine.title}
                    </p>
                    {magazine.descripcion && (
                      <p className="mt-4 max-w-2xl text-[0.95rem] leading-[1.7]" style={{ color: "#5b4a33" }}>
                        {magazine.descripcion}
                      </p>
                    )}
                  </div>
                  <div className="lg:col-span-4">
                    <div className="pp-frame aspect-[3/4] w-full">
                      <img
                        src={displayImageUrl(magazine.portada_url)}
                        alt={`Portada de ${magazine.artista} — ${magazine.title}`}
                        className="h-full w-full object-cover"
                      />
                      <span className="pp-frame-cap">Portada · {magazine.artista}</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="pp-cream pp-sec">
              <div className="mx-auto max-w-4xl px-[var(--or-gutter)]">
                <div className="pp-doc pp-mono">
                  <span>Interior · Páginas de la edición</span>
                  <strong>
                    {String(pages.length).padStart(2, "0")} {pages.length === 1 ? "página" : "páginas"}
                  </strong>
                </div>
                {pages.length === 0 ? (
                  <p className="mt-8 text-center text-[0.9rem] leading-[1.6]" style={{ color: "#5b4a33" }}>
                    Esta edición aún no tiene páginas publicadas.
                  </p>
                ) : (
                  <div className="mt-8 space-y-4">
                    {pages.map((page, index) => (
                      <Reveal key={page.id} as="figure" delay={Math.min(index, 4) * 45} press>
                        <div className="pp-card-flat p-3">
                          <img
                            src={displayImageUrl(page.image_url)}
                            alt={`Página ${page.position} de ${magazine.title}`}
                            className="w-full"
                            loading="lazy"
                          />
                          <figcaption className="pp-mono mt-2 text-right text-[11px] uppercase tracking-[0.14em] text-[#6b5b3f]">
                            Página {String(page.position).padStart(2, "0")} · OR · MAG
                          </figcaption>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                )}

                <div className="mt-12 flex flex-wrap justify-center gap-4">
                  <Button
                    variant="filled"
                    tint="#2b2018"
                    className="pp-glisse"
                    onClick={() => router.push("/magazines")}
                  >
                    Todas las ediciones
                  </Button>
                  <Link href="/cover" className="pp-link" style={{ alignSelf: "center" }}>
                    Ver cover <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <BrandFooter />
    </div>
  );
}
