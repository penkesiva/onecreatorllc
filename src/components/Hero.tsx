function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none" aria-hidden="true">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="hero-glow animate-pulse-glow absolute h-48 w-48 rounded-full blur-3xl sm:h-64 sm:w-64" />
        <div className="absolute h-24 w-24 rounded-full bg-gradient-to-br from-accent-blue via-accent-violet to-accent-cyan opacity-80 blur-sm sm:h-32 sm:w-32" />
        <div className="absolute h-16 w-16 rounded-full bg-gradient-to-br from-white/30 to-accent-blue/50 sm:h-20 sm:w-20" />
      </div>

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <path className="network-line" d="M200 200 L80 100" />
        <path className="network-line" d="M200 200 L320 80" />
        <path className="network-line" d="M200 200 L340 280" />
        <circle cx="80" cy="100" r="3" fill="#60a5fa" opacity="0.6" />
        <circle cx="320" cy="80" r="3" fill="#8b5cf6" opacity="0.6" />
        <circle cx="340" cy="280" r="3" fill="#22d3ee" opacity="0.6" />
        <circle cx="200" cy="200" r="4" fill="#ffffff" opacity="0.8" />
      </svg>

      <div className="animate-float absolute left-0 top-8 sm:left-4 sm:top-12">
        <div className="glass-card px-4 py-3 sm:px-5 sm:py-4">
          <div className="mb-1 flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-accent-blue" />
            <span className="text-xs font-medium text-white/90 sm:text-sm">AmISingle</span>
          </div>
          <p className="text-[10px] text-white/40 sm:text-xs">Creator profiles</p>
        </div>
      </div>

      <div className="animate-float-delayed absolute right-0 top-4 sm:right-2 sm:top-8">
        <div className="glass-card px-4 py-3 sm:px-5 sm:py-4">
          <div className="mb-1 flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-accent-violet" />
            <span className="text-xs font-medium text-white/90 sm:text-sm">HeroPortfolio</span>
          </div>
          <p className="text-[10px] text-white/40 sm:text-xs">Student portfolios</p>
        </div>
      </div>

      <div className="animate-float-slow absolute bottom-8 left-1/2 -translate-x-1/2 sm:bottom-12">
        <div className="glass-card px-4 py-3 sm:px-5 sm:py-4">
          <div className="mb-1 flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-accent-cyan" />
            <span className="text-xs font-medium text-white/90 sm:text-sm">Future AI Tools</span>
          </div>
          <p className="text-[10px] text-white/40 sm:text-xs">Coming soon</p>
        </div>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section className="section-padding pt-16 lg:pt-24">
      <div className="container-max">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-1 lg:order-none">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-accent-blue backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" />
              AI Product Studio
            </p>
            <h1 className="text-gradient mb-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
              Building AI-powered products for everyday creators.
            </h1>
            <p className="mb-8 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
              OneCreator is a product studio creating simple, useful, and human-centered AI tools
              across creator platforms, student portfolios, productivity, and consumer experiences.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#products" className="btn-primary">
                View Products
              </a>
              <a href="#contact" className="btn-secondary">
                Contact OneCreator
              </a>
            </div>
          </div>

          <div className="order-2 lg:order-none">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  )
}
