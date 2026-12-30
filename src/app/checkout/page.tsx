"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Elements } from "@stripe/react-stripe-js";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { Button } from "glisse";
import { getStripe, SERVICE_PACKAGES } from "@/lib/stripe";
import { PAYMENTS_ENABLED } from "@/lib/payments";
import { PaymentForm } from "@/components/payment-form";
import { DURATION, EASE_OUT } from "@/lib/motion";
import BrandNav from "@/components/brand/BrandNav";
import BrandFooter from "@/components/brand/BrandFooter";
import { SkipLink } from "@/components/brand/SkipLink";
import { ContactForm } from "@/components/contact-form";

const stripePromise =
  PAYMENTS_ENABLED && process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
    ? getStripe()
    : null;

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const packageId = searchParams.get("package");

  const [clientSecret, setClientSecret] = useState("");
  const [amount, setAmount] = useState(0);
  const [packageName, setPackageName] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isContactOpen, setIsContactOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const selectedPackage = SERVICE_PACKAGES.find((pkg) => pkg.id === packageId);

  useEffect(() => {
    if (!PAYMENTS_ENABLED) {
      setIsLoading(false);
      return;
    }

    if (!packageId || !selectedPackage) {
      setIsLoading(false);
      setError("El paquete seleccionado no es válido.");
      return;
    }

    const createPaymentIntent = async () => {
      try {
        const response = await fetch("/api/create-payment-intent", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ packageId }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "No pudimos iniciar el pago.");
        }

        setClientSecret(data.clientSecret);
        setAmount(data.amount);
        setPackageName(data.packageName);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Ocurrió un error.");
      } finally {
        setIsLoading(false);
      }
    };

    createPaymentIntent();
  }, [packageId, selectedPackage]);

  return (
    <div className="onrepeat min-h-screen bg-[var(--or-paper-cream)] text-[var(--or-ink)]">
      <SkipLink />
      <BrandNav />

      <main id="main">
        {!PAYMENTS_ENABLED ? (
          <section className="or-wrap flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
            <p className="or-mono text-[12px] leading-[1.2] tracking-[0.36px] text-[var(--or-ink)]/70">
              On Repeat · Producción
            </p>
            <h1 className="or-editorial mt-3 text-[clamp(2.4rem,6vw,4.4rem)] leading-[1.02]">
              Hablemos de tu proyecto
            </h1>
            <p className="mt-3 max-w-md text-[0.9rem] leading-relaxed text-[var(--or-ink)]/70">
              Por ahora no recibimos pagos en línea. Estamos preparando nuestra oferta de
              producción; mientras tanto, cuéntanos qué necesitas y lo pensamos contigo.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Button
                variant="filled"
                tint="var(--or-rust)"
                className="or-glisse"
                onClick={() => setIsContactOpen(true)}
              >
                Contáctanos
              </Button>
              <Link
                href="/pricing"
                className="or-link-arrow text-[var(--or-ink)] transition-colors hover:text-[var(--or-rust)]"
              >
                Volver a producción
              </Link>
            </div>
            <a
              href="mailto:onrepeattco@gmail.com"
              className="or-mono mt-5 inline-flex min-h-11 items-center text-[12px] leading-[1.4] tracking-[0.36px] text-[var(--or-ink)]/60 hover:text-[var(--or-rust)]"
            >
              onrepeattco@gmail.com
            </a>
          </section>
        ) : isLoading ? (
          <div className="flex min-h-[60vh] items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-[var(--or-ink)]/70" aria-label="Cargando" />
          </div>
        ) : error || !selectedPackage ? (
          <div className="or-wrap flex min-h-[60vh] flex-col items-center justify-center text-center">
            <p className="or-editorial text-[clamp(2.4rem,6vw,4.4rem)] leading-[1.02]">
              Algo salió mal
            </p>
            <p className="mt-3 max-w-md text-[0.9rem] text-[var(--or-ink)]/70">
              {error || "No encontramos el paquete."}
            </p>
            <Button
              variant="filled"
              tint="var(--or-rust)"
              className="or-glisse mt-6"
              onClick={() => router.push("/pricing")}
            >
              Volver a producción
            </Button>
          </div>
        ) : (
          <div className="mx-auto max-w-xl px-[var(--or-gutter)] pb-20 pt-10 md:pt-14">
            <Link
              href="/pricing"
              className="mb-8 inline-flex min-h-11 items-center gap-2 or-mono text-[12px] leading-[1.4] tracking-[0.36px] text-[var(--or-ink)]/70 transition-colors hover:text-[var(--or-rust)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Volver a producción
            </Link>

            <motion.div
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION.base, ease: EASE_OUT }}
            >
              <p className="or-mono text-[12px] leading-[1.2] tracking-[0.36px] text-[var(--or-ink)]/70">
                On Repeat · Producción
              </p>
              <h1 className="or-editorial mt-2 text-[clamp(2.6rem,8vw,4.2rem)] leading-[1.02]">
                Checkout
              </h1>
              <p className="mb-8 mt-2 text-[0.9rem] text-[var(--or-ink)]/70">
                Completa el pago para empezar tu proyecto.
              </p>

              {clientSecret ? (
                <Elements
                  stripe={stripePromise}
                  options={{
                    clientSecret,
                    locale: "es",
                    appearance: {
                      theme: "flat",
                      variables: {
                        colorPrimary: "#9f4651",
                        colorBackground: "#f4efe5",
                        colorText: "#29252b",
                        colorDanger: "#9f4651",
                        borderRadius: "0px",
                      },
                    },
                  }}
                >
                  <PaymentForm amount={amount} packageName={packageName} />
                </Elements>
              ) : (
                <div className="flex items-center justify-center py-12">
                  <Loader2
                    className="h-8 w-8 animate-spin text-[var(--or-ink)]/70"
                    aria-label="Cargando pago"
                  />
                </div>
              )}

              <p className="mt-6 text-[0.7rem] leading-relaxed text-[var(--or-ink)]/70">
                ¿Dudas antes de pagar?{" "}
                <button
                  type="button"
                  onClick={() => setIsContactOpen(true)}
                  className="border-b border-[var(--or-gallery-black)] text-[var(--or-ink)] transition-colors hover:text-[var(--or-rust)]"
                >
                  Escríbenos
                </button>
                .
              </p>
            </motion.div>
          </div>
        )}
      </main>

      <BrandFooter />
      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="onrepeat flex min-h-screen items-center justify-center bg-[var(--or-paper-cream)]">
          <Loader2 className="h-8 w-8 animate-spin text-[var(--or-ink)]/70" aria-label="Cargando" />
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
