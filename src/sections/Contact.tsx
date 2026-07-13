import { useState } from 'react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    business: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  useScrollAnimation()

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
    setFormData({ name: '', email: '', phone: '', business: '', message: '' })
  }

  return (
    <section id="contact" className="bg-[#1a1a2e] py-20 md:py-[120px]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-12 md:gap-16">
          {/* Left Column */}
          <div className="md:w-1/2" data-animate>
            <h2 className="font-bold text-[clamp(36px,4vw,48px)] text-[#fafaf8] tracking-[-0.02em] leading-tight transition-all duration-700 translate-x-[-30px] opacity-0 [&.is-visible]:translate-x-0 [&.is-visible]:opacity-100">
              Let's Build Your Website
            </h2>
            <p className="font-normal text-lg text-[rgba(250,250,248,0.7)] leading-relaxed mt-6 max-w-[440px] transition-all duration-700 delay-100 translate-x-[-30px] opacity-0 [&.is-visible]:translate-x-0 [&.is-visible]:opacity-100]">
              Ready to take your business online? Get in touch and we'll get
              started right away.
            </p>
            <p className="font-medium text-xl text-[#d4a574] mt-8 transition-all duration-700 delay-200 translate-x-[-30px] opacity-0 [&.is-visible]:translate-x-0 [&.is-visible]:opacity-100]">
              Call or WhatsApp:{' '}
              <a href="tel:8881035676" className="hover:underline">
                8881035676
              </a>
            </p>

            <a
              href="https://wa.me/918881035676"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-semibold text-sm uppercase tracking-[0.08em] bg-[#25D366] text-white px-10 py-4 mt-6 hover:bg-[#128C7E] transition-all duration-300"
            >
              Message on WhatsApp
            </a>
          </div>

          {/* Right Column - Form */}
          <div
            className="md:w-1/2 transition-all duration-700 translate-x-[30px] opacity-0 [&.is-visible]:translate-x-0 [&.is-visible]:opacity-100"
            data-animate
          >
            {submitted ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <p className="font-semibold text-2xl text-[#fafaf8] mb-2">
                    Thank you!
                  </p>
                  <p className="font-normal text-base text-[rgba(250,250,248,0.7)]">
                    We'll get back to you within 24 hours.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b border-[rgba(250,250,248,0.3)] text-[#fafaf8] py-4 font-normal text-base placeholder:text-[rgba(250,250,248,0.4)] focus:border-[#d4a574] focus:outline-none transition-colors duration-300"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b border-[rgba(250,250,248,0.3)] text-[#fafaf8] py-4 font-normal text-base placeholder:text-[rgba(250,250,248,0.4)] focus:border-[#d4a574] focus:outline-none transition-colors duration-300"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b border-[rgba(250,250,248,0.3)] text-[#fafaf8] py-4 font-normal text-base placeholder:text-[rgba(250,250,248,0.4)] focus:border-[#d4a574] focus:outline-none transition-colors duration-300"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    name="business"
                    placeholder="Business Name"
                    value={formData.business}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-[rgba(250,250,248,0.3)] text-[#fafaf8] py-4 font-normal text-base placeholder:text-[rgba(250,250,248,0.4)] focus:border-[#d4a574] focus:outline-none transition-colors duration-300"
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    placeholder="Tell us about your project..."
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full bg-transparent border-b border-[rgba(250,250,248,0.3)] text-[#fafaf8] py-4 font-normal text-base placeholder:text-[rgba(250,250,248,0.4)] focus:border-[#d4a574] focus:outline-none transition-colors duration-300 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="font-semibold text-sm uppercase tracking-[0.08em] bg-[#d4a574] text-[#1a1a2e] px-12 py-4 hover:bg-[#fafaf8] transition-all duration-300 mt-4"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
