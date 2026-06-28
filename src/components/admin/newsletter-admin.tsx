"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { toast } from "sonner"
import { Mail, Send, Loader2, Users, BookOpen, Music } from "lucide-react"
import { EmailPreview } from "./newsletter-email-preview"

type ContentType = "magazine" | "playlist"

const SITE_URL = "https://www.onrepeat.com.co"

export function NewsletterAdmin() {
  const [subscriberCount, setSubscriberCount] = useState<number | null>(null)
  const [loadingCount, setLoadingCount] = useState(true)
  const [sending, setSending] = useState(false)

  const [type, setType] = useState<ContentType>("magazine")
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [imageUrl, setImageUrl] = useState("")
  const [ctaUrl, setCtaUrl] = useState("")
  const [imagePositionX, setImagePositionX] = useState(50)
  const [imagePositionY, setImagePositionY] = useState(50)

  useEffect(() => {
    fetchSubscriberCount()
  }, [])

  const fetchSubscriberCount = async () => {
    setLoadingCount(true)
    const { count } = await supabase
      .from("subscribers")
      .select("*", { count: "exact", head: true })
      .eq("is_active", true)
    setSubscriberCount(count ?? 0)
    setLoadingCount(false)
  }

  const handleTypeChange = (newType: ContentType) => {
    setType(newType)
    if (newType === "magazine" && !ctaUrl) {
      setCtaUrl(`${SITE_URL}/magazines`)
    }
  }

  const resetForm = () => {
    setTitle("")
    setDescription("")
    setImageUrl("")
    setCtaUrl("")
    setImagePositionX(50)
    setImagePositionY(50)
  }

  const sendNewsletter = async () => {
    if (!title || !description || !imageUrl || !ctaUrl) {
      toast.error("Completa todos los campos antes de enviar")
      return
    }

    if (!subscriberCount || subscriberCount === 0) {
      toast.error("No hay suscriptores activos para enviar")
      return
    }

    setSending(true)
    try {
      const res = await fetch("/api/send-newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          title,
          description,
          imageUrl,
          ctaUrl,
          imagePositionX,
          imagePositionY,
        }),
      })
      const data = await res.json()

      if (res.ok) {
        toast.success(`Enviado a ${data.sent} de ${data.totalSubscribers} suscriptores`)
        resetForm()
      } else {
        toast.error(data.error || "Error al enviar el newsletter")
      }
    } catch {
      toast.error("Error de conexión")
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Columna izquierda: formulario */}
      <div className="space-y-6">
        <Card className="border-white/10 bg-zinc-950 p-6">
          <div className="mb-4 flex items-center gap-3">
            <Mail className="h-5 w-5 text-white" />
            <h3 className="font-bebas text-2xl tracking-wider text-white">Enviar Newsletter</h3>
          </div>

          <div className="mb-4 flex gap-3">
            <button
              onClick={() => handleTypeChange("magazine")}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                type === "magazine"
                  ? "bg-white text-black"
                  : "bg-white/10 text-white/60 hover:bg-white/20"
              }`}
            >
              <BookOpen className="h-4 w-4" />
              Revista
            </button>
            <button
              onClick={() => handleTypeChange("playlist")}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                type === "playlist"
                  ? "bg-white text-black"
                  : "bg-white/10 text-white/60 hover:bg-white/20"
              }`}
            >
              <Music className="h-4 w-4" />
              Playlist
            </button>
          </div>

          <div className="space-y-4">
            <Input
              placeholder={
                type === "magazine" ? "Título de la revista" : "Nombre de la canción / playlist"
              }
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border-white/20 bg-white/5 font-archivo text-white"
            />
            <Textarea
              placeholder="Descripción corta para el correo"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="border-white/20 bg-white/5 font-archivo text-white"
              rows={3}
            />
            <Input
              placeholder="URL de la imagen (portada o foto)"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="border-white/20 bg-white/5 font-archivo text-white"
            />

            {imageUrl && (
              <div className="space-y-3 rounded-lg border border-white/10 bg-white/[0.03] p-4">
                <p className="font-archivo text-[11px] uppercase tracking-[0.15em] text-white/40">
                  Ajustar encuadre de la imagen
                </p>
                <div>
                  <div className="mb-1 flex justify-between font-archivo text-[11px] text-white/40">
                    <span>Horizontal</span>
                    <span>{imagePositionX}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={imagePositionX}
                    onChange={(e) => setImagePositionX(Number(e.target.value))}
                    className="w-full accent-white"
                  />
                </div>
                <div>
                  <div className="mb-1 flex justify-between font-archivo text-[11px] text-white/40">
                    <span>Vertical</span>
                    <span>{imagePositionY}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={imagePositionY}
                    onChange={(e) => setImagePositionY(Number(e.target.value))}
                    className="w-full accent-white"
                  />
                </div>
              </div>
            )}
            <Input
              placeholder={
                type === "magazine"
                  ? "URL de destino (ej. onrepeat.com.co/magazines)"
                  : "URL de Spotify"
              }
              value={ctaUrl}
              onChange={(e) => setCtaUrl(e.target.value)}
              className="border-white/20 bg-white/5 font-archivo text-white"
            />

            <Button
              onClick={sendNewsletter}
              disabled={sending || loadingCount || !subscriberCount}
              className="bg-white font-archivo text-sm uppercase tracking-widest text-black hover:bg-white/90"
            >
              {sending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Enviando...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Enviar a {loadingCount ? "..." : subscriberCount} suscriptor
                  {subscriberCount !== 1 ? "es" : ""}
                </>
              )}
            </Button>
          </div>
        </Card>

        <Card className="border-white/10 bg-zinc-950 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Users className="h-5 w-5 text-white" />
              <h3 className="font-bebas text-2xl tracking-wider text-white">Suscriptores</h3>
            </div>
            <span className="rounded-full bg-white/10 px-3 py-1 font-archivo text-sm text-white">
              {loadingCount ? "..." : subscriberCount} activo{subscriberCount !== 1 ? "s" : ""}
            </span>
          </div>
          <p className="mt-3 font-archivo text-xs text-white/40">
            Personas suscritas desde el popup del sitio que recibirán este correo.
          </p>
        </Card>
      </div>

      {/* Columna derecha: preview en vivo */}
      <div className="lg:sticky lg:top-6 lg:self-start">
        <p className="mb-3 font-archivo text-xs uppercase tracking-[0.2em] text-white/40">
          Así se verá el correo
        </p>
        <EmailPreview
          type={type}
          title={title}
          description={description}
          imageUrl={imageUrl}
          imagePositionX={imagePositionX}
          imagePositionY={imagePositionY}
        />
      </div>
    </div>
  )
}