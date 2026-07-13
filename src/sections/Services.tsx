import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import {
  Building2,
  User,
  ShoppingCart,
  Utensils,
  GraduationCap,
  FileText,
} from 'lucide-react'

const SERVICES = [
  {
    title: 'Business Website',
    description:
      'Professional websites that establish credibility and attract customers to your business.',
    icon: Building2,
  },
  {
    title: 'Portfolio Website',
    description:
      'Showcase your work beautifully. Perfect for designers, photographers, and creatives.',
    icon: User,
  },
  {
    title: 'E-Commerce Store',
    description:
      'Sell products online with a fully functional store, payment gateway, and inventory management.',
    icon: ShoppingCart,
  },
  {
    title: 'Restaurant Website',
    description:
      'Attract more diners with menus, online reservations, and food photography.',
    icon: Utensils,
  },
  {
    title: 'School/College Website',
    description:
      'Informative websites for educational institutions with admission info and updates.',
    icon: GraduationCap,
  },
  {
    title: 'Landing Page',
    description:
      'High-converting single-page designs focused on one goal — leads, sales, or signups.',
    icon: FileText,
  },
]

export default function Services() {
  useScrollAnimation()

  return (
    <section id="services" className="bg-[#fafaf8] py-20 md:py-[120px]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-12 md:gap-16">
          {/* Left Column - Sticky */}
          <div
            className="md:w-[35%] md:sticky md:top-[120px] md:self-start"
            data-animate
          >
            <h2 className="font-bold text-[clamp(36px,4vw,48px)] text-[#0a0a0a] tracking-[-0.02em] leading-tight transition-all duration-700 translate-x-[-30px] opacity-0 [&.is-visible]:translate-x-0 [&.is-visible]:opacity-100">
              What We Build
            </h2>
            <p className="font-normal text-lg text-[#525252] leading-relaxed mt-6 transition-all duration-700 delay-100 translate-x-[-30px] opacity-0 [&.is-visible]:translate-x-0 [&.is-visible]:opacity-100">
              From business websites to e-commerce stores, we craft digital
              experiences that help you grow.
            </p>
          </div>

          {/* Right Column - Service Cards */}
          <div className="md:w-[65%] grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SERVICES.map((service, i) => {
              const Icon = service.icon
              return (
                <div
                  key={service.title}
                  data-animate
                  className="bg-white border border-[#e5e5e0] p-8 md:p-10 hover:border-[#d4a574] hover:shadow-[0_4px_24px_rgba(0,0,0,0.06)] transition-all duration-300 translate-y-10 opacity-0 [&.is-visible]:translate-y-0 [&.is-visible]:opacity-100"
                  style={{ transitionDelay: `${i * 120}ms` }}
                >
                  <Icon
                    size={28}
                    strokeWidth={1.5}
                    className="text-[#d4a574] mb-5"
                  />
                  <h3 className="font-semibold text-xl text-[#0a0a0a]">
                    {service.title}
                  </h3>
                  <p className="font-normal text-[15px] text-[#525252] leading-relaxed mt-3">
                    {service.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
