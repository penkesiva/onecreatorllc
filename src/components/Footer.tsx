import { links } from '../config/links'
import { productPath, products } from '../data/products'

export function Footer() {
  return (
    <footer className="border-t border-sand px-5 py-10 sm:px-8 lg:px-12">
      <div className="container-max">
        <div className="mb-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:justify-start">
          {products.map((product) => (
            <a
              key={product.slug}
              href={productPath(product.slug)}
              className="text-sm text-ink-soft transition-colors hover:text-ink"
            >
              {product.name}
            </a>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="display text-sm font-semibold">OneCreator</span>
          <address className="text-center text-sm not-italic text-ink-soft sm:text-left">
            {links.business.street}, {links.business.city}, {links.business.region} {links.business.postalCode}
            {' · '}
            <a href={links.business.phoneHref} className="hover:text-ink">
              {links.business.phone}
            </a>
          </address>
          <p className="text-sm text-ink-soft">&copy; 2026 OneCreator LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
