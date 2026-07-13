import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { Check } from 'lucide-react'

const PLANS = [
  {
    name: 'Starter',
    price: '\u20b94,999',
    note: 'Perfect for small businesses',
    features: [
      '5 Pages',
      'Mobile Friendly',
      'Contact Form',
      'Basic SEO',
      '7 Days Delivery',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Business',
    price: '\u20b99,999',
    note: 'Best for growing businesses',
    features: [
      '10 Pages',
      'Mobile Friendly',
      'Contact Form',
      'Advanced SEO',
      'Social Media Integration',
      'Admin Panel',
      '10 Days Delivery',
    ],
    cta: 'Get Started',
    popular: true,
  },
  {
    name: 'E-Commerce',
    price: '\u20b919,999',
    note: 'For online stores',
    features: [
      'Unlimited Products',
      'Payment Gateway',
      'Cart & Checkout',
      'User Accounts',
      'Admin Dashboard',
      'Full SEO',
      '15 Days Delivery',
    ],
    cta: 'Get Started',
  },
]

export default function Pricing() {
  useScrollAnimation()

  return (
    <section id="pricing" className="bg-[#fafaf8] py-20 md:py-[120px]">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            data-animate
            className="font-bold text-[clamp(36px,4vw,48px)] text-[#0a0a0a] tracking-[-0.02em] transition-all duration-700 translate-y-6 opacity-0 [&.is-visible]:translate-y-0 [&.is-visible]:opacity-100"
          >
            Simple Pricing
          </h2>
          <p
            data-animate
            className="font-normal text-lg text-[#525252] mt-4 transition-all duration-700 delay-100 translate-y-6 opacity-0 [&.is-visible]:translate-y-0 [&.is-visible]:opacity-100"
          >
            No hidden fees. No surprises. Just great websites at honest prices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PLANS.map((plan, i) => (
            <div
              key={plan.name}
              data-animate
              className={`bg-white border p-10 md:p-12 text-center transition-all duration-700 translate-y-10 opacity-0 [&.is-visible]:translate-y-0 [&.is-visible]:opacity-100 ${
                plan.popular
                  ? 'border-[#d4a574] shadow-[0_4px_24px_rgba(0,0,0,0.08)]'
                  : 'border-[#e5e5e0] hover:border-[#d4a574] hover:shadow-[0_4px_24px_rgba(0,0,0,0.06)]'
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {plan.popular && (
                <span className="inline-block font-medium text-xs uppercase tracking-[0.1em] bg-[#d4a574] text-[#0a0a0a] px-4 py-1 mb-6">
                  Most Popular
                </span>
              )}

              <p className="font-semibold text-sm uppercase tracking-[0.1em] text-[#d4a574]">
                {plan.name}
              </p>

              <p className="font-bold text-5xl text-[#0a0a0a] mt-4">
                {plan.price}
              </p>

              <p className="font-normal text-sm text-[#525252] mt-2">
                {plan.note}
              </p>

              <div className="w-full h-px bg-[#e5e5e0] my-8" />

              <ul className="text-left space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 font-normal text-[15px] text-[#525252]"
                  >
                    <Check
                      size={18}
                      className="text-[#d4a574] mt-0.5 flex-shrink-0"
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="block w-full font-medium text-[13px] uppercase tracking-[0.08em] bg-[#0a0a0a] text-[#fafaf8] py-4 mt-8 hover:bg-[#d4a574] hover:text-[#0a0a0a] transition-all duration-300"
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
