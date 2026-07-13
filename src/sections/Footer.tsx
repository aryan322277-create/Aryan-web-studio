export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] pt-16 pb-8">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1 - Brand */}
          <div>
            <p className="font-bold text-lg uppercase tracking-[0.1em] text-[#fafaf8]">
              Aryan Web Studio
            </p>
            <p className="font-normal text-sm text-[rgba(250,250,248,0.5)] mt-3 leading-relaxed">
              Beautiful websites for businesses across India.
            </p>
          </div>

          {/* Column 2 - Services */}
          <div>
            <p className="font-semibold text-sm uppercase tracking-[0.08em] text-[#fafaf8] mb-4">
              Services
            </p>
            <ul className="space-y-2">
              {[
                'Business Website',
                'E-Commerce',
                'Portfolio',
                'Restaurant',
                'Landing Page',
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#services"
                    className="font-normal text-sm text-[rgba(250,250,248,0.5)] hover:text-[#fafaf8] transition-colors duration-300 leading-[2.2]"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Company */}
          <div>
            <p className="font-semibold text-sm uppercase tracking-[0.08em] text-[#fafaf8] mb-4">
              Company
            </p>
            <ul className="space-y-2">
              {['About', 'Portfolio', 'Pricing', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="font-normal text-sm text-[rgba(250,250,248,0.5)] hover:text-[#fafaf8] transition-colors duration-300 leading-[2.2]"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Connect */}
          <div>
            <p className="font-semibold text-sm uppercase tracking-[0.08em] text-[#fafaf8] mb-4">
              Connect
            </p>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://wa.me/918881035676"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-normal text-sm text-[rgba(250,250,248,0.5)] hover:text-[#fafaf8] transition-colors duration-300 leading-[2.2]"
                >
                  WhatsApp: 8881035676
                </a>
              </li>
              <li>
                <span className="font-normal text-sm text-[rgba(250,250,248,0.5)] leading-[2.2]">
                  Email: info@aryanwebstudio.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#1a1a1a] mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-normal text-[13px] text-[rgba(250,250,248,0.4)]">
            &copy; 2025 Aryan Web Studio. All rights reserved.
          </p>
          <p className="font-normal text-[13px] text-[rgba(250,250,248,0.4)]">
            Built with care in India.
          </p>
        </div>
      </div>
    </footer>
  )
}
