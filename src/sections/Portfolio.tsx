import { useScrollAnimation } from '@/hooks/useScrollAnimation'

const PROJECTS = [
  {
    image: '/portfolio-1.jpg',
    title: 'Cafe Website',
    category: 'Food & Beverage',
  },
  {
    image: '/portfolio-2.jpg',
    title: 'Real Estate Portal',
    category: 'Real Estate',
  },
  {
    image: '/portfolio-3.jpg',
    title: 'Fashion Store',
    category: 'E-Commerce',
  },
  {
    image: '/portfolio-4.jpg',
    title: 'Tech Startup',
    category: 'SaaS',
  },
  {
    image: '/portfolio-5.jpg',
    title: 'Restaurant Site',
    category: 'Food & Beverage',
  },
  {
    image: '/portfolio-6.jpg',
    title: 'Gym & Fitness',
    category: 'Fitness',
  },
]

export default function Portfolio() {
  useScrollAnimation()

  return (
    <section id="portfolio" className="bg-[#0a0a0a] py-20 md:py-[120px]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            data-animate
            className="font-bold text-[clamp(36px,4vw,48px)] text-[#fafaf8] tracking-[-0.02em] transition-all duration-700 translate-y-6 opacity-0 [&.is-visible]:translate-y-0 [&.is-visible]:opacity-100"
          >
            Our Work
          </h2>
          <p
            data-animate
            className="font-normal text-lg text-[rgba(250,250,248,0.6)] mt-4 transition-all duration-700 delay-100 translate-y-6 opacity-0 [&.is-visible]:translate-y-0 [&.is-visible]:opacity-100"
          >
            A selection of websites we've built for clients across India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <div
              key={project.title}
              data-animate
              className="group relative aspect-[4/3] bg-[#1a1a1a] overflow-hidden cursor-pointer transition-all duration-700 translate-y-[60px] opacity-0 [&.is-visible]:translate-y-0 [&.is-visible]:opacity-100"
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,10,10,0.8)] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <span className="font-medium text-xs uppercase tracking-[0.08em] text-[#d4a574]">
                  {project.category}
                </span>
                <h3 className="font-semibold text-xl text-[#fafaf8] mt-1">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
