import type { Metadata } from 'next'
import { BusinessSection } from '../components/BusinessSection'
import { DemoSection } from '../components/DemoSection'
import { FaqSection } from '../components/FaqSection'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { CustomerPanel } from '../components/CustomerPanel'
import { RiderPanel } from '../components/RiderPanel'
import { SignUpSection } from '../components/SignUpSection'
import { StructuredData } from '../components/StructuredData'
import { homeFaqs } from '../lib/faqs'
import { languageAlternates } from '../lib/links'

export const metadata: Metadata = {
  alternates: { canonical: '/', languages: languageAlternates },
}

export default function Home() {
  return (
    <>
      <StructuredData />
      <Header />
      <main>
        <Hero
          lines={['From order', 'to doorstep.']}
          lead="Delivery management software for businesses with their own riders."
        >
          Rydle puts your orders, your riders and your customers on the same delivery, so nobody has
          to call and ask where it is.
        </Hero>
        <DemoSection />
        <BusinessSection />
        <div className="grid lg:grid-cols-[773fr_652fr]">
          <RiderPanel />
          <CustomerPanel />
        </div>
        <FaqSection questions={homeFaqs} />
        <SignUpSection />
      </main>
      <Footer />
    </>
  )
}
