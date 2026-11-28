import { links } from '../config/links'

const footerLinks = [
  { label: 'CuriousFans', href: links.products.curiousFans },
  { label: 'MandapCanvas', href: links.products.mandapCanvas },
  { label: 'HeroPortfolio', href: links.products.heroPortfolio },
]

export function Footer() {
  return (
    <footer className="border-t border-sand px-5 py-10 sm:px-8 lg:px-12">
      <div className="container-max">
        <div className="mb-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:justify-start">
          {footerLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-ink-soft transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
          <span className="text-sm text-ink-soft">Nap Pup</span>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="display text-sm font-semibold">OneCreator</span>
          <p className="text-sm text-ink-soft">&copy; 2026 OneCreator LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
