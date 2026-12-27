import { BusinessSection } from '../components/BusinessSection'
import { DemoSection } from '../components/DemoSection'
import { FaqSection } from '../components/FaqSection'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { CustomerPanel } from '../components/CustomerPanel'
import { RiderPanel } from '../components/RiderPanel'
import { SignUpSection } from '../components/SignUpSection'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <DemoSection />
        <BusinessSection />
        <div className="grid lg:grid-cols-[773fr_652fr]">
          <RiderPanel />
          <CustomerPanel />
        </div>
        <FaqSection />
        <SignUpSection />
      </main>
      <Footer />
    </>
  )
}
