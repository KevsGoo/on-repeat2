import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { getResend } from "@/lib/resend"
import NewsletterEmail from "@/emails/NewsletterEmail"

// Cliente de Supabase con permisos de servicio, solo para uso server-side.
// Necesitas la SUPABASE_SERVICE_ROLE_KEY (no la anon key) para poder LEER
// la tabla subscribers desde el servidor, ya que el RLS solo permite
// insert público, no select público.
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

const FROM_ADDRESS = "On Repeat <noreply@onrepeat.com.co>"
const BATCH_SIZE = 90 // Resend permite hasta 100 destinatarios por request en batch

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      type,
      title,
      description,
      imageUrl,
      ctaUrl,
      imagePositionX,
      imagePositionY,
    } = body

    if (!type || !title || !description || !imageUrl || !ctaUrl) {
      return NextResponse.json(
        { error: "Faltan campos requeridos: type, title, description, imageUrl, ctaUrl" },
        { status: 400 }
      )
    }

    if (type !== "magazine" && type !== "playlist") {
      return NextResponse.json(
        { error: "type debe ser 'magazine' o 'playlist'" },
        { status: 400 }
      )
    }

    // Traer todos los suscriptores activos
    const { data: subscribers, error: fetchError } = await supabaseAdmin
      .from("subscribers")
      .select("email")
      .eq("is_active", true)

    if (fetchError) {
      console.error("Error obteniendo suscriptores:", fetchError)
      return NextResponse.json({ error: "Error obteniendo suscriptores" }, { status: 500 })
    }

    if (!subscribers || subscribers.length === 0) {
      return NextResponse.json({ message: "No hay suscriptores activos", sent: 0 })
    }

    const subject =
      type === "magazine" ? `ON REPEAT - Nueva revista: ${title}` : `🎵 Nueva en la playlist: ${title}`

    // Mandar en lotes para no exceder límites de la API de Resend
    let totalSent = 0
    const errors: string[] = []

    for (let i = 0; i < subscribers.length; i += BATCH_SIZE) {
      const batch = subscribers.slice(i, i + BATCH_SIZE)

      const emails = batch.map((sub) => ({
        from: FROM_ADDRESS,
        to: sub.email,
        subject,
        react: NewsletterEmail({
          type,
          title,
          description,
          imageUrl,
          ctaUrl,
          imagePositionX,
          imagePositionY,
          unsubscribeUrl: `https://onrepeat.com.co/unsubscribe?email=${encodeURIComponent(
            sub.email
          )}`,
        }),
      }))

      const { data, error } = await getResend().batch.send(emails)

      if (error) {
        console.error("Error enviando lote:", error)
        errors.push(error.message)
      } else {
        totalSent += data?.data?.length ?? batch.length
      }
    }

    return NextResponse.json({
      message: "Envío completado",
      totalSubscribers: subscribers.length,
      sent: totalSent,
      errors: errors.length > 0 ? errors : undefined,
    })
  } catch (err) {
    console.error("Error inesperado enviando newsletter:", err)
    return NextResponse.json({ error: "Error inesperado" }, { status: 500 })
  }
}