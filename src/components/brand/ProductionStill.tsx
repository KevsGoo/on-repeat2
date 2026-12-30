import Image from "next/image";
import { Reveal } from "@/components/brand/Reveal";

interface ProductionStillProps {
  className?: string;
}

export function ProductionStill({ className = "" }: ProductionStillProps) {
  return (
    <Reveal
      as="figure"
      className={`relative aspect-[16/9] w-full overflow-hidden rounded-[24px] border border-black/10 md:aspect-[2.6/1] ${className}`}
    >
      <Image
        src="/videos/concert-fans-poster.jpg"
        alt="Fotograma de la cobertura de On Repeat en un concierto de Bogotá"
        fill
        loading="eager"
        sizes="(max-width: 768px) 100vw, 90vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0 bg-[var(--or-gallery-black)]/25"
        aria-hidden="true"
      />
      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4">
        <span className="rounded-[4px] bg-white px-2 py-1 text-[12px] leading-[1.41] text-[#121212]">
          Cobertura propia
        </span>
        <span className="or-mono text-[12px] leading-[1.2] tracking-[0.36px] text-[var(--or-paper-cream)]">
          Bogotá · On Repeat
        </span>
      </figcaption>
    </Reveal>
  );
}
