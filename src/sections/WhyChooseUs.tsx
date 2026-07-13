import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import {
  Zap,
  Wallet,
  Smartphone,
  Search,
  Palette,
  Headphones,
} from 'lucide-react'

const FEATURES = [
  {
    icon: Zap,
    title: 'Fast Delivery',
    description: 'Your website ready in 7-10 days. No unnecessary delays.',
  },
  {
    icon: Wallet,
    title: 'Affordable Pricing',
    description: 'Premium quality starting at just Rs. 4,999. No hidden costs.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Friendly',
    description: 'Every website looks perfect on phones, tablets, and desktops.',
  },
  {
    icon: Search,
    title: 'SEO Optimized',
    description: 'Built with search engines in mind to help you rank higher.',
  },
  {
    icon: Palette,
    title: 'Custom Design',
    description: 'Unique designs tailored to your brand and business goals.',
  },
  {
    icon: Headphones,
    title: 'Free Support',
    description: '30 days of free support after your website goes live.',
  },
]

export default function WhyChooseUs() {
  useScrollAnimation()

  return (
    <section id="why-us" className="bg-[#fafaf8] py-20 md:py-[120px]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            data-animate
            className="font-bold text-[clamp(36px,4vw,48px)] text-[#0a0a0a] tracking-[-0.02em] transition-all duration-700 translate-y-6 opacity-0 [&.is-visible]:translate-y-0 [&.is-visible]:opacity-100"
          >
            Why Choose Aryan Web Studio
          </h2>
          <p
            data-animate
            className="font-normal text-lg text-[#525252] mt-4 transition-all duration-700 delay-100 translate-y-6 opacity-0 [&.is-visible]:translate-y-0 [&.is-visible]:opacity-100"
          >
            We combine great design with fast delivery and affordable pricing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                data-animate
                className="py-6 transition-all duration-700 translate-y-8 opacity-0 [&.is-visible]:translate-y-0 [&.is-visible]:opacity-100"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <Icon
                  size={40}
                  strokeWidth={1.5}
                  className="text-[#d4a574]"
                />
                <h3 className="font-semibold text-lg text-[#0a0a0a] mt-5">
                  {feature.title}
                </h3>
                <p className="font-normal text-[15px] text-[#525252] leading-relaxed mt-2">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
