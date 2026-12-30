"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Button } from "glisse";
import BrandNav from "@/components/brand/BrandNav";
import BrandFooter from "@/components/brand/BrandFooter";
import { SkipLink } from "@/components/brand/SkipLink";
import { Reveal } from "@/components/brand/Reveal";
import { supabase } from "@/lib/supabase";
import { TIKTOK_HIGHLIGHT_MAP } from "@/lib/tiktok-highlights";
import { ContactForm } from "@/components/contact-form";

interface TikTokVideo {
  id: string;
  tiktok_url: string;
  video_id: string;
  position: number;
  is_visible: boolean;
}

const TIKTOK_PROFILE = "https://www.tiktok.com/@onrepeat.col";

export default function VideosPage() {
  const [videos, setVideos] = useState<TikTokVideo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    let active = true;

    const fetchVideos = async () => {
      const { data, error } = await supabase
        .from("tiktok_videos")
        .select("*")
        .eq("is_visible", true)
        .order("created_at", { ascending: true });

      if (!active) return;
      if (error) console.error("Error fetching videos:", error);

      if (data) {
        const seen = new Set<string>();
        const unique = (data as TikTokVideo[]).filter((video) => {
          if (seen.has(video.video_id)) return false;
          seen.add(video.video_id);
          return true;
        });
        setVideos(unique);
      }

      setIsLoading(false);
    };

    fetchVideos();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="onrepeat pp-page min-h-screen bg-[#e8dcc0] text-[#2b2018]">
      <SkipLink />
      <BrandNav />

      <main id="main">
        {/* 1 · CHAPTER HEAD — registro de video */}
        <section className="pp-paper pp-sec">
          <div className="pp-wrap">
            <div className="pp-doc pp-mono">
              <span>Registro de video</span>
              <strong>OR · VID · 095</strong>
            </div>
            <Reveal press>
              <h1 className="pp-title">Videos</h1>
              <p className="pp-dek">
                Cobertura propia de conciertos, reviews y momentos de la escena. Piezas producidas
                por On Repeat, no reposts.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Button
                  variant="filled"
                  tint="#5a1a2b"
                  className="pp-glisse"
                  icon={<ArrowUpRight aria-hidden="true" />}
                  onClick={() => window.open(TIKTOK_PROFILE, "_blank", "noopener,noreferrer")}
                >
                  Abrir TikTok
                </Button>
                <span className="pp-meta">95 videos · 1.4M views · 14.3% engagement · 180 días</span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 2 · COBERTURA — wine band with the film + proof card */}
        <section className="pp-wine pp-sec">
          <div className="pp-wrap">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="pp-frame" style={{ borderColor: "rgba(232,220,192,0.5)", background: "#2b2018" }}>
                  <video
                    className="aspect-video w-full"
                    controls
                    playsInline
                    preload="metadata"
                    poster="/videos/concert-fans-poster.jpg"
                  >
                    <source src="/videos/concert-fans.MP4" type="video/mp4" />
                    Tu navegador no soporta video HTML5.
                  </video>
                </div>
                <p className="pp-mono mt-3 text-[12px] tracking-[0.14em] uppercase" style={{ color: "rgba(232,220,192,0.6)" }}>
                  Concert fans · Bogotá · Producción On Repeat
                </p>
              </div>

              <div className="lg:col-span-4 lg:self-center">
                <Reveal press className="pp-card-flat p-7">
                  <span className="pp-stamp" style={{ color: "#5a1a2b" }}>
                    Cobertura propia
                  </span>
                  <h2
                    className="pp-title pp-title-sm mt-5"
                    style={{ fontSize: "clamp(1.9rem, 3vw, 2.6rem)" }}
                  >
                    No reposts.
                    <br />
                    Presencia real.
                  </h2>
                  <p className="mt-4 text-[0.9rem] leading-[1.65]" style={{ color: "#5b4a33" }}>
                    Grabamos en la escena, no desde el escritorio. Cada pieza nace de estar en el
                    concierto, con acceso y criterio editorial.
                  </p>
                  <Button
                    variant="filled"
                    tint="#5a1a2b"
                    className="pp-glisse mt-6"
                    icon={<ArrowUpRight aria-hidden="true" />}
                    onClick={() => window.open(TIKTOK_PROFILE, "_blank", "noopener,noreferrer")}
                  >
                    Abrir TikTok
                  </Button>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* 3 · ARCHIVO — the register */}
        <section id="archivo" className="pp-paper pp-sec">
          <div className="pp-wrap">
            <div className="pp-doc pp-mono">
              <span>Archivo · Todos los videos</span>
              <strong>{isLoading ? "Cargando…" : `${videos.length} piezas · @onrepeat.col`}</strong>
            </div>
            <Reveal press>
              <h2 className="pp-title pp-title-sm">Archivo</h2>
            </Reveal>

            {isLoading ? (
              <div className="pp-rows mt-8" aria-busy="true">
                {[...Array(8)].map((_, index) => (
                  <div key={index} className="pp-row" style={{ borderBottom: "1px solid rgba(43,32,24,0.28)" }}>
                    <span className="pp-row-no">{String(index + 1).padStart(2, "0")}</span>
                    <span className="h-4 w-2/3 rounded-sm" style={{ background: "rgba(43,32,24,0.12)" }} />
                    <span />
                  </div>
                ))}
              </div>
            ) : videos.length === 0 ? (
              <p className="mt-8 text-[0.9rem]" style={{ color: "#5b4a33" }}>
                No hay videos disponibles aún.
              </p>
            ) : (
              <div className="pp-rows mt-8">
                {videos.map((video, index) => {
                  const description = TIKTOK_HIGHLIGHT_MAP.get(video.video_id);

                  return (
                    <Reveal key={video.id} delay={Math.min(index, 6) * 40}>
                      <a
                        href={video.tiktok_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pp-row group"
                      >
                        <span className="pp-row-no">{String(index + 1).padStart(2, "0")}</span>
                        <span className="pp-row-t transition-colors group-hover:text-[#5a1a2b]">
                          {description || "Video en vivo"}
                        </span>
                        <span className="pp-seal flex items-center gap-1.5">
                          {description ? "Curada" : "TikTok"}
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </span>
                      </a>
                    </Reveal>
                  );
                })}
              </div>
            )}

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button
                variant="filled"
                tint="#2b2018"
                className="pp-glisse"
                icon={<ArrowUpRight aria-hidden="true" />}
                onClick={() => window.open(TIKTOK_PROFILE, "_blank", "noopener,noreferrer")}
              >
                Ver todo en TikTok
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

            <div className="pp-mrz mt-12 pp-mono" style={{ color: "#2b2018" }}>
              {`OR<BOGOTA<<ON<REPEAT${"<".repeat(16)}95VIDEOS180DIAS14M7K<<`}
            </div>
          </div>
        </section>
      </main>

      <BrandFooter />
      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
