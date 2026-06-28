"use client"

import { BookOpen, Music } from "lucide-react"

const LOGO_URL =
  "https://vpnkulspeflxrjsmicqd.supabase.co/storage/v1/object/public/logos/icon-512%20(2).png"

interface EmailPreviewProps {
  type: "magazine" | "playlist"
  title: string
  description: string
  imageUrl: string
  imagePositionX?: number // 0-100, % horizontal
  imagePositionY?: number // 0-100, % vertical
}

export function EmailPreview({
  type,
  title,
  description,
  imageUrl,
  imagePositionX = 50,
  imagePositionY = 50,
}: EmailPreviewProps) {
  const eyebrow = type === "magazine" ? "Nueva Revista" : "Nueva Playlist"
  const ctaLabel = type === "magazine" ? "Ver revista" : "Escuchar en Spotify"

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0a]">
      {/* Barra simulando un cliente de correo */}
      <div className="flex items-center gap-2 border-b border-white/10 bg-zinc-900 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </div>
        <span className="ml-2 font-archivo text-[11px] text-white/40">
          Vista previa del correo
        </span>
      </div>

      {/* Header con logo */}
      <div className="bg-[#0a0a0a] px-8 py-6">
        <img
          src={LOGO_URL}
          alt="On Repeat"
          className="h-7 w-auto"
          style={{ mixBlendMode: "screen" }}
        />
      </div>

      {/* Imagen hero */}
      <div className="aspect-[16/9] w-full bg-zinc-900">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt="Preview"
            className="h-full w-full object-cover"
            style={{ objectPosition: `${imagePositionX}% ${imagePositionY}%` }}
            onError={(e) => {
              ;(e.target as HTMLImageElement).style.display = "none"
            }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-white/20">
            {type === "magazine" ? (
              <BookOpen className="h-10 w-10" />
            ) : (
              <Music className="h-10 w-10" />
            )}
          </div>
        )}
      </div>

      {/* Contenido */}
      <div className="bg-[#0a0a0a] px-8 py-8">
        <p className="font-archivo text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">
          {eyebrow}
        </p>
        <h3 className="mt-3 font-bebas text-3xl leading-tight tracking-wide text-white">
          {title || "Título de tu contenido"}
        </h3>
        <p className="mt-3 font-archivo text-sm leading-relaxed text-white/60">
          {description || "Aquí aparecerá la descripción que escribas para este correo."}
        </p>

        <div className="mt-6 rounded-lg bg-white py-3 text-center font-archivo text-xs font-bold uppercase tracking-widest text-black">
          {ctaLabel}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-white/10 bg-[#0a0a0a] px-8 py-5 text-center">
        <p className="font-archivo text-[11px] text-white/40">
          Recibes este correo porque te suscribiste en www.onrepeat.com.co
        </p>
        <p className="mt-1.5 font-archivo text-[11px] text-white/30 underline">Darme de baja</p>
      </div>
    </div>
  )
}