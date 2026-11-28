const floating = [
  { name: 'CuriousFans', note: 'Creator profiles', tone: 'bg-clay', place: 'left-0 top-6 sm:left-2 sm:top-10', motion: 'animate-float' },
  { name: 'MandapCanvas', note: 'Wedding previews', tone: 'bg-[#8b3a3a]', place: 'right-0 top-2 sm:right-1 sm:top-6', motion: 'animate-float-delayed' },
  { name: 'HeroPortfolio', note: 'Student portfolios', tone: 'bg-sage', place: 'right-2 bottom-24 sm:right-6', motion: 'animate-float-slow' },
  { name: 'Nap Pup', note: 'Focus timer', tone: 'bg-clay-deep', place: 'left-2 bottom-6 sm:left-8', motion: 'animate-float' },
]

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none" aria-hidden="true">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="absolute h-56 w-56 rounded-full bg-clay/20 blur-3xl sm:h-72 sm:w-72" />
        <div className="absolute h-28 w-28 rounded-full bg-gradient-to-br from-clay via-[#e8a090] to-cream-deep sm:h-36 sm:w-36" />
        <div className="absolute h-16 w-16 rounded-full bg-paper/80 sm:h-20 sm:w-20" />
      </div>

      {floating.map((card) => (
        <div key={card.name} className={`absolute ${card.place} ${card.motion}`}>
          <div className="rounded-2xl border border-sand bg-paper px-4 py-3 shadow-[0_10px_30px_rgb(20_20_19/0.08)] sm:px-5 sm:py-4">
            <div className="mb-1 flex items-center gap-2">
              <div className={`h-2 w-2 rounded-full ${card.tone}`} />
              <span className="text-xs font-medium text-ink sm:text-sm">{card.name}</span>
            </div>
            <p className="text-[10px] text-ink-soft sm:text-xs">{card.note}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export function Hero() {
  return (
    <section className="section-padding pt-16 lg:pt-24">
      <div className="container-max">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-sand bg-paper px-4 py-1.5 text-xs font-medium text-clay">
              <span className="h-1.5 w-1.5 rounded-full bg-clay" />
              AI Product Studio
            </p>
            <h1 className="display mb-6 text-4xl font-semibold leading-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Building AI-powered products for everyday creators.
            </h1>
            <p className="mb-8 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
              OneCreator is a product studio creating simple, useful, and human-centered AI tools
              across creator platforms, student portfolios, productivity, and consumer experiences.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#products" className="btn-primary">
                View Products
              </a>
              <a href="#contact" className="btn-secondary">
                Contact OneCreator
              </a>
            </div>
          </div>
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}
