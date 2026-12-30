"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUp, Instagram, Mail, Twitter } from "lucide-react";
import { Button } from "glisse";

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
  </svg>
);

const SpotifyIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64-1.32.42.18-.479.659-.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
  </svg>
);

const socials = [
  { name: "TikTok", href: "https://www.tiktok.com/@onrepeat.col", icon: TikTokIcon },
  { name: "Instagram", href: "https://www.instagram.com/onrepeat.col/", icon: Instagram },
  { name: "Twitter", href: "https://twitter.com/onrepeatcol", icon: Twitter },
  {
    name: "Spotify",
    href: "https://open.spotify.com/user/31h3wf3qxpang7mencnlcpr7j6jy?si=e641fb32f6be461d",
    icon: SpotifyIcon,
  },
  { name: "Email", href: "mailto:onrepeattco@gmail.com", icon: Mail },
];

const exploreLinks = [
  { label: "Inicio", href: "/" },
  { label: "Videos", href: "/videos" },
  { label: "Cover", href: "/cover" },
  { label: "Magazines", href: "/magazines" },
  { label: "Social", href: "/social-media" },
];

const productionLinks = [
  { label: "Producción", href: "/pricing" },
  { label: "Colaboraciones", href: "/pricing" },
  { label: "Eventos en vivo", href: "/mapa" },
];

/**
 * Azione footer pattern: paper-cream field, an oversized black wordmark
 * spanning the full width, then a mono metadata row.
 */
export function BrandFooter() {
  const scrollToTop = () =>
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });

  const footerLinkClass =
    "or-mono inline-flex min-h-11 items-center text-[14px] uppercase leading-[1.5] tracking-[0.42px] transition-opacity hover:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--or-rust)]";

  return (
    <footer className="overflow-hidden bg-[var(--or-paper-cream)] px-[10px] pb-[30px] pt-14 text-[var(--or-gallery-black)] md:px-[30px] md:pt-20">
      <Link
        href="/"
        className="az-wordmark block whitespace-nowrap text-center text-[25.5vw] leading-[0.82] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--or-rust)]"
        aria-label="On Repeat — inicio"
      >
        On Repeat
      </Link>

      <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-[var(--or-gallery-black)] p-1">
              <Image
                src="/on-repeat-logo.png"
                alt="On Repeat"
                width={512}
                height={512}
                className="h-full w-full object-contain"
              />
            </span>
            <p className="or-saans max-w-sm text-[0.98rem] leading-[1.4] text-[var(--or-gallery-black)]/70">
              Medio musical y productora audiovisual. Contenido de conciertos, magazines y cultura
              urbana desde Bogotá.
            </p>
          </div>
          <a
            href="mailto:onrepeattco@gmail.com"
            className="or-editorial mt-6 inline-block text-[clamp(1.4rem,2.6vw,2rem)] leading-[1.1] transition-opacity hover:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--or-rust)]"
          >
            onrepeattco@gmail.com
          </a>
        </div>

        <nav className="md:col-span-2" aria-label="Explora">
          <p className="or-mono text-[12px] uppercase leading-[1.2] tracking-[0.36px] text-[var(--or-gallery-black)]/50">
            Explora
          </p>
          <ul className="mt-2">
            {exploreLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={footerLinkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="md:col-span-2" aria-label="Producción">
          <p className="or-mono text-[12px] uppercase leading-[1.2] tracking-[0.36px] text-[var(--or-gallery-black)]/50">
            Producción
          </p>
          <ul className="mt-2">
            {productionLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={footerLinkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="mailto:onrepeattco@gmail.com" className={footerLinkClass}>
                Hablemos
              </a>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="or-mono text-[12px] uppercase leading-[1.2] tracking-[0.36px] text-[var(--or-gallery-black)]/50">
            Sigue
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={social.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  aria-label={social.name}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--or-gallery-black)]/30 transition-colors hover:border-[var(--or-rust)] hover:text-[var(--or-rust)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--or-rust)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="or-mono mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-[var(--or-gallery-black)]/15 pt-6 text-[16px] uppercase leading-[1.5]">
        <p>© {new Date().getFullYear()} On Repeat</p>
        <p className="hidden lg:block">@kevsgoo · @juliaanasep</p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
          <Link href="/privacy-policy" className="transition-opacity hover:opacity-60">
            Privacidad
          </Link>
          <Link href="/terms" className="transition-opacity hover:opacity-60">
            Términos
          </Link>
          <Button
            variant="glass"
            icon={<ArrowUp aria-hidden="true" />}
            onClick={scrollToTop}
            aria-label="Volver arriba"
          >
            Arriba
          </Button>
        </div>
      </div>
    </footer>
  );
}

export default BrandFooter;
