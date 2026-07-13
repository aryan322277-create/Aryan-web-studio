import { useState } from 'react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { Plus, Minus } from 'lucide-react'

const FAQS = [
  {
    question: 'How long does it take to build a website?',
    answer:
      'Most websites are completed within 7-10 business days. Complex projects like e-commerce stores may take up to 15 days.',
  },
  {
    question: 'Do I need to provide the content?',
    answer:
      'Yes, you provide the text and images you want on your website. We can also help with content suggestions and basic image editing.',
  },
  {
    question: 'Will my website work on mobile phones?',
    answer:
      'Absolutely. Every website we build is fully responsive and looks great on all devices — phones, tablets, and desktops.',
  },
  {
    question: 'Do you provide domain and hosting?',
    answer:
      'We can guide you on purchasing a domain and hosting. We recommend reliable providers and can help with the setup process.',
  },
  {
    question: 'What if I need changes after the website is live?',
    answer:
      'We provide free support for 30 days after delivery. Small changes and fixes are included.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  useScrollAnimation()

  return (
    <section id="faq" className="bg-[#fafaf8] py-20 md:py-[120px]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-12 md:gap-16">
          {/* Left Column */}
          <div className="md:w-[40%]" data-animate>
            <h2 className="font-bold text-[clamp(36px,4vw,48px)] text-[#0a0a0a] tracking-[-0.02em] leading-tight transition-all duration-700 translate-x-[-30px] opacity-0 [&.is-visible]:translate-x-0 [&.is-visible]:opacity-100">
              Frequently Asked Questions
            </h2>
            <p className="font-normal text-lg text-[#525252] mt-6 transition-all duration-700 delay-100 translate-x-[-30px] opacity-0 [&.is-visible]:translate-x-0 [&.is-visible]:opacity-100]">
              Have a different question? Reach out to us directly.
            </p>
            <a
              href="#contact"
              className="inline-block font-medium text-base text-[#d4a574] underline underline-offset-4 mt-6 hover:no-underline transition-all"
            >
              Contact Us
            </a>
          </div>

          {/* Right Column - Accordion */}
          <div className="md:w-[60%]">
            {FAQS.map((faq, i) => {
              const isOpen = openIndex === i
              return (
                <div
                  key={i}
                  data-animate
                  className="border-b border-[#e5e5e0] transition-all duration-500 translate-y-5 opacity-0 [&.is-visible]:translate-y-0 [&.is-visible]:opacity-100"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="w-full flex items-center justify-between py-6 text-left group"
                  >
                    <span className="font-semibold text-lg text-[#0a0a0a] pr-8 group-hover:text-[#d4a574] transition-colors duration-300">
                      {faq.question}
                    </span>
                    <span className="flex-shrink-0 text-[#0a0a0a]">
                      {isOpen ? (
                        <Minus size={20} />
                      ) : (
                        <Plus size={20} />
                      )}
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? 'max-h-48 pb-6' : 'max-h-0'
                    }`}
                  >
                    <p className="font-normal text-base text-[#525252] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
