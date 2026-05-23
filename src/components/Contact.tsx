import { links } from '../config/links'

export function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="container-max">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-accent-blue/10 via-navy-900/80 to-accent-violet/10 p-8 text-center sm:p-14">
          <div className="pointer-events-none absolute -left-20 -top-20 h-40 w-40 rounded-full bg-accent-blue/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-accent-violet/20 blur-3xl" />

          <div className="relative">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Let&apos;s build useful AI products.
            </h2>
            <p className="mx-auto mb-8 max-w-lg text-white/60">
              For product, partnership, or business inquiries, contact OneCreator.
            </p>
            <a
              href={`mailto:${links.email}`}
              className="btn-primary inline-flex gap-2 text-base"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                />
              </svg>
              {links.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
