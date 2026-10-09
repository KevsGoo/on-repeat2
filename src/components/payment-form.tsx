"use client"

import { useState } from 'react'
import { PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, Loader2 } from 'lucide-react'

interface PaymentFormProps {
  amount: number
  packageName: string
}

export function PaymentForm({ amount, packageName }: PaymentFormProps) {
  const stripe = useStripe()
  const elements = useElements()
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState<string>('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!stripe || !elements) {
      return
    }

    setIsProcessing(true)
    setErrorMessage('')

    const { error: submitError } = await elements.submit()
    if (submitError) {
      setErrorMessage(submitError.message || 'An error occurred')
      setIsProcessing(false)
      return
    }

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: 'if_required'
    })

    if (error) {
      setErrorMessage(error.message || 'An error occurred during payment')
      setPaymentStatus('error')
      setIsProcessing(false)
    } else if (paymentIntent && paymentIntent.status === 'succeeded') {
      setPaymentStatus('success')
      setIsProcessing(false)
    }
  }

  if (paymentStatus === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-12 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.15, duration: 0.6, ease: 'easeOut' }}
        >
          <CheckCircle className="h-20 w-20 text-green-400" />
        </motion.div>
        <h3 className="mt-6 font-bebas text-4xl">Payment Successful!</h3>
        <p className="mt-3 font-archivo text-white/60">
          Thank you for your purchase of the {packageName} package.
        </p>
        <p className="mt-2 font-archivo text-sm text-white/40">
          We&apos;ll be in touch within 24 hours to get started.
        </p>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-xl border border-white/10 bg-white/5 p-6">
        <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
          <span className="font-archivo text-sm text-white/60">Package</span>
          <span className="font-bebas text-xl">{packageName}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-archivo text-sm text-white/60">Total</span>
          <span className="font-bebas text-3xl">${amount}</span>
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-white p-6">
        <PaymentElement
          options={{
            layout: 'tabs'
          }}
        />
      </div>

      <AnimatePresence>
        {errorMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-3 rounded-lg border border-red-500/20 bg-red-500/10 p-4"
          >
            <XCircle className="h-5 w-5 shrink-0 text-red-400" />
            <p className="font-archivo text-sm text-red-300">{errorMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={!stripe || !elements || isProcessing}
        className="w-full rounded-full bg-white py-4 font-archivo text-sm uppercase tracking-widest text-black transition-all duration-300 hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isProcessing ? (
          <span className="flex items-center justify-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            Processing...
          </span>
        ) : (
          `Pay $${amount}`
        )}
      </button>

      <p className="text-center font-archivo text-xs text-white/40">
        Secure payment powered by Stripe
      </p>
    </form>
  )
}
