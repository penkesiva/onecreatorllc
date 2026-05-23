import { links } from '../config/links'

type ProductStatus = 'In development' | 'MVP' | 'Research'

interface Product {
  title: string
  subtitle: string
  description: string
  status: ProductStatus
  cta: string
  href?: string
}

const statusStyles: Record<ProductStatus, string> = {
  'In development': 'bg-accent-blue/15 text-accent-blue border-accent-blue/20',
  MVP: 'bg-accent-violet/15 text-accent-violet border-accent-violet/20',
  Research: 'bg-accent-cyan/15 text-accent-cyan border-accent-cyan/20',
}

const products: Product[] = [
  {
    title: 'AmISingle',
    subtitle: 'Curiosity-driven creator profiles.',
    description:
      'A lightweight creator platform where audiences can unlock personal Q&A, relationship status, and creator-curated details through simple micro-interactions.',
    status: 'In development',
    cta: 'amisingle.com',
    href: links.products.amisingle,
  },
  {
    title: 'HeroPortfolio',
    subtitle: 'Living portfolios for students.',
    description:
      'A simple way for students, parents, coaches, and mentors to capture achievements, milestones, activities, and growth over time.',
    status: 'MVP',
    cta: 'heroportfolio.com',
    href: links.products.heroPortfolio,
  },
  {
    title: 'Future AI Tools',
    subtitle: 'Small AI products with real utility.',
    description:
      'OneCreator explores practical AI tools for creators, productivity, learning, automation, and everyday decision-making.',
    status: 'Research',
    cta: 'Coming soon',
  },
]

export function Products() {
  return (
    <section id="products" className="section-padding">
      <div className="container-max">
        <div className="mb-14 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            One studio. Multiple focused products.
          </h2>
          <p className="mx-auto max-w-2xl text-white/50">
            Focused products built with care — each solving a real problem for creators and
            learners.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article key={product.title} className="glass-card glass-card-hover flex flex-col p-6 sm:p-8">
              <div className="mb-4 flex items-start justify-between gap-3">
                <h3 className="text-xl font-semibold text-white">{product.title}</h3>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${statusStyles[product.status]}`}
                >
                  {product.status}
                </span>
              </div>
              <p className="mb-3 text-sm font-medium text-accent-blue/90">{product.subtitle}</p>
              <p className="mb-6 flex-1 text-sm leading-relaxed text-white/50">
                {product.description}
              </p>
              {product.href ? (
                <a
                  href={product.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-accent-blue"
                >
                  {product.cta}
                  <svg
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                    />
                  </svg>
                </a>
              ) : (
                <span className="text-sm font-medium text-white/40">{product.cta}</span>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
