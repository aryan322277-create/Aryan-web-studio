import { useLenis } from '@/hooks/useLenis'
import Navigation from '@/components/Navigation'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import Hero from '@/sections/Hero'
import TrustedBy from '@/sections/TrustedBy'
import Services from '@/sections/Services'
import Portfolio from '@/sections/Portfolio'
import WhyChooseUs from '@/sections/WhyChooseUs'
import Pricing from '@/sections/Pricing'
import Testimonials from '@/sections/Testimonials'
import FAQ from '@/sections/FAQ'
import Contact from '@/sections/Contact'
import Footer from '@/sections/Footer'

export default function App() {
  useLenis()

  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <TrustedBy />
        <Services />
        <Portfolio />
        <WhyChooseUs />
        <Pricing />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
