/*
"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, X } from "lucide-react";
import { DURATION, EASE_OUT } from "@/lib/motion";
import { supabase } from "@/lib/supabase";

const SESSION_KEY = "or_newsletter_dismissed";
const SCROLL_THRESHOLD = 0.35;
const IMAGE_URL =
  "https://vpnkulspeflxrjsmicqd.supabase.co/storage/v1/object/public/logos/IMG_3132.jpg";

const display = { fontFamily: "var(--font-pp-editorial-old), Georgia, serif", fontWeight: 400 };
const sans = { fontFamily: "var(--font-saans-trial), var(--font-archivo), system-ui, sans-serif" };

export default function NewsletterPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const hasTriggered = useRef(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.pathname.startsWith("/admin")) return;
    if (window.location.pathname.startsWith("/checkout")) return;

    const alreadyHandled = sessionStorage.getItem(SESSION_KEY);
    if (alreadyHandled) return;

    const handleScroll = () => {
      if (hasTriggered.current) return;

      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;

      if (window.scrollY / scrollable >= SCROLL_THRESHOLD) {
        hasTriggered.current = true;
        setIsVisible(true);
        window.removeEventListener("scroll", handleScroll);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closePopup = () => {
    setIsVisible(false);
    sessionStorage.setItem(SESSION_KEY, "1");
  };

  useEffect(() => {
    if (!isVisible) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePopup();
    };

    document.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(() => {
      document.getElementById("newsletter-email")?.focus();
    }, 80);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [isVisible]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMsg("");

    if (!email || !email.includes("@")) {
      setErrorMsg("Ingresa un email válido");
      return;
    }

    setStatus("loading");

    const { error } = await supabase.from("subscribers").insert({
      email: email.trim().toLowerCase(),
      source: "website_popup",
    });

    if (error) {
      setStatus("error");
      setErrorMsg(
        error.code === "23505" ? "Ese email ya está suscrito" : "Algo salió mal, intenta de nuevo"
      );
      return;
    }

    setStatus("success");
    sessionStorage.setItem(SESSION_KEY, "1");

    setTimeout(() => {
      setIsVisible(false);
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: DURATION.fast, ease: EASE_OUT }}
          className="onrepeat fixed inset-0 z-[2000] flex items-center justify-center bg-[var(--or-gallery-black)]/80 px-4 py-6"
          onClick={closePopup}
        >
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: DURATION.modal, ease: EASE_OUT }}
            onClick={(event) => event.stopPropagation()}
            className="relative grid w-full max-w-3xl overflow-hidden rounded-[var(--radius-cards)] bg-[var(--or-paper-cream)] text-[var(--or-ink)] md:grid-cols-2"
            style={{ transformOrigin: "center" }}
            role="dialog"
            aria-modal="true"
            aria-label="Suscripción a On Repeat"
          >
            <button
              type="button"
              onClick={closePopup}
              aria-label="Cerrar"
              className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--or-gallery-black)]/20 bg-[var(--or-paper-cream)] transition-colors hover:border-[var(--or-rust)] hover:text-[var(--or-rust)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="relative hidden min-h-[420px] overflow-hidden bg-[var(--or-rust)] md:block">
              <img
                src={IMAGE_URL}
                alt="On Repeat en vivo"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-[var(--or-gallery-black)]/25" />
              <span className="or-mono absolute bottom-4 left-4 rounded-full border border-[var(--or-paper-cream)]/60 px-3 py-1.5 text-[12px] leading-[1.2] tracking-[0.36px] text-[var(--or-paper-cream)]">
                On Repeat
              </span>
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-9" style={sans}>
              {status === "success" ? (
                <motion.div
                  key="newsletter-success"
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                  className="flex flex-col items-start gap-3"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--or-rust)] text-[var(--or-paper-cream)]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="or-editorial text-[2.4rem] leading-[1.05]" style={display}>
                    ¡Listo!
                  </p>
                  <p className="or-saans text-[0.86rem] leading-[1.6] text-[var(--or-ink)]/75">
                    Te avisaremos apenas salga contenido nuevo.
                  </p>
                </motion.div>
              ) : (
                <>
                  <p className="or-mono text-[12px] leading-[1.2] tracking-[0.36px] text-[var(--or-ink)]/55">
                    Newsletter
                  </p>
                  <p className="or-editorial mt-2 text-[clamp(2rem,4vw,2.9rem)] leading-[1.05]" style={display}>
                    No te pierdas nada
                  </p>
                  <p className="or-saans mt-3 text-[0.82rem] leading-[1.6] text-[var(--or-ink)]/75">
                    Revista, playlist y novedades antes que nadie.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Tu email
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="Tu email"
                      required
                      disabled={status === "loading"}
                      className="w-full rounded-none border border-[var(--or-input-ash)] bg-[var(--or-paper-cream)] px-3 py-3 text-[1.05rem] text-[var(--or-ink)] placeholder:text-[var(--or-ink)]/40 focus:border-[var(--or-rust)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--or-rust)] disabled:opacity-60"
                    />

                    {errorMsg && <p className="or-mono text-[12px] leading-[1.4] tracking-[0.36px] text-[var(--or-rust)]">{errorMsg}</p>}

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="or-button or-button--solid mt-1 w-full disabled:opacity-60"
                    >
                      {status === "loading" ? "Enviando…" : "Suscribirme"}
                    </button>
                  </form>

                  <p className="or-mono mt-4 text-[12px] leading-[1.4] tracking-[0.36px] text-[var(--or-ink)]/45">
                    Puedes darte de baja cuando quieras
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
*/