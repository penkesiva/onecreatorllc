import { products } from '../data/products'
import { ProductCard } from './ProductCard'

export function Products() {
  return (
    <section id="products" className="section-padding">
      <div className="container-max">
        <div className="mb-12 text-center">
          <h2 className="display mb-4 text-3xl font-semibold sm:text-4xl">One studio. Multiple focused products.</h2>
          <p className="mx-auto max-w-2xl text-ink-soft">
            Focused products built with care, each solving a real problem for creators, families, and everyday life.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
