import { links } from '../config/links'

export function Contact() {
  return (
    <section id="contact" className="section-padding pt-4">
      <div className="container-max">
        <div className="relative overflow-hidden rounded-2xl bg-ink px-8 py-14 text-center text-cream sm:px-14">
          <div className="pointer-events-none absolute -left-16 -top-16 h-40 w-40 rounded-full bg-clay/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -right-10 h-40 w-40 rounded-full bg-clay/20 blur-3xl" />
          <div className="relative">
            <h2 className="display mb-4 text-3xl font-semibold text-cream sm:text-4xl">
              Let&apos;s build useful AI products.
            </h2>
            <p className="mx-auto mb-8 max-w-lg text-cream/70">
              For product, partnership, or business inquiries, contact OneCreator.
            </p>
            <a href={`mailto:${links.email}`} className="btn-primary inline-flex gap-2 text-base">
              {links.email}
            </a>
            <address className="mt-8 text-sm not-italic leading-relaxed text-cream/70">
              {links.business.legalName}
              <br />
              {links.business.street}, {links.business.city}, {links.business.region} {links.business.postalCode}
              <br />
              <a href={links.business.phoneHref} className="hover:text-cream">
                {links.business.phone}
              </a>
            </address>
          </div>
        </div>
      </div>
    </section>
  )
}
