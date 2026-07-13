import DotGridCanvas from '@/components/DotGridCanvas'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex flex-col md:flex-row overflow-hidden"
    >
      {/* Dot Grid Canvas - covers full viewport */}
      <DotGridCanvas />

      {/* Left Side - Dark Background with Text */}
      <div className="relative z-10 w-full md:w-[40%] min-h-[60vh] md:min-h-full bg-[#1a1a2e] flex flex-col items-center justify-center px-8 py-20">
        <p className="animate-fade-up-delay-1 font-medium text-[13px] uppercase tracking-[0.12em] text-[#d4a574] mb-6">
          Premium Web Development
        </p>

        <h1
          className="animate-fade-up-delay-2 font-bold text-[clamp(36px,5vw,64px)] uppercase tracking-[0.04em] text-[#fafaf8] text-center leading-[1.1]"
        >
          Aryan Web Studio
        </h1>

        <p className="animate-fade-up-delay-3 font-normal text-lg text-[rgba(250,250,248,0.7)] max-w-[360px] text-center mt-6 leading-relaxed">
          Beautiful, fast, mobile-friendly websites for your business. Starting
          at just &#8377;4,999.
        </p>

        <div className="animate-fade-up-delay-4 mt-8 flex flex-col items-center gap-4">
          <a
            href="#contact"
            className="font-semibold text-sm uppercase tracking-[0.08em] bg-[#d4a574] text-[#1a1a2e] px-10 py-4 hover:bg-[#fafaf8] hover:text-[#1a1a2e] transition-all duration-300"
          >
            Order Your Website
          </a>

          <a
            href="https://wa.me/918881035676"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-sm uppercase tracking-[0.08em] border border-[rgba(250,250,248,0.3)] text-[#fafaf8] px-10 py-4 hover:bg-[#fafaf8] hover:text-[#1a1a2e] transition-all duration-300"
          >
            WhatsApp Now
          </a>
        </div>

        <p className="animate-fade-delay-5 font-normal text-sm text-[rgba(250,250,248,0.5)] mt-6">
          Call or WhatsApp: 8881035676
        </p>
      </div>

      {/* Right Side - Light Background with Dot Pattern */}
      <div className="relative z-10 w-full md:w-[60%] min-h-[40vh] md:min-h-full bg-[#fafaf8] hidden md:block" />
    </section>
  )
}
