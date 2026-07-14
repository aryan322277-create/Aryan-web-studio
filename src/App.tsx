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
      <WhatsAppFloat /><a
  href="https://wa.me/918881035676?text=Hi%20Aryan%20Web%20Studio,%20I%20want%20a%20website."
  target="_blank"
  rel="noopener noreferrer"
  style={{
    position: "fixed",
    bottom: "20px",
    right: "20px",
    background: "#25D366",
    color: "#fff",
    padding: "15px 18px",
    borderRadius: "50px",
    textDecoration: "none",
    fontWeight: "bold",
    zIndex: 9999
  }}
>
  💬 WhatsApp
</a>
    </>
  )
}
