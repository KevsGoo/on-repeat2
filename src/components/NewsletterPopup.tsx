"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { supabase } from "@/lib/supabase"

const SESSION_KEY = "or_newsletter_dismissed"
const SCROLL_THRESHOLD = 0.35 // 35% de la página
const LOGO_URL =
  "https://vpnkulspeflxrjsmicqd.supabase.co/storage/v1/object/public/logos/icon-512%20(2).png"
const IMAGE_URL =
  "https://vpnkulspeflxrjsmicqd.supabase.co/storage/v1/object/public/logos/IMG_3132.jpg"

export default function NewsletterPopup() {
  const [isVisible, setIsVisible] = useState(false)
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState("")
  const hasTriggered = useRef(false)

  useEffect(() => {
    const alreadyHandled = sessionStorage.getItem(SESSION_KEY)
    if (alreadyHandled) return

    const handleScroll = () => {
      if (hasTriggered.current) return

      const scrollPercent =
        window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)

      if (scrollPercent >= SCROLL_THRESHOLD) {
        hasTriggered.current = true
        setIsVisible(true)
        window.removeEventListener("scroll", handleScroll)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const closePopup = () => {
    setIsVisible(false)
    sessionStorage.setItem(SESSION_KEY, "1")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg("")

    if (!email || !email.includes("@")) {
      setErrorMsg("Ingresa un email válido")
      return
    }

    setStatus("loading")

    const { error } = await supabase.from("subscribers").insert({
      email: email.trim().toLowerCase(),
      source: "website_popup",
    })

    if (error) {
      setStatus("error")
      if (error.code === "23505") {
        setErrorMsg("Ese email ya está suscrito")
      } else {
        setErrorMsg("Algo salió mal, intenta de nuevo")
      }
      return
    }

    setStatus("success")
    sessionStorage.setItem(SESSION_KEY, "1")

    setTimeout(() => {
      setIsVisible(false)
    }, 2500)
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/75 px-4"
          style={{ backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }}
          onClick={closePopup}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.96 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/[0.1]"
            style={{
              boxShadow: "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)",
            }}
          >
            <button
              onClick={closePopup}
              aria-label="Cerrar"
              className="absolute right-3 top-3 z-20 rounded-full p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Imagen de fondo completo */}
            <div className="absolute inset-0">
              <img
                src={IMAGE_URL}
                alt="On Repeat"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.85) 25%, rgba(0,0,0,0.25) 50%, rgba(0,0,0,0.05) 100%)",
                }}
              />
            </div>

            {/* Logo fijo arriba, fuera del flujo centrado */}
            <img
              src={LOGO_URL}
              alt="On Repeat"
              className="absolute left-7 top-7 z-10 h-14 w-auto sm:left-8 sm:top-8 sm:h-16"
              style={{ mixBlendMode: "screen" }}
            />

            {/* Contenido centrado */}
            <div className="relative z-10 flex min-h-[640px] flex-col items-center justify-end px-7 pb-10 pt-7 text-center sm:px-10">
              {status === "success" ? (
                <div className="flex flex-col items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/10">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 className="font-bebas text-3xl leading-none tracking-wide text-white">
                    ¡Listo!
                  </h3>
                  <p className="font-archivo text-sm text-white/60">
                    Te avisaremos apenas salga contenido nuevo
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="font-bebas text-[2.6rem] leading-[0.95] tracking-wide text-white">
                    No te pierdas nada
                  </h3>
                  <p className="mt-4 font-archivo text-xs uppercase tracking-[0.18em] text-white/60">
                    Revista, playlist y novedades antes que nadie
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 flex w-full max-w-sm flex-col gap-3">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Tu email"
                      required
                      disabled={status === "loading"}
                      className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-center text-sm text-white placeholder-white/50 outline-none backdrop-blur-sm transition-colors focus:border-[#ff3b3b]/50 disabled:opacity-60"
                    />

                    {errorMsg && <p className="text-sm text-red-400">{errorMsg}</p>}

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="mt-1 w-full rounded-xl bg-white py-3 text-sm font-semibold uppercase tracking-wide text-black transition-opacity disabled:opacity-60"
                    >
                      {status === "loading" ? "Enviando..." : "Suscribirme"}
                    </button>
                  </form>

                  <p className="mt-4 font-archivo text-[10px] uppercase tracking-[0.18em] text-white/40">
                    Puedes darte de baja cuando quieras
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}