import { links } from '../config/links'

export function Footer() {
  return (
    <footer className="border-t border-white/5 px-5 py-10 sm:px-8 lg:px-12">
      <div className="container-max">
        <div className="mb-8 flex flex-wrap items-center justify-center gap-6 sm:justify-start">
          <a
            href={links.products.amisingle}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-white/50 transition-colors hover:text-white"
          >
            AmISingle
          </a>
          <a
            href={links.products.heroPortfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-white/50 transition-colors hover:text-white"
          >
            HeroPortfolio
          </a>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="text-sm font-semibold text-white">OneCreator</span>
          <p className="text-sm text-white/40">
            &copy; 2026 OneCreator LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
