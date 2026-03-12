import { loadStripe } from '@stripe/stripe-js'

const stripePublishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY

export const getStripe = () => {
  if (!stripePublishableKey) {
    throw new Error('Stripe publishable key not found')
  }
  return loadStripe(stripePublishableKey)
}

export const SERVICE_PACKAGES = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'Perfect for trying out our video content',
    price: 299,
    features: [
      '1 TikTok video',
      'Professional editing',
      'Music licensing included',
      '1 revision round',
      '5-day delivery'
    ]
  },
  {
    id: 'creator',
    name: 'Creator',
    description: 'Best value for growing your presence',
    price: 799,
    popular: true,
    features: [
      '3 TikTok videos',
      'Professional editing',
      'Music licensing included',
      '2 revision rounds',
      'Trending audio selection',
      '7-day delivery'
    ]
  },
  {
    id: 'brand',
    name: 'Brand',
    description: 'Full-scale content production',
    price: 1999,
    features: [
      '8 TikTok videos',
      'Premium editing & effects',
      'Music licensing included',
      'Unlimited revisions',
      'Dedicated creative director',
      'Priority support',
      '14-day delivery'
    ]
  }
] as const

export type ServicePackage = typeof SERVICE_PACKAGES[number]
