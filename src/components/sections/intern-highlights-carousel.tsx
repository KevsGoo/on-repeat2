"use client";

import Link from "next/link";
import { Play } from "lucide-react";
import { TIKTOK_HIGHLIGHTS } from "@/lib/tiktok-highlights";

const FEATURED_INDEX = 2;

function PostCard({
  id,
  description,
}: {
  id: string;
  description: string;
}) {
  const videoUrl = `https://www.tiktok.com/@onrepeat.col/video/${id}`;

  return (
    <a
      href={videoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="rb-spring group w-[216px] shrink-0 snap-start rounded-[32px] bg-white p-5 hover:-translate-y-1.5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[var(--rb-pink)] rb-frame"
    >
      <span className="block text-[12px] font-bold uppercase leading-[1.2] tracking-wide text-[var(--rb-stone)]">
        TikTok
      </span>
      <span className="my-6 flex justify-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--rb-tangerine)] text-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110">
          <Play className="h-6 w-6 translate-x-0.5" fill="currentColor" aria-hidden="true" />
        </span>
      </span>
      <span className="line-clamp-3 block text-[16px] font-bold leading-[1.2] text-[var(--rb-ink)]">
        {description}
      </span>
      <span className="mt-3 block text-[16px] font-semibold leading-[1.2] text-[var(--rb-pink)]">
        Ver en TikTok ↗
      </span>
    </a>
  );
}

export default function MusicHighlightsCarousel() {
  const featured = TIKTOK_HIGHLIGHTS[FEATURED_INDEX];
  const rail = TIKTOK_HIGHLIGHTS.filter((_, index) => index !== FEATURED_INDEX);
  const featuredUrl = `https://www.tiktok.com/@onrepeat.col/video/${featured.id}`;

  return (
    <section id="highlights" className="rb-sans rb-prism overflow-hidden py-20 text-[var(--rb-ink)] md:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <div>
          <h2 className="text-balance text-[42px] font-black leading-[1.1] tracking-[-0.028em] md:text-[56px]">
            En vivo
          </h2>
          <p className="mt-4 max-w-[560px] text-[20px] font-medium leading-[1.25] text-[#454754]">
            Cobertura propia de conciertos y de los momentos que la escena recuerda.
          </p>
          <Link href="/videos" className="rb-btn rb-btn-white rb-frame mt-7">
            Ver todos los videos
          </Link>
        </div>

        <div className="mt-12">
          <a
            href={featuredUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rb-spring rb-frame group grid overflow-hidden rounded-[32px] bg-white hover:-translate-y-1 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[var(--rb-pink)] md:grid-cols-12"
          >
            <span className="flex flex-col items-start justify-between gap-8 bg-[var(--rb-cloud)] p-8 md:col-span-4 md:p-10">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[12px] font-extrabold uppercase leading-[1.2] tracking-wide text-[var(--rb-ink)]">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--rb-pink)]" aria-hidden="true" />
                En vivo
              </span>
              <span>
                <span className="block text-[32px] font-black leading-[1.1] tracking-[-0.018em]">TikTok</span>
                <span className="mt-1 block text-[16px] font-semibold leading-[1.2] text-[var(--rb-stone)]">
                  @onrepeat.col
                </span>
              </span>
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--rb-tangerine)] text-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110">
                <Play className="h-8 w-8 translate-x-0.5" fill="currentColor" aria-hidden="true" />
              </span>
            </span>

            <span className="flex flex-col justify-between gap-8 p-8 md:col-span-8 md:p-10">
              <span>
                <span className="block max-w-[640px] text-[24px] font-semibold leading-[1.2] tracking-[-0.031px] text-[var(--rb-ink)] md:text-[28px]">
                  “{featured.description}”
                </span>
              </span>
              <span className="flex flex-wrap items-center justify-between gap-4">
                <span className="text-[16px] font-medium leading-[1.2] text-[var(--rb-stone)]">
                  Cobertura On Repeat
                </span>
                <span className="rb-btn rb-btn-pink">Ver publicación</span>
              </span>
            </span>
          </a>
        </div>
      </div>

      <div className="or-no-scrollbar mx-auto mt-8 flex max-w-[1200px] snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-3 pt-2">
        {rail.map((video) => (
          <PostCard key={video.id} id={video.id} description={video.description} />
        ))}
      </div>
    </section>
  );
}
