// Legal and support pages published under a product, e.g. /products/nap-pup/privacy/.
// Page bodies live in src/content/<product>/<slug>.html and are published word for word.

export type LegalPage = {
  slug: string
  /** Short label for the "Privacy · Terms · Support" row. */
  label: string
  /** Label used when linking between the legal pages themselves. */
  navLabel: string
  /** Browser tab / link preview title. */
  title: string
  description: string
}

export const legalPages: Record<string, LegalPage[]> = {
  'nap-pup': [
    {
      slug: 'privacy',
      label: 'Privacy',
      navLabel: 'Privacy Policy',
      title: 'Nap Pup Privacy Policy',
      description: 'No account, no tracking and no ads. Nap Pup sends only anonymous usage counts, which you can turn off in Settings.',
    },
    {
      slug: 'terms',
      label: 'Terms',
      navLabel: 'Terms of Use',
      title: 'Nap Pup Terms of Use',
      description: 'Terms of Use for the Nap Pup app for iPhone and iPad, including Nap Pup Pro subscriptions.',
    },
    {
      slug: 'support',
      label: 'Support',
      navLabel: 'Support',
      title: 'Nap Pup Support',
      description: 'Help and support for Nap Pup. Email hello@onecreator.llc.',
    },
  ],
}

export const legalPath = (product: string, slug: string) => `/products/${product}/${slug}/`
