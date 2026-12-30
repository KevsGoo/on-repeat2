"use client";

import { useEffect, useState } from "react";
import { Facebook, Instagram, Link2, Twitter, Youtube } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "glisse";
import BrandNav from "@/components/brand/BrandNav";
import BrandFooter from "@/components/brand/BrandFooter";
import { SkipLink } from "@/components/brand/SkipLink";
import { Reveal } from "@/components/brand/Reveal";
import { supabase } from "@/lib/supabase";
import { ContactForm } from "@/components/contact-form";
import Link from "next/link";

interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon: string | null;
  position: number;
}

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
  </svg>
);

const SpotifyIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
  </svg>
);

const getIcon = (platform: string) => {
  const value = platform.toLowerCase();
  if (value.includes("tiktok")) return <TikTokIcon className="h-7 w-7" />;
  if (value.includes("instagram")) return <Instagram className="h-7 w-7" />;
  if (value.includes("youtube")) return <Youtube className="h-7 w-7" />;
  if (value.includes("twitter") || value.includes("x")) return <Twitter className="h-7 w-7" />;
  if (value.includes("facebook")) return <Facebook className="h-7 w-7" />;
  if (value.includes("spotify")) return <SpotifyIcon className="h-7 w-7" />;
  return <Link2 className="h-7 w-7" />;
};

const OFFICIAL = [
  {
    platform: "TikTok",
    handle: "@onrepeat.col",
    href: "https://www.tiktok.com/@onrepeat.col",
    icon: <TikTokIcon className="h-7 w-7" />,
  },
  {
    platform: "Instagram",
    handle: "@onrepeat.col",
    href: "https://www.instagram.com/onrepeat.col/",
    icon: <Instagram className="h-7 w-7" />,
  },
  {
    platform: "Spotify",
    handle: "Playlist oficial",
    href: "https://open.spotify.com/user/31h3wf3qxpang7mencnlcpr7j6jy?si=e641fb32f6be461d",
    icon: <SpotifyIcon className="h-7 w-7" />,
  },
];

const TEAM = [
  { name: "KEVSGOO", href: "https://www.instagram.com/kevsgoo" },
  { name: "JULIAANASEP", href: "https://www.instagram.com/juliaanasep" },
];

function SocialRow({
  label,
  detail,
  href,
  icon,
}: {
  label: string;
  detail: string;
  href: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="pp-row group no-underline"
    >
      <span className="flex items-center gap-4" style={{ gridColumn: "span 2" }}>
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#2b2018] text-[#5a1a2b]"
          aria-hidden="true"
        >
          {icon}
        </span>
        <span>
          <span
            className="block text-[1.5rem] uppercase leading-[1.05] text-[#2b2018]"
            style={{ fontFamily: '"Passport Archivo", sans-serif', fontWeight: 900 }}
          >
            {label}
          </span>
          <span className="pp-mono mt-1 block text-[11px] uppercase tracking-[0.14em] text-[#6b5b3f]">
            {detail}
          </span>
        </span>
      </span>
      <span
        aria-hidden="true"
        className="text-xl text-[#8a6d3b] transition-transform duration-200 ease-[var(--motion-ease)] motion-safe:group-hover:translate-x-1"
        style={{ gridColumn: "3", justifySelf: "end" }}
      >
        →
      </span>
    </a>
  );
}

export default function SocialMediaPage() {
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    let active = true;

    const fetchSocialLinks = async () => {
      const { data } = await supabase
        .from("social_links")
        .select("*")
        .eq("is_visible", true)
        .order("position");

      if (active && data) setSocialLinks(data);
    };

    fetchSocialLinks();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="onrepeat pp-page min-h-screen bg-[#e8dcc0] text-[#2b2018]">
      <SkipLink />
      <BrandNav />

      <main id="main">
        {/* 1 · CHAPTER HEAD on wine */}
        <section className="pp-wine pp-sec">
          <div className="pp-wrap">
            <div className="pp-doc pp-mono">
              <span>Canales oficiales · Registro de emisión</span>
              <strong>OR · SOC · 003</strong>
            </div>
            <Reveal press>
              <h1 className="pp-title">Social</h1>
              <p className="pp-dek">
                Los canales donde vive On Repeat. Síguenos, escríbenos y mira lo que está pasando
                en la escena.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Button
                  variant="filled"
                  tint="#e8dcc0"
                  style={{ color: "#5a1a2b" }}
                  className="pp-glisse"
                  onClick={() => router.push("/videos")}
                >
                  Ver videos
                </Button>
                <span className="pp-meta">TikTok · Instagram · Spotify · Twitter</span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 2 · CANALES — register rows on security paper */}
        <section className="pp-paper pp-sec">
          <div className="pp-wrap">
            <div className="pp-doc pp-mono">
              <span>On Repeat · Canales oficiales</span>
              <strong>OFFICIAL</strong>
            </div>
            <div className="pp-rows mt-6">
              {OFFICIAL.map((social, i) => (
                <Reveal key={social.platform} press delay={i * 70}>
                  <SocialRow
                    label={social.platform}
                    detail={social.handle}
                    href={social.href}
                    icon={social.icon}
                  />
                </Reveal>
              ))}
            </div>

            <div className="pp-doc pp-mono mt-14">
              <span>Equipo</span>
              <strong>CREW</strong>
            </div>
            <div className="pp-rows mt-6">
              {TEAM.map((member, i) => (
                <Reveal key={member.name} press delay={i * 70}>
                  <SocialRow
                    label={member.name}
                    detail="Instagram"
                    href={member.href}
                    icon={<Instagram className="h-7 w-7" />}
                  />
                </Reveal>
              ))}
            </div>

            {/* correo oficial — the authority block */}
            <Reveal press className="pp-card-flat mt-14 p-8 text-center">
              <span className="pp-stamp mx-auto" style={{ color: "#5a1a2b" }}>
                Correo oficial
              </span>
              <a
                href="mailto:onrepeattco@gmail.com"
                className="mt-6 block break-all uppercase text-[#2b2018] no-underline transition-colors hover:text-[#5a1a2b]"
                style={{
                  fontFamily: '"Passport Archivo", sans-serif',
                  fontWeight: 900,
                  fontSize: "clamp(1.5rem, 4.5vw, 3rem)",
                  lineHeight: 1.05,
                }}
              >
                onrepeattco@gmail.com
              </a>
              <div className="mt-7 flex flex-wrap justify-center gap-4">
                <Button
                  variant="filled"
                  tint="#5a1a2b"
                  className="pp-glisse"
                  onClick={() => setIsContactOpen(true)}
                >
                  Escríbenos
                </Button>
                <Link href="/pricing" className="pp-link" style={{ alignSelf: "center" }}>
                  Ver producción <span aria-hidden="true">→</span>
                </Link>
              </div>
            </Reveal>

            {socialLinks.length > 0 && (
              <>
                <div className="pp-doc pp-mono mt-14">
                  <span>Más canales</span>
                  <strong>
                    {String(socialLinks.length).padStart(2, "0")} ENLACES
                  </strong>
                </div>
                <div className="pp-rows mt-6">
                  {socialLinks.map((link, i) => (
                    <Reveal key={link.id} press delay={Math.min(i, 5) * 60}>
                      <SocialRow
                        label={link.platform}
                        detail="Visitar perfil"
                        href={link.url}
                        icon={getIcon(link.platform)}
                      />
                    </Reveal>
                  ))}
                </div>
              </>
            )}

            <div className="pp-mrz pp-mono mt-12" style={{ color: "#2b2018" }}>
              {`OR<BOGOTA<<SOCIAL<<CANALES${"<".repeat(10)}ONREPEAT.COL<<`}
            </div>
          </div>
        </section>
      </main>

      <BrandFooter />
      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
