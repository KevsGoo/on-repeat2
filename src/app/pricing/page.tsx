"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { ContactForm } from '@/components/contact-form'
import { SERVICE_PACKAGES } from '@/lib/stripe'

export default function PricingPage() {
  const [isContactOpen, setIsContactOpen] = useState(false)

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation onContactClick={() => setIsContactOpen(true)} />
      
      <div className="mx-auto max-w-6xl px-6 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <h1 className="mb-6 font-bebas text-8xl tracking-tighter md:text-9xl">
            PRICING
          </h1>
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-white/20"></span>
            <p className="font-archivo text-xs uppercase tracking-[0.5em] text-white/40">
              CONTENT PACKAGES
            </p>
            <span className="h-px w-12 bg-white/20"></span>
          </div>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {SERVICE_PACKAGES.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className={`relative flex flex-col rounded-2xl border p-8 transition-all duration-300 hover:border-white/40 ${
                'popular' in pkg && pkg.popular
                  ? 'border-white/60 bg-white/5'
                  : 'border-white/10 bg-white/[0.02]'
              }`}
            >
              {'popular' in pkg && pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-white px-4 py-1 font-archivo text-xs uppercase tracking-widest text-black">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-8">
                <h3 className="mb-2 font-bebas text-4xl tracking-tight">{pkg.name}</h3>
                <p className="font-archivo text-sm text-white/50">{pkg.description}</p>
              </div>

              <div className="mb-8">
                <span className="font-bebas text-6xl">${pkg.price}</span>
                <span className="font-archivo text-sm text-white/40"> / package</span>
              </div>

              <ul className="mb-8 flex-1 space-y-4">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-white/60" />
                    <span className="font-archivo text-sm text-white/70">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/checkout?package=${pkg.id}`}
                className={`block w-full rounded-full py-4 text-center font-archivo text-sm uppercase tracking-widest transition-all duration-300 ${
                  'popular' in pkg && pkg.popular
                    ? 'bg-white text-black hover:bg-white/90'
                    : 'border border-white/20 hover:border-white/40 hover:bg-white/5'
                }`}
              >
                Get Started
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center font-archivo text-sm text-white/40"
        >
          Need a custom package?{' '}
          <button
            onClick={() => setIsContactOpen(true)}
            className="text-white/70 underline underline-offset-4 transition-colors hover:text-white"
          >
            Contact us
          </button>
        </motion.p>
      </div>
      
      <Footer onContactClick={() => setIsContactOpen(true)} />
      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  )
}
