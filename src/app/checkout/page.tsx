"use client"

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Elements } from '@stripe/react-stripe-js'
import { motion } from 'framer-motion'
import { ArrowLeft, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { getStripe, SERVICE_PACKAGES } from '@/lib/stripe'
import { PaymentForm } from '@/components/payment-form'
import { Navigation } from '@/components/navigation'
import { ContactForm } from '@/components/contact-form'

const stripePromise = getStripe()

function CheckoutContent() {
  const searchParams = useSearchParams()
  const packageId = searchParams.get('package')
  
  const [clientSecret, setClientSecret] = useState<string>('')
  const [amount, setAmount] = useState<number>(0)
  const [packageName, setPackageName] = useState<string>('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string>('')
  const [isContactOpen, setIsContactOpen] = useState(false)

  const selectedPackage = SERVICE_PACKAGES.find(p => p.id === packageId)

  useEffect(() => {
    if (!packageId || !selectedPackage) {
      setIsLoading(false)
      setError('Invalid package selected')
      return
    }

    const createPaymentIntent = async () => {
      try {
        const response = await fetch('/api/create-payment-intent', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ packageId })
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || 'Failed to create payment intent')
        }

        setClientSecret(data.clientSecret)
        setAmount(data.amount)
        setPackageName(data.packageName)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
      } finally {
        setIsLoading(false)
      }
    }

    createPaymentIntent()
  }, [packageId, selectedPackage])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Navigation onContactClick={() => setIsContactOpen(true)} />
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-white/60" />
        </div>
        <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      </div>
    )
  }

  if (error || !selectedPackage) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Navigation onContactClick={() => setIsContactOpen(true)} />
        <div className="flex min-h-[60vh] flex-col items-center justify-center px-6">
          <h2 className="mb-4 font-bebas text-4xl">Something went wrong</h2>
          <p className="mb-8 font-archivo text-white/60">{error || 'Package not found'}</p>
          <Link
            href="/pricing"
            className="rounded-full border border-white/20 px-8 py-3 font-archivo text-sm uppercase tracking-widest transition-all hover:border-white/40 hover:bg-white/5"
          >
            Back to Pricing
          </Link>
        </div>
        <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation onContactClick={() => setIsContactOpen(true)} />
      
      <div className="mx-auto max-w-xl px-6 pt-32 pb-20">
        <Link
          href="/pricing"
          className="mb-8 inline-flex items-center gap-2 font-archivo text-sm text-white/60 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Pricing
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="mb-2 font-bebas text-5xl md:text-6xl">Checkout</h1>
          <p className="mb-10 font-archivo text-white/60">
            Complete your purchase to get started
          </p>

          {clientSecret ? (
            <Elements
              stripe={stripePromise}
              options={{
                clientSecret,
                appearance: {
                  theme: 'night',
                  variables: {
                    colorPrimary: '#ffffff',
                    colorBackground: '#000000',
                    colorText: '#ffffff',
                    fontFamily: 'Archivo, sans-serif',
                    borderRadius: '8px'
                  }
                }
              }}
            >
              <PaymentForm amount={amount} packageName={packageName} />
            </Elements>
          ) : (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-white/60" />
            </div>
          )}
        </motion.div>
      </div>
      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-white/60" />
      </div>
    }>
      <CheckoutContent />
    </Suspense>
  )
}
