"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE_OUT } from "@/lib/motion";

const IMAGES = [
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/bd11e98b-8cfd-49aa-96cb-80cecdce3d03/2-1772733934765.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/bd11e98b-8cfd-49aa-96cb-80cecdce3d03/3-1772733934765.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/bd11e98b-8cfd-49aa-96cb-80cecdce3d03/5-1772733934765.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/bd11e98b-8cfd-49aa-96cb-80cecdce3d03/1-1772733934765.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/bd11e98b-8cfd-49aa-96cb-80cecdce3d03/4-1772733934766.png",
];

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [wordScale, setWordScale] = useState(1);
  const [wordTop, setWordTop] = useState(-60);
  const [wordFixed, setWordFixed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % IMAGES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  // Azione's hero wordmark: a fixed logo scaled up to fill the first screen,
  // shrinking into the navbar as the banner scrolls away.
  useEffect(() => {
    const update = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setIsMobile(vw < 768);
      const progress = Math.min(1, Math.max(0, window.scrollY / (vh * 0.5)));
      const eased = 1 - Math.pow(1 - progress, 3);
      const start = vw / 165;
      setWordScale(start * (1 - eased) + eased);
      const topStart = vw < 768 ? -6 : -64;
      setWordTop(topStart + (20 - topStart) * eased);
      setWordFixed(progress >= 1);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const mobileFixed = wordFixed && isMobile;

  return (
    <>
      <section
        id="cover"
        className="relative h-[100svh] min-h-[620px] overflow-hidden bg-[var(--or-gallery-black)] text-[var(--or-paper-cream)]"
      >
        {/* Full-bleed existing media (Azione's hero plays video; On Repeat's
            concert imagery crossfades in the same slot). Flat scrim only. */}
        <div className="absolute inset-0" aria-hidden="true">
          <AnimatePresence initial={false}>
            <motion.div
              key={currentIndex}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DURATION.heroCrossfade, ease: EASE_OUT }}
              className="absolute inset-0"
            >
              <Image
                src={IMAGES[currentIndex]}
                alt=""
                fill
                priority={currentIndex === 0}
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-[var(--or-gallery-black)]/25" />
        </div>

        {/* Giant wordmark — fixed over the banner, becomes the nav logo. */}
        <div
          className={`fixed z-[101] w-[200px] text-center ${
            wordFixed ? "pointer-events-auto" : "pointer-events-none"
          }`}
          style={{
            top: mobileFixed ? 12 : wordTop,
            left: mobileFixed ? 12 : "50%",
            transform: mobileFixed ? "none" : "translateX(-50%)",
          }}
        >
          <h1
            className="az-wordmark whitespace-nowrap text-[42px] leading-[0.9] text-[var(--or-paper-cream)]"
            style={{
              transform: `scale(${mobileFixed ? wordScale * 0.95 : wordScale})`,
              transformOrigin: mobileFixed ? "top left" : "top center",
            }}
          >
            {wordFixed ? (
              <Link
                href="/"
                aria-label="On Repeat — inicio"
                className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--or-paper-cream)]"
              >
                On Repeat
              </Link>
            ) : (
              "On Repeat"
            )}
          </h1>
        </div>

        {/* Text and pill, centered as one block below the wordmark. */}
        <div className="absolute inset-x-0 bottom-[20%] z-10 flex flex-col items-center gap-8 px-5 text-center">
          <p className="or-saans mx-auto max-w-[1150px] text-[clamp(1.3rem,2vw,1.75rem)] leading-[1.1] text-white">
            Medio musical y productora audiovisual. Contenido de conciertos, magazines y cultura
            urbana desde Bogotá.
          </p>
          <Link
            href="/videos"
            className="or-mono group inline-flex items-center gap-[10px] rounded-full border border-[var(--or-paper-cream)] px-10 py-4 text-[14px] uppercase leading-[1.5] tracking-[0.42px] text-[var(--or-paper-cream)] transition-colors hover:bg-[var(--or-paper-cream)] hover:text-[var(--or-gallery-black)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--or-paper-cream)]"
          >
            <span
              aria-hidden="true"
              className="text-[16px] leading-none transition-transform duration-200 ease-[var(--motion-ease)] motion-safe:group-hover:rotate-45"
            >
              ↗
            </span>
            Ver videos
          </Link>
        </div>
      </section>
    </>
  );
}
