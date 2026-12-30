"use client";

import { useState } from "react";
import { PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle, XCircle } from "lucide-react";
import { Button } from "glisse";
import { DURATION, EASE_OUT } from "@/lib/motion";

interface PaymentFormProps {
  amount: number;
  packageName: string;
}

export function PaymentForm({ amount, packageName }: PaymentFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const reduceMotion = useReducedMotion();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!stripe || !elements) return;

    setIsProcessing(true);
    setErrorMessage("");

    const { error: submitError } = await elements.submit();
    if (submitError) {
      setErrorMessage(submitError.message || "Ocurrió un error.");
      setIsProcessing(false);
      return;
    }

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
    });

    if (error) {
      setErrorMessage(error.message || "Ocurrió un error durante el pago.");
      setPaymentStatus("error");
      setIsProcessing(false);
    } else if (paymentIntent && paymentIntent.status === "succeeded") {
      setPaymentStatus("success");
      setIsProcessing(false);
    }
  };

  if (paymentStatus === "success") {
    return (
      <motion.div
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATION.fast, ease: EASE_OUT }}
        className="flex flex-col items-center justify-center py-12 text-center"
      >
        <CheckCircle className="h-14 w-14 text-[var(--or-rust)]" aria-hidden="true" />
        <h3 className="or-editorial mt-5 text-[2.4rem] leading-[1.05]">Pago confirmado</h3>
        <p className="or-saans mt-3 text-[0.9rem] leading-[1.6] text-[var(--or-ink)]/70">
          Gracias por tu compra del paquete {packageName}.
        </p>
        <p className="or-saans mt-2 text-[0.8rem] leading-[1.6] text-[var(--or-ink)]/60">
          Te escribimos en menos de 24 horas para empezar.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="rounded-[var(--radius-cards)] border border-[var(--or-gallery-black)]/12 p-5">
        <div className="mb-4 flex items-center justify-between border-b border-[var(--or-line-ink)] pb-3">
          <span className="or-mono text-[12px] leading-[1.4] tracking-[0.36px] text-[var(--or-ink)]/55">
            Paquete
          </span>
          <span className="or-editorial text-[1.5rem] leading-[1.1]">{packageName}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="or-mono text-[12px] leading-[1.4] tracking-[0.36px] text-[var(--or-ink)]/55">
            Total
          </span>
          <span className="or-editorial text-[2rem] leading-[1.05]">${amount}</span>
        </div>
      </div>

      <div className="rounded-[var(--radius-cards)] border border-[var(--or-gallery-black)]/12 bg-[var(--or-card-white)] p-4">
        <PaymentElement options={{ layout: "tabs" }} />
      </div>

      <AnimatePresence>
        {errorMessage && (
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: DURATION.fast, ease: EASE_OUT }}
            className="flex items-center gap-3 rounded-[var(--radius-cards)] border border-[var(--or-rust)]/40 bg-[var(--or-rust)]/10 p-4"
          >
            <XCircle className="h-4 w-4 shrink-0 text-[var(--or-rust)]" aria-hidden="true" />
            <p className="or-saans text-[0.84rem] leading-[1.5] text-[var(--or-ink)]">{errorMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        type="submit"
        variant="filled"
        tint="var(--or-rust)"
        loading={isProcessing}
        disabled={!stripe || !elements}
        className="or-glisse w-full"
      >
        {`Pagar $${amount}`}
      </Button>

      <p className="or-mono text-center text-[12px] leading-[1.2] tracking-[0.36px] text-[var(--or-ink)]/45">
        Pago seguro con Stripe
      </p>
    </form>
  );
}
