"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface VideoCardProps {
  videoUrl: string
  index: number
  videoId?: string
  description?: string
}

type CardState = "loading" | "loaded" | "error"

export function VideoCard({ videoUrl, index, description }: VideoCardProps) {
  const [state, setState] = useState<CardState>("loading")
  const [thumbnail, setThumbnail] = useState<string>("")
  const [isHovered, setIsHovered] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    let cancelled = false
    setState("loading")
    setThumbnail("")
    setImgLoaded(false)

    fetch(`/api/tiktok-oembed?url=${encodeURIComponent(videoUrl)}`)
      .then((r) => r.json())
      .then((d) => {
        if (cancelled) return
        if (d.thumbnail_url) {
          setThumbnail(d.thumbnail_url)
          setState("loaded")
        } else {
          setState("error")
        }
      })
      .catch(() => {
        if (!cancelled) setState("error")
      })

    return () => {
      cancelled = true
    }
  }, [videoUrl])

  const handleClick = () => {
    window.open(videoUrl, "_blank")
  }

  const handleImgLoad = () => setImgLoaded(true)

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.06,
        duration: 0.7,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className="group relative aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-xl bg-white/[0.03]"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && handleClick()}
      aria-label={`Open video: ${description || videoUrl}`}
    >
      {/* Shimmer skeleton while loading */}
      <AnimatePresence>
        {(state === "loading" || (state === "loaded" && !imgLoaded)) && (
          <motion.div
            key="skeleton"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 animate-shimmer bg-gradient-to-b from-white/[0.04] via-white/[0.08] to-white/[0.04] bg-[length:200%_100%]"
          />
        )}
      </AnimatePresence>

      {/* Error state */}
      <AnimatePresence>
        {state === "error" && (
          <motion.div
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-3"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              className="h-8 w-8 text-white/25"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 9.563C9 9.252 9.252 9 9.563 9h4.874c.311 0 .563.252.563.563v4.874a.563.563 0 01-.563.563H9.564A.562.562 0 019 14.437V9.564z"
              />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 14v3" />
            </svg>
            <span className="font-archivo text-[10px] uppercase tracking-widest text-white/25">
              Video unavailable
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Thumbnail image */}
      {state === "loaded" && thumbnail && (
        <motion.img
          ref={imgRef}
          key={thumbnail}
          src={thumbnail}
          alt={description || "TikTok video"}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out"
          style={{
            transform: isHovered ? "scale(1.08)" : "scale(1)",
            opacity: imgLoaded ? 1 : 0,
            transition: "transform 0.7s ease-out, opacity 0.4s ease",
          }}
          onLoad={handleImgLoad}
          loading="lazy"
        />
      )}

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(to bottom, transparent 30%, rgba(0,0,0,0.6) 100%)",
          opacity: isHovered ? 0.7 : 0.85,
        }}
      />

      {/* Description at bottom */}
      <AnimatePresence>
        {isHovered && description && (
          <motion.div
            key="desc"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute bottom-0 left-0 right-0 p-5"
          >
            <p className="font-archivo text-[11px] leading-relaxed tracking-wide text-white/80 line-clamp-3">
              {description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TikTok badge top-left */}
      <motion.div
        key="badge"
        className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 backdrop-blur-md"
        animate={{ opacity: isHovered ? 0 : 1, y: isHovered ? -4 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5"
          fill="currentColor"
        >
          <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.44 6.3 6.3 0 001.88-4.48V9.22a8.19 8.19 0 004.7 1.54V7.14a4.85 4.85 0 01-1-.45z" />
        </svg>
        <span className="font-archivo text-[10px] uppercase tracking-wider text-white/70">
          TikTok
        </span>
      </motion.div>

      {/* Play button */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{ opacity: isHovered ? 1 : 0.7, scale: isHovered ? 1 : 0.95 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <motion.div
          className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur-md ring-1 ring-white/20"
          animate={{ scale: isHovered ? [1, 1.1, 1] : 1 }}
          transition={{ duration: 0.6, repeat: isHovered ? Infinity : 0 }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-6 w-6 translate-x-0.5 text-white"
          >
            <path
              fillRule="evenodd"
              d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z"
              clipRule="evenodd"
            />
          </svg>
        </motion.div>
      </motion.div>

      {/* Focus ring for keyboard nav */}
      <div className="absolute inset-0 rounded-xl ring-offset-0 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    </motion.article>
  )
}
