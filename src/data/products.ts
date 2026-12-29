import { links } from '../config/links'

export type Product = {
  slug: string
  name: string
  /** Short label used on floating hero cards. */
  note: string
  subtitle: string
  summary: string
  description: string
  status: 'Live' | 'MVP' | 'Coming soon' | 'Available now'
  /** Tailwind gradient classes for the card accent bar. */
  accent: string
  /** Tailwind background class for small status dots. */
  tone: string
  url?: { href: string; label: string }
  availability?: string
  /** Shows a "Download on the App Store" button when filled in. */
  appStoreUrl?: string
  /** Shows a YouTube button when set. */
  youtube?: { href: string; label: string }
  icon?: string
  features: string[]
  shots?: { src: string; alt: string }[]
  /** Link preview image for the product page: a 1200x630 file in public/. */
  ogImage?: { src: string; alt: string }
}

export const products: Product[] = [
  {
    slug: 'nap-pup',
    name: 'Nap Pup',
    note: 'Focus timer',
    subtitle: 'Study & Focus Timer',
    summary: 'A sleepy clay pup who naps while you focus, and wakes up happy when you are done.',
    description:
      "Focus is easier with a friend. Meet Mochi, a sleepy clay pup who curls up and naps while you study or work, and wakes up happy when you're done. Finish sessions to earn bones, decorate his cozy room, see your streaks and stats, and breathe together on your breaks. No account, no ads, no tracking. The app only sends anonymous usage counts, which you can turn off. Your focus history and everything you type stay on your device.",
    status: 'Coming soon',
    accent: 'from-clay-deep to-[#e8a090]',
    tone: 'bg-clay-deep',
    availability: 'Coming soon to the App Store for iPhone and iPad.',
    // Launch day, once Apple has approved the app (the link doesn't work before then):
    //   1. set appStoreUrl to 'https://apps.apple.com/app/id6849638192'
    //   2. change status to 'Available now'
    //   3. change availability to 'On the App Store for iPhone and iPad.'
    appStoreUrl: '',
    youtube: {
      href: 'https://www.youtube.com/channel/UCgqjdkmsy6j9vxrAwloCVEA',
      label: 'Follow Mochi on YouTube',
    },
    icon: '/nappup/nappup-icon.png',
    features: [
      'Focus sessions from 5 to 50 minutes',
      '"Stay with Mochi": leave the app and he wakes up',
      'A handmade claymation room to decorate',
      'Streaks, weekly stats, and focus labels',
      "Calming sounds, including Mochi's own sleepy snores",
      'Home Screen widgets, plus a Live Activity and Dynamic Island countdown',
      'A garden and a park that open as your streak grows',
      'Add a photo of your own pup to his room',
    ],
    shots: [
      { src: '/nappup/nappup-1-home.jpg', alt: "Mochi's room with the focus timer" },
      { src: '/nappup/nappup-4-stats.jpg', alt: 'Nap Pup weekly stats and streaks' },
      { src: '/nappup/nappup-6-shop.jpg', alt: 'Nap Pup bone shop for decorating the room' },
    ],
    ogImage: {
      src: '/nappup/nappup-og.jpg',
      alt: "Nap Pup: He naps while you focus. Mochi the clay pup sitting in his basket in his cozy room.",
    },
  },
  {
    slug: 'curiousfans',
    name: 'CuriousFans',
    note: 'Creator profiles',
    subtitle: 'Curiosity-driven creator profiles.',
    summary: 'A creator home where fans unlock personal Q&A, status, and creator-curated details.',
    description:
      'A creator home where fans unlock personal Q&A, status, and creator-curated details through simple micro-interactions.',
    status: 'Live',
    accent: 'from-clay/80 to-[#e8a090]',
    tone: 'bg-clay',
    url: { href: links.products.curiousFans, label: 'curiousfans.com' },
    features: [
      'Personal Q&A that fans can unlock',
      'Creator status and curated details',
      'Simple micro-interactions instead of long sign-up flows',
    ],
  },
  {
    slug: 'mandapcanvas',
    name: 'MandapCanvas',
    note: 'Wedding previews',
    subtitle: 'Preview albums for Desi weddings.',
    summary: 'Sketch a mandap, pick a palette, and see a photo-real album before the big day.',
    description:
      'Sketch a mandap, pick a palette, and see a photo-real album across Haldi, Mehndi, Sangeet, the ceremony, and the reception.',
    status: 'Live',
    accent: 'from-[#8b3a3a] to-[#d4a574]',
    tone: 'bg-[#8b3a3a]',
    url: { href: links.products.mandapCanvas, label: 'mandapcanvas.com' },
    features: [
      'Sketch your mandap',
      'Pick a color palette',
      'Photo-real previews for Haldi, Mehndi, Sangeet, the ceremony, and the reception',
    ],
  },
  {
    slug: 'heroportfolio',
    name: 'HeroPortfolio',
    note: 'Student portfolios',
    subtitle: 'Living portfolios for students.',
    summary: 'Capture student achievements, milestones, activities, and growth over time.',
    description:
      'A simple way for students, parents, coaches, and mentors to capture achievements, milestones, activities, and growth over time.',
    status: 'MVP',
    accent: 'from-sage to-[#c5cbb0]',
    tone: 'bg-sage',
    url: { href: links.products.heroPortfolio, label: 'heroportfolio.com' },
    features: [
      'Built for students, parents, coaches, and mentors',
      'Achievements, milestones, and activities in one place',
      'A record of growth over time',
    ],
  },
]

export const productPath = (slug: string) => `/products/${slug}/`
