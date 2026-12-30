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
    description: 'Ideal para probar nuestro contenido en video',
    price: 299,
    features: [
      '1 video para TikTok',
      'Edición profesional',
      'Licencia musical incluida',
      '1 ronda de revisiones',
      'Entrega en 5 días'
    ]
  },
  {
    id: 'creator',
    name: 'Creator',
    description: 'La mejor relación para hacer crecer tu presencia',
    price: 799,
    popular: true,
    features: [
      '3 videos para TikTok',
      'Edición profesional',
      'Licencia musical incluida',
      '2 rondas de revisiones',
      'Selección de audio en tendencia',
      'Entrega en 7 días'
    ]
  },
  {
    id: 'brand',
    name: 'Brand',
    description: 'Producción de contenido a escala',
    price: 1999,
    features: [
      '8 videos para TikTok',
      'Edición y efectos premium',
      'Licencia musical incluida',
      'Revisiones ilimitadas',
      'Director creativo dedicado',
      'Soporte prioritario',
      'Entrega en 14 días'
    ]
  }
] as const

export type ServicePackage = typeof SERVICE_PACKAGES[number]
