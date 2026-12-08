export const links = {
  email: 'hello@onecreator.llc',
  /** The company's operating address and phone, as filed with D&B and Apple. Keep in step with index.html. */
  business: {
    legalName: 'OneCreator LLC',
    street: '10520 Seneca Falls Place',
    city: 'Glen Allen',
    region: 'VA',
    postalCode: '23059',
    phone: '+1 (804) 855-9276',
    phoneHref: 'tel:+18048559276',
  },
  site: 'https://onecreator.llc',
  products: {
    curiousFans: 'https://curiousfans.com',
    mandapCanvas: 'https://mandapcanvas.com',
    heroPortfolio: 'https://heroportfolio.com',
  },
} as const

export const navItems = [
  { label: 'Products', href: '/#products' },
  { label: 'Vision', href: '/#vision' },
  { label: 'Contact', href: '/#contact' },
] as const
