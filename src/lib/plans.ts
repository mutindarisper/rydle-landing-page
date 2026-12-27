import { links } from './links'

export type Plan = {
  name: string
  summary: string
  /** Kenyan shillings a month. */
  price: number
  riders: number
  features: string[]
  action: { label: string; href: string }
  recommended?: boolean
}

export const plans: Plan[] = [
  {
    name: 'Starter',
    summary: 'For small businesses managing their own deliveries.',
    price: 2000,
    riders: 10,
    features: ['Order management', 'Rider assignment', 'Live delivery tracking', 'Customer tracking links'],
    action: { label: 'Get started', href: links.signUp },
  },
  {
    name: 'Growth',
    summary: 'For growing businesses with active delivery teams.',
    price: 5000,
    riders: 25,
    features: ['Everything in Starter', 'Delivery reports', 'Priority support'],
    action: { label: 'Get started', href: links.signUp },
    recommended: true,
  },
  {
    name: 'Business',
    summary: 'For businesses running larger delivery teams.',
    price: 10000,
    riders: 100,
    features: ['Everything in Growth', 'Dedicated onboarding'],
    action: {
      label: 'Contact sales',
      href: `mailto:${links.support}?subject=${encodeURIComponent('Rydle Business plan')}`,
    },
  },
]

/** Which plans include each feature, in the order of `plans`. */
export const planComparison: { feature: string; included: [boolean, boolean, boolean] }[] = [
  { feature: 'Order management', included: [true, true, true] },
  { feature: 'Rider assignment', included: [true, true, true] },
  { feature: 'Live delivery tracking', included: [true, true, true] },
  { feature: 'Customer tracking links', included: [true, true, true] },
  { feature: 'Delivery reports', included: [false, true, true] },
  { feature: 'Priority support', included: [false, true, true] },
  { feature: 'Dedicated onboarding', included: [false, false, true] },
]

export function formatPrice(price: number) {
  return `KES ${price.toLocaleString('en-KE')}`
}
