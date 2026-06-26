import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { SERVICE_PACKAGES } from '@/lib/stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-05-28.basil' as Stripe.LatestApiVersion
})

export async function POST(req: NextRequest) {
  try {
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
