import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { Briefcase, Coffee, Utensils, GraduationCap, ShoppingBag, Hotel } from 'lucide-react'

const CLIENTS = [
  { name: 'Businesses', icon: Briefcase },
  { name: 'Cafes', icon: Coffee },
  { name: 'Restaurants', icon: Utensils },
  { name: 'Schools', icon: GraduationCap },
  { name: 'Shops', icon: ShoppingBag },
  { name: 'Hotels', icon: Hotel },
]

export default function TrustedBy() {
  useScrollAnimation()

  return (
    <section className="bg-[#fafaf8] py-12 md:py-16">
      <div className="max-w-[1000px] mx-auto px-6 lg:px-8">
        <p
          data-animate
          className="font-medium text-sm uppercase tracking-[0.12em] text-[#525252] text-center mb-10 transition-all duration-700 translate-y-3 opacity-0 [&.is-visible]:translate-y-0 [&.is-visible]:opacity-100"
        >
          Trusted by businesses across India
        </p>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {CLIENTS.map((client, i) => {
            const Icon = client.icon
            return (
              <div
                key={client.name}
                data-animate
                className="flex items-center gap-2 text-[#a3a3a3] hover:text-[#0a0a0a] transition-all duration-300 translate-y-3 opacity-0 [&.is-visible]:translate-y-0 [&.is-visible]:opacity-100"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <Icon size={20} strokeWidth={1.5} />
                <span className="font-medium text-sm uppercase tracking-[0.06em]">
                  {client.name}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
