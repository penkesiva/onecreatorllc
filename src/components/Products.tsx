import { links } from '../config/links'

type Product = {
  title: string
  subtitle: string
  description: string
  status: string
  cta: string
  href?: string
  accent: string
}

const products: Product[] = [
  {
    title: 'CuriousFans',
    subtitle: 'Curiosity-driven creator profiles.',
    description:
      'A creator home where fans unlock personal Q&A, status, and creator-curated details through simple micro-interactions.',
    status: 'Live',
    cta: 'curiousfans.com',
    href: links.products.curiousFans,
    accent: 'from-clay/80 to-[#e8a090]',
  },
  {
    title: 'MandapCanvas',
    subtitle: 'Preview albums for Desi weddings.',
    description:
      'Sketch a mandap, pick a palette, and see a photo-real album across Haldi, Mehndi, Sangeet, the ceremony, and the reception.',
    status: 'Live',
    cta: 'mandapcanvas.com',
    href: links.products.mandapCanvas,
    accent: 'from-[#8b3a3a] to-[#d4a574]',
  },
  {
    title: 'HeroPortfolio',
    subtitle: 'Living portfolios for students.',
    description:
      'A simple way for students, parents, coaches, and mentors to capture achievements, milestones, activities, and growth over time.',
    status: 'MVP',
    cta: 'heroportfolio.com',
    href: links.products.heroPortfolio,
    accent: 'from-sage to-[#c5cbb0]',
  },
]

const napFeatures = [
  'Focus sessions from 5 to 50 minutes',
  '"Stay with Mochi": leave the app and he wakes up',
  'A handmade claymation room to decorate',
  'Streaks, weekly stats, and focus labels',
  "Calming sounds, including Mochi's own sleepy snores",
]

const shots = [
  { src: '/nappup/nappup-1-home.jpg', alt: "Mochi's room with the focus timer" },
  { src: '/nappup/nappup-4-stats.jpg', alt: 'Nap Pup weekly stats and streaks' },
  { src: '/nappup/nappup-6-shop.jpg', alt: 'Nap Pup bone shop for decorating the room' },
]

function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-1.5 text-sm font-medium text-clay transition-colors hover:text-clay-deep"
    >
      {children}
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
  )
}

export function Products() {
  return (
    <section id="products" className="section-padding">
      <div className="container-max">
        <div className="mb-12 text-center">
          <h2 className="display mb-4 text-3xl font-semibold sm:text-4xl">
            One studio. Multiple focused products.
          </h2>
          <p className="mx-auto max-w-2xl text-ink-soft">
            Focused products built with care, each solving a real problem for creators, families, and everyday life.
          </p>
        </div>

        <article className="product-card mb-6 overflow-hidden lg:grid lg:grid-cols-12">
          <div className="flex flex-col p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <div className="mb-5 flex items-center gap-4">
              <img
                src="/nappup/nappup-icon.png"
                alt="Nap Pup app icon"
                className="h-16 w-16 rounded-2xl object-cover shadow-sm"
              />
              <div>
                <span className="mb-1 inline-flex rounded-full bg-clay/10 px-2.5 py-0.5 text-[11px] font-medium text-clay">
                  Coming soon
                </span>
                <h3 className="display text-2xl font-semibold">Nap Pup</h3>
              </div>
            </div>
            <p className="mb-3 text-sm font-medium text-clay">Study &amp; Focus Timer</p>
            <p className="mb-5 text-sm leading-relaxed text-ink-soft">
              Focus is easier with a friend. Meet Mochi, a sleepy clay pup who curls up and naps while you study or
              work, and wakes up happy when you&apos;re done. Finish sessions to earn bones, decorate his cozy room,
              see your streaks and stats, and breathe together on your breaks. No account, no tracking. Your data
              stays on your phone.
            </p>
            <ul className="mb-6 space-y-2 text-sm text-ink-soft">
              {napFeatures.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-auto text-sm font-medium text-ink">Coming soon to the App Store for iPhone.</p>
          </div>

          <div className="grid grid-cols-3 gap-3 bg-cream-deep p-4 sm:gap-4 sm:p-6 lg:col-span-7 lg:items-end">
            {shots.map((shot) => (
              <img
                key={shot.src}
                src={shot.src}
                alt={shot.alt}
                className="h-full max-h-[420px] w-full rounded-2xl object-cover object-top shadow-[0_8px_24px_rgb(20_20_19/0.08)]"
              />
            ))}
          </div>
        </article>

        <div className="grid gap-6 md:grid-cols-3">
          {products.map((product) => (
            <article key={product.title} className="product-card product-card-hover flex flex-col overflow-hidden">
              <div className={`h-2 bg-gradient-to-r ${product.accent}`} />
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <h3 className="display text-xl font-semibold">{product.title}</h3>
                  <span className="shrink-0 rounded-full bg-cream-deep px-2.5 py-0.5 text-[11px] font-medium text-ink-soft">
                    {product.status}
                  </span>
                </div>
                <p className="mb-3 text-sm font-medium text-clay">{product.subtitle}</p>
                <p className="mb-6 flex-1 text-sm leading-relaxed text-ink-soft">{product.description}</p>
                {product.href ? <ExternalLink href={product.href}>{product.cta}</ExternalLink> : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
