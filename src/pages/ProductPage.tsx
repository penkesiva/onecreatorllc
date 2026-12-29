import { Contact } from '../components/Contact'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { ProductCard } from '../components/ProductCard'
import { legalPages, legalPath } from '../data/legal'
import { products, type Product } from '../data/products'

function StoreLinks({ product }: { product: Product }) {
  if (!product.availability && !product.appStoreUrl && !product.youtube) return null
  return (
    <div className="mb-6">
      {product.availability ? <p className="text-sm font-medium text-ink">{product.availability}</p> : null}
      {product.appStoreUrl || product.youtube ? (
        <div className="mt-4 flex flex-wrap gap-3">
          {product.appStoreUrl ? (
            <a href={product.appStoreUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Download on the App Store
            </a>
          ) : null}
          {product.youtube ? (
            <a
              href={product.youtube.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${product.appStoreUrl ? 'btn-secondary' : 'btn-primary'} gap-2`}
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
              {product.youtube.label}
            </a>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

function ProductHero({ product }: { product: Product }) {
  return (
    <section className="section-padding pt-10 lg:pt-14">
      <div className="container-max">
        <a href="/#products" className="mb-8 inline-flex text-sm text-ink-soft transition-colors hover:text-ink">
          &larr; All products
        </a>

        <div className={`grid items-center gap-10 ${product.shots ? 'lg:grid-cols-12 lg:gap-14' : ''}`}>
          <div className={product.shots ? 'lg:col-span-5' : 'max-w-3xl'}>
            <div className="mb-5 flex items-center gap-4">
              {product.icon ? (
                <img
                  src={product.icon}
                  alt={`${product.name} app icon`}
                  className="h-16 w-16 rounded-2xl object-cover shadow-sm"
                />
              ) : (
                <span className={`h-3 w-3 rounded-full ${product.tone}`} aria-hidden="true" />
              )}
              <span className="inline-flex rounded-full bg-clay/10 px-3 py-1 text-xs font-medium text-clay">
                {product.status}
              </span>
            </div>
            <h1 className="display mb-3 text-4xl font-semibold sm:text-5xl">{product.name}</h1>
            <p className="mb-5 text-lg font-medium text-clay">{product.subtitle}</p>
            <StoreLinks product={product} />
            <p className="mb-8 text-base leading-relaxed text-ink-soft sm:text-lg">{product.description}</p>
            {product.url ? (
              <a href={product.url.href} target="_blank" rel="noopener noreferrer" className="btn-primary gap-2">
                Visit {product.url.label}
                <span aria-hidden="true">&#8599;</span>
              </a>
            ) : null}
          </div>

          {product.shots ? (
            <div className="grid grid-cols-3 gap-3 rounded-2xl bg-cream-deep p-4 sm:gap-4 sm:p-6 lg:col-span-7">
              {product.shots.map((shot) => (
                <img
                  key={shot.src}
                  src={shot.src}
                  alt={shot.alt}
                  className="w-full rounded-2xl object-cover object-top shadow-[0_8px_24px_rgb(20_20_19/0.08)]"
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}

function Features({ product }: { product: Product }) {
  return (
    <section className="section-padding pt-0">
      <div className="container-max">
        <div className="product-card overflow-hidden">
          <div className={`h-2 bg-gradient-to-r ${product.accent}`} />
          <div className="p-6 sm:p-10">
            <h2 className="display mb-6 text-2xl font-semibold sm:text-3xl">What it does</h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {product.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-ink-soft">
                  <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${product.tone}`} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function OtherProducts({ current }: { current: string }) {
  const others = products.filter((p) => p.slug !== current)
  return (
    <section className="section-padding pt-0">
      <div className="container-max">
        <h2 className="display mb-6 text-2xl font-semibold">More from OneCreator</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {others.map((product) => (
            <ProductCard key={product.slug} product={product} compact />
          ))}
        </div>
      </div>
    </section>
  )
}

function LegalLinks({ product }: { product: Product }) {
  const pages = legalPages[product.slug]
  if (!pages?.length) return null
  return (
    <nav aria-label={`${product.name} legal`} className="px-5 pb-10 sm:px-8 lg:px-12">
      <div className="container-max flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-ink-soft">
        <span className="mr-1">{product.name}:</span>
        {pages.map((page, i) => (
          <span key={page.slug} className="flex items-center gap-2">
            {i > 0 ? <span aria-hidden="true">&middot;</span> : null}
            <a href={legalPath(product.slug, page.slug)} className="transition-colors hover:text-clay">
              {page.label}
            </a>
          </span>
        ))}
      </div>
    </nav>
  )
}

export function ProductPage({ slug }: { slug: string }) {
  const product = products.find((p) => p.slug === slug)

  if (!product) {
    return (
      <>
        <Header />
        <main className="section-padding container-max text-center">
          <h1 className="display mb-4 text-3xl font-semibold">Product not found</h1>
          <a href="/#products" className="btn-primary">
            See all products
          </a>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main>
        <ProductHero product={product} />
        <Features product={product} />
        <OtherProducts current={product.slug} />
        <Contact />
        <LegalLinks product={product} />
      </main>
      <Footer />
    </>
  )
}
