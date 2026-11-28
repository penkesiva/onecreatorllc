import { productPath, type Product } from '../data/products'

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  return (
    <a
      href={productPath(product.slug)}
      className="product-card product-card-hover group flex flex-col overflow-hidden"
    >
      <div className={`h-2 bg-gradient-to-r ${product.accent}`} />
      <div className={`flex flex-1 flex-col ${compact ? 'p-5' : 'p-6 sm:p-7'}`}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {product.icon ? (
              <img src={product.icon} alt="" className="h-8 w-8 rounded-lg object-cover shadow-sm" />
            ) : null}
            <h3 className={`display whitespace-nowrap font-semibold ${compact ? 'text-lg' : 'text-xl'}`}>
              {product.name}
            </h3>
          </div>
          <span className="shrink-0 rounded-full bg-cream-deep px-2.5 py-0.5 text-[11px] font-medium text-ink-soft">
            {product.status}
          </span>
        </div>
        <p className="mb-3 text-sm font-medium text-clay">{product.subtitle}</p>
        {compact ? null : <p className="mb-6 flex-1 text-sm leading-relaxed text-ink-soft">{product.summary}</p>}
        <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-clay transition-colors group-hover:text-clay-deep">
          Learn more
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
            &rarr;
          </span>
        </span>
      </div>
    </a>
  )
}
