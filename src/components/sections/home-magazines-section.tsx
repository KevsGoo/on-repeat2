"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { displayImageUrl } from "@/lib/images";
import { supabase } from "@/lib/supabase";
import { RainbowTile } from "@/components/brand/RainbowMark";

interface Magazine {
  id: string;
  title: string;
  artista: string;
  descripcion?: string | null;
  portada_url: string;
  slug: string;
}

const SELECT = "id,title,artista,descripcion,portada_url,slug,created_at";

/**
 * Rainbow body opening: every magazine in one sideways rail of chunky
 * 32px-radius tiles under a centered candy headline, with a pill search
 * row (white input, tangerine search button, "or", white pill button)
 * that filters the rail live.
 */
export function MagazineRail() {
  const [magazines, setMagazines] = useState<Magazine[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState("");
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    const fetchMagazines = async () => {
      const { data } = await supabase
        .from("magazines")
        .select(SELECT)
        .order("created_at", { ascending: false });
      if (!active) return;
      if (data) setMagazines(data as Magazine[]);
      setIsLoading(false);
    };
    fetchMagazines();
    return () => {
      active = false;
    };
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return magazines;
    return magazines.filter(
      (m) => m.artista.toLowerCase().includes(q) || m.title.toLowerCase().includes(q),
    );
  }, [magazines, query]);

  const scrollBy = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollBy({
      left: direction * Math.min(rail.clientWidth * 0.8, 760),
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const arrowClass =
    "flex h-12 w-12 items-center justify-center rounded-full bg-[var(--rb-cloud)] text-[var(--rb-ink)] rb-spring hover:bg-[var(--rb-tangerine)] hover:text-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--rb-tangerine)] rb-frame";

  return (
    <section id="magazines" className="rb-sans relative overflow-hidden bg-white py-20 text-[var(--rb-ink)] md:py-24">
      <div className="relative mx-auto max-w-[1200px] px-5">
        <div>
          <h2 className="max-w-[640px] text-balance text-[42px] font-black leading-[1.1] tracking-[-0.028em] md:text-[56px]">
            Todas las ediciones
          </h2>
          <p className="mt-4 max-w-[560px] text-[20px] font-medium leading-[1.25] text-[#454754]">
            Portada, artista y una historia que se hojea. Son 11 ediciones hechas en Bogotá.
          </p>
        </div>

        <div>
          <form
            className="mt-10 flex max-w-[820px] flex-col gap-4 sm:flex-row sm:items-center"
            onSubmit={(event) => event.preventDefault()}
            role="search"
          >
            <div className="relative w-full">
              <label htmlFor="magazine-search" className="sr-only">
                Buscar artista o edición
              </label>
              <input
                id="magazine-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Busca por artista o edición…"
                className="rb-input"
              />
              <button
                type="submit"
                aria-label="Buscar"
                className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--rb-tangerine)] text-white transition-colors hover:bg-[#f07d00] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--rb-ink)]"
              >
                <Search className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <span className="shrink-0 text-[16px] font-semibold text-[var(--rb-stone)]" aria-hidden="true">
              or
            </span>
            <Link href="/videos" className="rb-btn rb-btn-white shrink-0">
              Ver videos
            </Link>
          </form>
          <p role="status" className="sr-only">
            {!isLoading && query.trim() ? `${visible.length} ${visible.length === 1 ? "edición" : "ediciones"} encontradas` : ""}
          </p>
        </div>

        <div className="mt-8 flex items-center justify-end gap-3">
          <button type="button" onClick={() => scrollBy(-1)} className={arrowClass} aria-label="Anterior">
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => scrollBy(1)} className={arrowClass} aria-label="Siguiente">
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        {isLoading ? (
          <div className="mt-4 flex gap-6 overflow-hidden" aria-busy="true">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="w-[200px] shrink-0 md:w-[216px]">
                <div className="aspect-[3/4] rounded-[32px] bg-white/70" />
                <div className="mx-auto mt-4 h-4 w-2/3 rounded-full bg-white/70" />
              </div>
            ))}
          </div>
        ) : visible.length === 0 ? (
          <p className="mt-10 text-center text-[16px] font-medium text-[var(--rb-stone)]">
            Sin resultados para “{query}”. Prueba con otro artista.
          </p>
        ) : (
          <div
            ref={railRef}
            className="or-no-scrollbar mt-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-1 pb-4 pt-2"
            aria-label="Todas las ediciones de On Repeat"
          >
            {visible.map((magazine, index) => (
              <Link
                key={magazine.id}
                href={`/magazines/${magazine.slug}`}
                className="group w-[200px] shrink-0 snap-start focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[var(--rb-tangerine)] md:w-[216px]"
              >
                <span className="rb-spring block overflow-hidden rounded-[32px] bg-[var(--rb-cloud)] group-hover:-translate-y-1.5">
                  <img
                    src={displayImageUrl(magazine.portada_url)}
                    alt={`${magazine.artista} — ${magazine.title}`}
                    loading="lazy"
                    className={`w-full object-cover object-top transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${index % 3 === 2 ? "aspect-square" : "aspect-[3/4]"}`}
                  />
                </span>
                <span className="mt-4 block truncate text-center text-[16px] font-extrabold leading-[1.2] text-[var(--rb-ink)] transition-colors group-hover:text-[var(--rb-pink)]">
                  {magazine.artista}
                </span>
                <span className="mt-1 block truncate text-center text-[16px] font-medium leading-[1.2] text-[#5c5f6d]">
                  {magazine.title}
                </span>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-8 text-center">
          <Link href="/magazines" className="rb-btn rb-btn-tangerine">
            Ver todas las ediciones
            <RainbowTile />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default MagazineRail;
