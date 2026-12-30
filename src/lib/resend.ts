import { Resend } from "resend"

let client: Resend | null = null

/**
 * Lazily create the Resend client so a missing key doesn't crash the build
 * (or any route that isn't actually sending email).
 */
export function getResend() {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not set")
  }
  if (!client) {
    client = new Resend(apiKey)
  }
  return client
}
