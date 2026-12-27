import type { Metadata } from 'next'
import { DemoSection } from '../../components/DemoSection'
import { FaqSection } from '../../components/FaqSection'
import { Footer } from '../../components/Footer'
import { Header } from '../../components/Header'
import { Hero } from '../../components/Hero'
import { KenyaSection } from '../../components/KenyaSection'
import { SignUpSection } from '../../components/SignUpSection'
import { kenyaFaqs } from '../../lib/faqs'
import { languageAlternates } from '../../lib/links'

const title = 'Delivery Management Software in Kenya | Rydle'
const description =
  'Manage your own boda boda riders with Rydle. Assign orders, follow riders live and send Kenyan customers a tracking link. They still pay you by M-Pesa or cash.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/kenya', languages: languageAlternates },
  openGraph: {
    type: 'website',
    siteName: 'Rydle',
    locale: 'en_KE',
    url: '/kenya',
    title,
    description,
  },
}

export default function KenyaPage() {
  return (
    <>
      <Header />
      <main>
        <Hero
          lines={['Order in.', 'Boda out.']}
          lead="Delivery management software for Kenyan businesses with their own riders."
        >
          Assign each order to a rider, follow them on the map, and let your customer see when
          they’ll arrive.
        </Hero>
        <DemoSection />
        <KenyaSection />
        <FaqSection questions={kenyaFaqs} />
        <SignUpSection />
      </main>
      <Footer />
    </>
  )
}
