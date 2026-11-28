import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { legalPages, legalPath } from '../data/legal'
import { productPath, products } from '../data/products'

const bodies = import.meta.glob<string>('../content/*/*.html', {
  query: '?raw',
  import: 'default',
  eager: true,
})

export function LegalPage({ product: productSlug, page: pageSlug }: { product: string; page: string }) {
  const product = products.find((p) => p.slug === productSlug)
  const pages = legalPages[productSlug] ?? []
  const body = bodies[`../content/${productSlug}/${pageSlug}.html`]

  if (!product || !body) {
    return (
      <>
        <Header />
        <main className="section-padding container-max text-center">
          <h1 className="display mb-4 text-3xl font-semibold">Page not found</h1>
          <a href="/" className="btn-primary">
            Go home
          </a>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="section-padding pt-10 lg:pt-14">
        <div className="mx-auto max-w-3xl">
          <a
            href={productPath(product.slug)}
            className="mb-8 inline-flex items-center gap-3 text-sm text-ink-soft transition-colors hover:text-ink"
          >
            {product.icon ? (
              <img src={product.icon} alt="" className="h-8 w-8 rounded-lg object-cover shadow-sm" />
            ) : null}
            <span>&larr; {product.name}</span>
          </a>

          <article className="legal" dangerouslySetInnerHTML={{ __html: body }} />

          <nav
            className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-sand pt-6 text-sm"
            aria-label={`${product.name} legal`}
          >
            {pages
              .filter((p) => p.slug !== pageSlug)
              .map((p) => (
                <a key={p.slug} href={legalPath(product.slug, p.slug)} className="text-clay hover:text-clay-deep">
                  {p.navLabel}
                </a>
              ))}
          </nav>
        </div>
      </main>
      <Footer />
    </>
  )
}
