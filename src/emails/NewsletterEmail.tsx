import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components"

const LOGO_URL =
  "https://vpnkulspeflxrjsmicqd.supabase.co/storage/v1/object/public/logos/icon-512%20(2).png"

interface NewsletterEmailProps {
  type: "magazine" | "playlist"
  title: string
  description: string
  imageUrl: string
  ctaUrl: string
  unsubscribeUrl: string
  imagePositionX?: number
  imagePositionY?: number
}

export default function NewsletterEmail({
  type,
  title,
  description,
  imageUrl,
  ctaUrl,
  unsubscribeUrl,
  imagePositionX = 50,
  imagePositionY = 50,
}: NewsletterEmailProps) {
  const eyebrow = type === "magazine" ? "Nueva Revista" : "Nueva Playlist"
  const ctaLabel = type === "magazine" ? "Ver revista" : "Escuchar en Spotify"
  const previewText =
    type === "magazine"
      ? `Ya está disponible: ${title}`
      : `Nueva música en la playlist: ${title}`

  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={main}>
        <Container style={container} bgcolor="#0a0a0a">
          <Section style={header} bgcolor="#0a0a0a">
            <Img src={LOGO_URL} alt="On Repeat" width="120" style={logo} />
          </Section>

          <Section style={imageSection} bgcolor="#0a0a0a">
            <Img
              src={imageUrl}
              alt={title}
              width="600"
              style={{ ...heroImage, objectPosition: `${imagePositionX}% ${imagePositionY}%` }}
            />
          </Section>

          <Section style={contentSection} bgcolor="#0a0a0a">
            <Text style={eyebrowText}>{eyebrow}</Text>
            <Heading style={titleText}>{title}</Heading>
            <Text style={descriptionText}>{description}</Text>

            <Section style={buttonWrapper}>
              <Button href={ctaUrl} style={button}>
                {ctaLabel}
              </Button>
            </Section>
          </Section>

          <Hr style={divider} />

          <Section style={footer} bgcolor="#0a0a0a">
            <Text style={footerText}>
              Recibes este correo porque te suscribiste en www.onrepeat.com.co
            </Text>
            <Link href={unsubscribeUrl} style={footerLink}>
              Darme de baja
            </Link>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

NewsletterEmail.PreviewProps = {
  type: "magazine",
  title: "Edición #12 — Verano Urbano",
  description:
    "La nueva edición ya está aquí, con lo mejor del género urbano colombiano, entrevistas exclusivas y los artistas que están rompiendo todo este mes.",
  imageUrl:
    "https://vpnkulspeflxrjsmicqd.supabase.co/storage/v1/object/public/logos/IMG_3132.jpg",
  ctaUrl: "https://onrepeat.com.co/magazines",
  unsubscribeUrl: "https://onrepeat.com.co/unsubscribe?email=ejemplo@gmail.com",
} satisfies NewsletterEmailProps

// ---------- estilos ----------

const main = {
  backgroundColor: "#000000",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
}

const container = {
  margin: "0 auto",
  maxWidth: "600px",
  backgroundColor: "#0a0a0a",
}

const header = {
  padding: "32px 32px 16px",
  backgroundColor: "#0a0a0a",
}

const logo = {
  display: "block" as const,
}

const imageSection = {
  padding: "0",
  backgroundColor: "#0a0a0a",
}

const heroImage = {
  width: "100%",
  height: "auto",
  display: "block",
  objectFit: "cover" as const,
}

const contentSection = {
  padding: "32px 32px 8px",
  backgroundColor: "#0a0a0a",
}

const eyebrowText = {
  color: "#999999",
  fontSize: "12px",
  fontWeight: "700",
  letterSpacing: "2px",
  textTransform: "uppercase" as const,
  margin: "0 0 12px",
}

const titleText = {
  color: "#ffffff",
  fontSize: "32px",
  fontWeight: "800",
  lineHeight: "1.15",
  margin: "0 0 16px",
}

const descriptionText = {
  color: "#bbbbbb",
  fontSize: "15px",
  lineHeight: "1.6",
  margin: "0 0 28px",
}

const buttonWrapper = {
  margin: "0 0 8px",
}

const button = {
  backgroundColor: "#ffffff",
  borderRadius: "10px",
  color: "#000000",
  fontSize: "14px",
  fontWeight: "700",
  letterSpacing: "0.5px",
  textTransform: "uppercase" as const,
  textDecoration: "none",
  textAlign: "center" as const,
  display: "block",
  padding: "16px 24px",
}

const divider = {
  borderColor: "#222222",
  margin: "24px 32px",
}

const footer = {
  padding: "0 32px 32px",
  textAlign: "center" as const,
  backgroundColor: "#0a0a0a",
}

const footerText = {
  color: "#666666",
  fontSize: "12px",
  lineHeight: "1.5",
  margin: "0 0 8px",
}

const footerLink = {
  color: "#999999",
  fontSize: "12px",
  textDecoration: "underline",
}