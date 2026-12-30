import type { ReactNode } from "react";
import Link from "next/link";
import { Reveal } from "@/components/brand/Reveal";

interface ChapterHeadProps {
  title: string;
  deck?: ReactNode;
  action?: { label: string; href: string };
  tone?: "bone" | "ink";
  size?: "lg" | "md";
  as?: "h1" | "h2";
}

export function ChapterHead({
  title,
  deck,
  action,
  tone = "bone",
  size = "lg",
  as: Heading = "h2",
}: ChapterHeadProps) {
  const ink = tone === "ink";
  const isExternal =
    action?.href.startsWith("http") || action?.href.startsWith("mailto:");
  const actionClassName = `or-mono inline-flex min-h-11 w-fit items-center gap-[var(--element-gap)] border-b pb-1 text-[14px] leading-[1.5] tracking-[0.42px] transition-colors ${
    ink
      ? "border-[var(--or-gallery-black)] hover:text-[var(--or-rust)]"
      : "border-[var(--or-paper-cream)]/60 hover:text-[var(--or-rust)]"
  }`;

  return (
    <Reveal className={ink ? "text-[var(--or-ink)]" : "text-[var(--or-bone)]"}>
      <hr className={ink ? "or-rule-ink" : "or-rule"} />
      <div className="or-grid mt-5 items-end md:mt-7">
        <Heading
          className={`or-editorial col-span-12 text-balance lg:col-span-7 ${
            Heading === "h1"
              ? // Azione sub-header: the page word itself at 25vw (max 415px);
                // multi-word titles step down so they stay on two lines.
                title.trim().split(/\s+/).length > 1
                ? "text-[clamp(3.5rem,9vw,9rem)] leading-[0.95]"
                : "text-[clamp(4.5rem,15vw,16rem)] leading-[0.92]"
              : size === "lg"
                ? "text-[clamp(2.6rem,6vw,4.5rem)]"
                : "text-[clamp(2.1rem,4.4vw,3.4rem)]"
          }`}
        >
          {title}
        </Heading>
        {(deck || action) && (
          <div className="col-span-12 mt-4 flex flex-col gap-4 lg:col-span-4 lg:col-start-9 lg:mt-0">
            {deck && (
              <p className="or-serif text-pretty text-[clamp(1.05rem,1.5vw,1.35rem)] italic leading-[1.4] opacity-80">
                {deck}
              </p>
            )}
            {action &&
              (isExternal ? (
                <a
                  href={action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={actionClassName}
                >
                  {action.label} <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <Link href={action.href} className={actionClassName}>
                  {action.label} <span aria-hidden="true">→</span>
                </Link>
              ))}
          </div>
        )}
      </div>
    </Reveal>
  );
}

export default ChapterHead;
