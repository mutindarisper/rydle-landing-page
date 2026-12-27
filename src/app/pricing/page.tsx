import type { Metadata } from 'next'
import { FaqSection } from '../../components/FaqSection'
import { Footer } from '../../components/Footer'
import { Header } from '../../components/Header'
import { PlanComparison } from '../../components/PlanComparison'
import { PricingPlans } from '../../components/PricingPlans'
import { SignUpSection } from '../../components/SignUpSection'
import { pricingFaqs } from '../../lib/faqs'
import { formatPrice, plans } from '../../lib/plans'

const title = 'Pricing: Delivery Management Software | Rydle'
const description = `Rydle plans start at ${formatPrice(plans[0].price)} a month for up to ${plans[0].riders} riders. Assign orders, follow riders live and send customers a tracking link. No long-term contracts.`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/pricing' },
  openGraph: {
    type: 'website',
    siteName: 'Rydle',
    url: '/pricing',
    title,
    description,
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: 'Rydle: From order to doorstep' }],
  },
}

export default function PricingPage() {
  return (
    <>
      <Header />
      <main>
        <PricingPlans />
        <PlanComparison />
        <FaqSection questions={pricingFaqs} />
        <SignUpSection />
      </main>
      <Footer />
    </>
  )
}
