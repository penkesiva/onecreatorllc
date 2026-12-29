// Builds one real HTML page per product (e.g. /products/nap-pup/index.html) and per
// product legal page (e.g. /products/nap-pup/privacy/index.html) from index.html,
// so each page has its own URL, title and link preview, and the site keeps working
// on any static host without rewrite rules.
import fs from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'
import { legalPages, legalPath } from '../src/data/legal'
import { productPath, products } from '../src/data/products'

const SITE = 'https://www.onecreator.llc'

type SitePage = {
  /** URL path with leading and trailing slash, e.g. /products/nap-pup/. */
  url: string
  title: string
  description: string
  attrs: Record<string, string>
  /** Link preview image, 1200x630, as a path under public/. */
  image?: { src: string; alt: string }
  /** HTML placed inside #root so the text is there before JavaScript runs. */
  prerender?: string
}

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function sitePages(root: string): SitePage[] {
  const pages: SitePage[] = []
  for (const product of products) {
    pages.push({
      url: productPath(product.slug),
      title: `${product.name}: ${product.subtitle.replace(/\.$/, '')} | OneCreator`,
      description: product.summary,
      attrs: { product: product.slug },
      image: product.ogImage,
    })
    for (const legal of legalPages[product.slug] ?? []) {
      const body = fs.readFileSync(path.join(root, 'src/content', product.slug, `${legal.slug}.html`), 'utf8')
      pages.push({
        url: legalPath(product.slug, legal.slug),
        title: `${legal.title} | OneCreator`,
        description: legal.description,
        attrs: { product: product.slug, legal: legal.slug },
        prerender: `<main style="max-width:48rem;margin:0 auto;padding:2.5rem 1.25rem"><article class="legal">${body}</article></main>`,
      })
    }
  }
  return pages
}

function renderPage(template: string, page: SitePage) {
  const title = escape(page.title)
  const description = escape(page.description)
  const attrs = Object.entries(page.attrs)
    .map(([key, value]) => ` data-${key}="${escape(value)}"`)
    .join('')

  const image = page.image
    ? [
        `<meta property="og:image" content="${SITE}${escape(page.image.src)}" />`,
        '<meta property="og:image:width" content="1200" />',
        '<meta property="og:image:height" content="630" />',
        `<meta property="og:image:alt" content="${escape(page.image.alt)}" />`,
        `<meta name="twitter:image" content="${SITE}${escape(page.image.src)}" />`,
      ]
        .map((tag) => `    ${tag}\n`)
        .join('')
    : ''

  // Function replacements so "$" in page text is never treated as a pattern.
  return template
    .replace(/<title>.*?<\/title>/s, () => `<title>${title}</title>`)
    .replace(/(<meta\s+(?:name|property)="(?:og:|twitter:)?title"\s+content=")[^"]*(")/g, (_, a, b) => a + title + b)
    .replace(
      /(<meta\s+(?:name|property)="(?:og:|twitter:)?description"\s+content=")[^"]*(")/gs,
      (_, a, b) => a + description + b,
    )
    .replace(/(<meta property="og:url" content=")[^"]*(")/, (_, a, b) => a + SITE + page.url + b)
    .replace('  </head>', () => `${image}  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root"${attrs}>${page.prerender ?? ''}</div>`)
    .replace('/src/main.tsx', '/src/product.tsx')
}

export function productPages(): Plugin {
  const root = process.cwd()
  const template = () => fs.readFileSync(path.join(root, 'index.html'), 'utf8')
  const generatedDir = path.join(root, 'products')
  const pageFile = (url: string) => path.join(root, url, 'index.html')

  return {
    name: 'product-pages',

    // Production: write the generated HTML entries so Rollup can bundle them.
    config(_, { command }) {
      if (command !== 'build') return
      const input: Record<string, string> = { main: path.join(root, 'index.html') }
      for (const page of sitePages(root)) {
        const file = pageFile(page.url)
        fs.mkdirSync(path.dirname(file), { recursive: true })
        fs.writeFileSync(file, renderPage(template(), page))
        input[page.url.replace(/^\/|\/$/g, '').replace(/\//g, '-')] = file
      }
      return { build: { rollupOptions: { input } } }
    },

    // Clean up the generated entries once the build is done.
    closeBundle() {
      fs.rmSync(generatedDir, { recursive: true, force: true })
    },

    // Dev: serve the generated HTML straight from memory.
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const pathname = (req.url ?? '').split(/[?#]/)[0].replace(/index\.html$/, '')
        const withSlash = pathname.endsWith('/') ? pathname : `${pathname}/`
        const page = sitePages(root).find((p) => p.url === withSlash)
        if (!page) return next()
        if (pathname !== withSlash) {
          res.writeHead(301, { Location: withSlash }).end()
          return
        }
        const html = await server.transformIndexHtml(req.url!, renderPage(template(), page))
        res.setHeader('Content-Type', 'text/html').end(html)
      })
    },
  }
}
