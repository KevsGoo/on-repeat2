import Link from "next/link";
import { displayImageUrl } from "@/lib/images";
import { Reveal } from "@/components/brand/Reveal";

export interface MagazineFeatureItem {
  artista: string;
  title: string;
  portada_url: string;
  slug: string;
  descripcion?: string | null;
}

interface MagazineFeatureProps {
  magazine: MagazineFeatureItem;
  className?: string;
  showDescription?: boolean;
  descriptionClassName?: string;
  direction?: "up" | "left" | "right";
}

/**
 * Cover-first feature. On light pages it keeps the editorial panel: rounded
 * artwork, display name, and the arrow CTA from the Azione system.
 */
export function MagazineFeature({
  magazine,
  className = "",
  showDescription = true,
  descriptionClassName = "",
  direction = "up",
}: MagazineFeatureProps) {
  return (
    <Reveal direction={direction} className={`grid gap-[10px] md:grid-cols-2 ${className}`}>
      <Link
        href={`/magazines/${magazine.slug}`}
        className="group relative aspect-[3/4] overflow-hidden rounded-[24px] bg-[var(--or-gallery-black)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--or-rust)] md:aspect-[0.85/1] lg:max-h-[800px]"
        aria-label={`Abrir edición de ${magazine.artista}: ${magazine.title}`}
      >
        <img
          src={displayImageUrl(magazine.portada_url)}
          alt={`${magazine.artista} — ${magazine.title}`}
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 ease-[var(--motion-ease)] motion-safe:group-hover:scale-[1.025]"
        />
      </Link>

      <div className="flex flex-col justify-between gap-10 rounded-[24px] bg-[var(--or-rust)] p-[28px_20px] text-[var(--or-paper-cream)] lg:p-[70px_50px_48px]">
        <div>
          <p className="or-mono text-[12px] uppercase leading-[1.2] tracking-[0.36px] text-[var(--or-paper-cream)]/70">
            Portada
          </p>
          <h3 className="or-editorial mt-5 text-balance text-[clamp(2.6rem,5vw,4.5rem)] leading-[1]">
            {magazine.artista}
          </h3>
          <p className="or-serif mt-4 text-[clamp(1.18rem,1.8vw,1.5rem)] italic leading-[1.4] text-[var(--or-paper-cream)]/85">
            {magazine.title}
          </p>
          {showDescription && magazine.descripcion && (
            <p
              className={`or-saans mt-6 max-w-prose text-[19px] leading-[1.3] text-[var(--or-paper-cream)]/90 ${descriptionClassName}`}
            >
              {magazine.descripcion}
            </p>
          )}
        </div>
        <Link
          href={`/magazines/${magazine.slug}`}
          className="group inline-flex w-fit items-center gap-[10px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--or-paper-cream)]"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--or-paper-cream)] text-[14px] leading-none text-[var(--or-rust)] transition-transform duration-200 ease-[var(--motion-ease)] motion-safe:group-hover:rotate-45"
          >
            ↗
          </span>
          <span className="or-mono text-[14px] uppercase leading-[1.5] tracking-[0.42px]">
            Abrir edición
          </span>
        </Link>
      </div>
    </Reveal>
  );
}

export default MagazineFeature;
