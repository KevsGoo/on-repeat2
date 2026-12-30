"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Instagram } from "lucide-react";
import { displayImageUrl } from "@/lib/images";
import { supabase } from "@/lib/supabase";

const team = [
  {
    name: "KEVSGOO",
    handle: "@kevsgoo",
    href: "https://www.instagram.com/kevsgoo/",
    cardClass: "bg-[var(--rb-tangerine)]",
  },
  {
    name: "JULIAANASEP",
    handle: "@juliaanasep",
    href: "https://www.instagram.com/juliaanasep/",
    cardClass: "bg-[var(--rb-pink)]",
  },
];

interface CoverImage {
  id: string;
  image_url: string;
  title: string | null;
}

/**
 * Instagram follow row: label plus outbound link. The photo rail was
 * removed by design (live session ff0fc9f4, variant "eliminación total").
 */
function CoverStrip() {
  const [images, setImages] = useState<CoverImage[]>([]);

  useEffect(() => {
    let active = true;
    const fetchImages = async () => {
      const { data } = await supabase
        .from("cover_images")
        .select("id,image_url,title")
        .eq("is_visible", true)
        .order("position");
      if (!active) return;
      if (data) setImages(data as CoverImage[]);
    };
    fetchImages();
    return () => {
      active = false;
    };
  }, []);

  if (images.length === 0) return null;

  return (
    <div className="relative mt-10 md:mt-12">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 pb-4">
        <p className="text-[16px] font-semibold leading-[1.2] text-[var(--rb-stone)]">
          Síguenos — @onrepeat.col
        </p>
        <a
          href="https://www.instagram.com/onrepeat.col/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[16px] font-bold leading-[1.2] text-[var(--rb-tangerine)] transition-colors hover:text-[var(--rb-pink)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[var(--rb-tangerine)]"
        >
          Instagram ↗
        </a>
      </div>
    </div>
  );
}

export function SocialMediaSection() {
  return (
    <section id="social-media" className="rb-sans overflow-hidden bg-white py-20 text-[var(--rb-ink)] md:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <div>
          <h2 className="text-balance text-[42px] font-black leading-[1.1] tracking-[-0.028em] md:text-[56px]">
            Creado por
          </h2>
          <p className="mt-4 max-w-[560px] text-[20px] font-medium leading-[1.25] text-[#454754]">
            Kevsgoo y Juliaanasep están detrás de cada pieza que publicamos.
          </p>
          <Link href="/social-media" className="rb-btn rb-btn-white rb-frame mt-7">
            Todos los canales
          </Link>
        </div>
      </div>

      <CoverStrip />

      <div className="mx-auto max-w-[1200px] px-5">
        <div className="mt-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {team.map((member) => (
              <a
                key={member.name}
                href={member.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`rb-spring group rounded-[32px] p-8 text-white hover:-translate-y-1.5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[var(--rb-ink)] md:p-12 ${member.cardClass}`}
              >
                <span className="flex items-start justify-between gap-4">
                  <span className="text-[32px] font-black leading-[1.1] tracking-[-0.018em] md:text-[42px]">
                    {member.name}
                  </span>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[var(--rb-ink)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110">
                    <Instagram className="h-5 w-5" aria-hidden="true" />
                  </span>
                </span>
                <span className="mt-3 block text-[16px] font-semibold leading-[1.2] text-white/85">
                  {member.handle} · Instagram
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SocialMediaSection;
