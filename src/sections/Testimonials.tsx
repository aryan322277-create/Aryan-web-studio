import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { Quote } from 'lucide-react'

const TESTIMONIALS = [
  {
    quote:
      'Aryan Web Studio built an amazing website for my restaurant. The design is beautiful and I\'ve already received more online orders.',
    name: 'Rajesh Kumar',
    business: 'Spice Garden Restaurant',
  },
  {
    quote:
      'Professional work, fast delivery, and great communication. My portfolio website looks exactly how I imagined it.',
    name: 'Priya Sharma',
    business: 'Freance Designer',
  },
  {
    quote:
      'Best investment for my business. The e-commerce store they built has increased my sales by 40% in just two months.',
    name: 'Amit Patel',
    business: 'Fashion Store Owner',
  },
]

export default function Testimonials() {
  useScrollAnimation()

  return (
    <section id="testimonials" className="bg-[#0a0a0a] py-20 md:py-[120px]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            data-animate
            className="font-bold text-[clamp(36px,4vw,48px)] text-[#fafaf8] tracking-[-0.02em] transition-all duration-700 translate-y-6 opacity-0 [&.is-visible]:translate-y-0 [&.is-visible]:opacity-100"
          >
            What Our Clients Say
          </h2>
          <p
            data-animate
            className="font-normal text-lg text-[rgba(250,250,248,0.6)] mt-4 transition-all duration-700 delay-100 translate-y-6 opacity-0 [&.is-visible]:translate-y-0 [&.is-visible]:opacity-100"
          >
            Real feedback from real clients across India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.name}
              data-animate
              className="bg-[#1a1a1a] p-8 md:p-10 transition-all duration-700 translate-y-10 opacity-0 [&.is-visible]:translate-y-0 [&.is-visible]:opacity-100"
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <Quote
                size={32}
                className="text-[#d4a574] opacity-30 mb-6"
              />
              <p className="font-normal text-lg text-[rgba(250,250,248,0.85)] leading-relaxed italic">
                "{t.quote}"
              </p>
              <p className="font-semibold text-base text-[#fafaf8] mt-6">
                {t.name}
              </p>
              <p className="font-normal text-sm text-[#d4a574] mt-1">
                {t.business}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
