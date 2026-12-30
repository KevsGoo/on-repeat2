"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { RainbowTile } from "@/components/brand/RainbowMark";

const pillars = [
  {
    metric: "1.4M",
    label: "de Views y Contando",
    description:
      "Desde el primer video en septiembre arrancamos sin parar. En menos de 180 días y con 95 videos construimos una audiencia real que consume, comenta y comparte. Esto no fue suerte, fue consistencia.\n\nEso es un promedio de 7,800 views por día durante 6 meses seguidos, sin pausas, sin virales comprados, sin trucos. Solo contenido que la gente quería ver. Arrancamos desde cero seguidores y hoy tenemos una comunidad que crece sola porque el contenido habla por sí mismo.",
  },
  {
    metric: "14.3%",
    label: "de Engagement Rate",
    description:
      "El promedio en TikTok es 2-5%. Nosotros triplicamos eso. Más de 200K likes y una comunidad que no solo ve, sino que reacciona, opina y está presente.\n\nDetrás de ese número hay +612 comentarios de personas debatiendo, recomendando y descubriendo música nueva, y +8,255 visitas al perfil de gente que llegó a un video y quiso saber más. Un engagement así no se compra, se gana publicando contenido que genuinamente le importa a la gente.",
  },
  {
    metric: "14,700",
    label: "Views por Video",
    description:
      "Cada pieza de contenido que publicamos promedia 14,700 views. No hay fórmula secreta, música buena, criterio real y un formato que engancha desde el primer segundo.\n\nMezclamos conciertos en vivo, reviews, playlists y tendencias en tiempo real para que cada video valga la pena. El resultado es una cuenta donde cualquier video que abras te va a llevar a conocer a cada artista con una recomendación nueva, una canción que no conocías o una opinión. Consistencia de contenido que se refleja directo en los números.",
  },
  {
    metric: "95",
    label: "Videos. Un Solo Objetivo.",
    description:
      "Hablar de música como nadie más lo hace. Conciertos en vivo, reviews, playlists que importan, tendencias antes que todos. Somos la cuenta que los fans de la música ya tienen guardada en su TikTok.\n\nEn menos de 6 meses cubrimos géneros, épocas y artistas de todo el espectro musical, porque la música no tiene un solo sonido y nuestra cuenta tampoco. Cada video es una invitación a escuchar diferente, descubrir lo que no sabías que necesitabas y ser parte de una comunidad que toma la música en serio sin perder el hype.",
  },
];

/**
 * Counts the metric up from zero the first time it scrolls into view —
 * the copy says "y contando", so the number enacts it. SSR ships the final
 * value; reduced motion keeps it there without animating.
 */
function CountUp({ metric, delay = 0 }: { metric: string; delay?: number }) {
  const match = metric.match(/^([\d.,]+)(.*)$/);
  const numeric = match ? match[1] : metric;
  const unit = match ? match[2] : "";
  const decimals = numeric.includes(".") ? numeric.split(".")[1].length : 0;
  const target = parseFloat(numeric.replace(/,/g, ""));

  const [value, setValue] = useState(numeric);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setValue(decimals > 0 ? (0).toFixed(decimals) : "0");

    let frame = 0;
    let started = false;
    const duration = 900;

    const start = () => {
      if (started) return;
      started = true;
      const begin = performance.now() + delay;
      const tick = (now: number) => {
        const elapsed = now - begin;
        if (elapsed < 0) {
          frame = requestAnimationFrame(tick);
          return;
        }
        const t = Math.min(elapsed / duration, 1);
        // easeOutExpo: fast arrival, confident settle (no bounce on data)
        const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        const current = target * eased;
        setValue(
          decimals > 0
            ? current.toFixed(decimals)
            : Math.round(current).toLocaleString("en-US"),
        );
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          start();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [metric, delay, target, decimals]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {unit ? (
        <span className="ml-[0.06em] text-[0.5em] font-extrabold tracking-[-0.01em]">
          {unit}
        </span>
      ) : null}
    </span>
  );
}

export default function ExperiencePillars() {
  return (
    <section id="experience" className="rb-sans bg-white py-20 text-[var(--rb-ink)] md:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <div>
          <h2 className="text-balance text-[42px] font-black leading-[1.1] tracking-[-0.028em] md:text-[56px]">
            La constancia
          </h2>
          <p className="mt-4 max-w-[640px] text-[20px] font-medium leading-[1.25] text-[#454754]">
            1.4M de views en menos de 180 días, 95 videos publicados sin pausas. Esto es lo que
            pasó, medido en nuestros propios videos.
          </p>
          <p className="mt-4 max-w-[640px] text-[16px] font-medium leading-[1.4] text-[var(--rb-stone)]">
            En menos de 6 meses convertimos el amor por la música en una comunidad real. Reviews,
            playlists, noticias y tendencias en un solo lugar, sin filtros y con todo el hype.
          </p>
          <Link href="/videos" className="rb-btn rb-btn-pink mt-7">
            Ver videos
            <RainbowTile />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {pillars.map((pillar, index) => {
            const isWide = index % 2 === 0;
            return (
              <article
                key={pillar.metric}
                className={`rounded-[32px] bg-[var(--rb-cloud)] p-8 md:p-10 ${isWide ? "lg:col-span-7" : "lg:col-span-5"}`}
              >
                <p
                  className={`font-black leading-[1] tracking-[-0.03em] text-[var(--rb-ink)] ${isWide ? "text-[52px] sm:text-[64px] lg:text-[80px]" : "text-[44px] sm:text-[52px] lg:text-[64px]"}`}
                  aria-hidden="true"
                >
                  <CountUp metric={pillar.metric} delay={index * 120} />
                </p>
                <h3 className="mt-4 text-[20px] font-extrabold leading-[1.25] text-[var(--rb-ink)] md:text-[24px]">
                  <span className="sr-only">{pillar.metric} </span>
                  {pillar.label}
                </h3>
                <p className="mt-4 whitespace-pre-line text-[16px] font-medium leading-[1.45] text-[#454754]">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
