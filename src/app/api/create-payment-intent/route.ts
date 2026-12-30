import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { SERVICE_PACKAGES } from '@/lib/stripe'
import { PAYMENTS_ENABLED } from '@/lib/payments'

export async function POST(req: NextRequest) {
  // Public payments are intentionally paused. The Stripe integration is kept
  // intact below so it can be re-enabled when the commercial offer is ready.
  if (!PAYMENTS_ENABLED) {
    return NextResponse.json(
      { error: 'Public payments are currently disabled' },
      { status: 403 }
    )
  }

  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: '2025-05-28.basil' as Stripe.LatestApiVersion
    })

    const { packageId, email } = await req.json()

    if (!packageId) {
      return NextResponse.json(
        { error: 'Package ID is required' },
        { status: 400 }
      )
    }

    const selectedPackage = SERVICE_PACKAGES.find(p => p.id === packageId)

    if (!selectedPackage) {
      return NextResponse.json(
        { error: 'Invalid package selected' },
        { status: 400 }
      )
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: selectedPackage.price * 100,
      currency: 'usd',
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        packageId: selectedPackage.id,
        packageName: selectedPackage.name,
        email: email || ''
      }
    })

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      amount: selectedPackage.price,
      packageName: selectedPackage.name
    })
  } catch (error) {
    console.error('Payment intent creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create payment intent' },
      { status: 500 }
    )
  }
}
