// Builds one real HTML page per product (e.g. /products/nap-pup/index.html) from
// index.html, so each product has its own URL, title and link preview, and the
// site keeps working on any static host without rewrite rules.
import fs from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'
import { products } from '../src/data/products'

const SITE = 'https://onecreator.llc'

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function renderPage(template: string, slug: string) {
  const product = products.find((p) => p.slug === slug)!
  const title = escape(`${product.name}: ${product.subtitle.replace(/\.$/, '')} | OneCreator`)
  const description = escape(product.summary)
  const url = `${SITE}/products/${slug}/`

  return template
    .replace(/<title>.*?<\/title>/s, `<title>${title}</title>`)
    .replace(/(<meta\s+(?:name|property)="(?:og:|twitter:)?title"\s+content=")[^"]*(")/g, `$1${title}$2`)
    .replace(
      /(<meta\s+(?:name|property)="(?:og:|twitter:)?description"\s+content=")[^"]*(")/gs,
      `$1${description}$2`,
    )
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace('<div id="root"></div>', `<div id="root" data-product="${slug}"></div>`)
    .replace('/src/main.tsx', '/src/product.tsx')
}

export function productPages(): Plugin {
  const root = process.cwd()
  const template = () => fs.readFileSync(path.join(root, 'index.html'), 'utf8')
  const pageFile = (slug: string) => path.join(root, 'products', slug, 'index.html')

  return {
    name: 'product-pages',

    // Production: write the generated HTML entries so Rollup can bundle them.
    config(_, { command }) {
      if (command !== 'build') return
      const input: Record<string, string> = { main: path.join(root, 'index.html') }
      for (const { slug } of products) {
        fs.mkdirSync(path.dirname(pageFile(slug)), { recursive: true })
        fs.writeFileSync(pageFile(slug), renderPage(template(), slug))
        input[slug] = pageFile(slug)
      }
      return { build: { rollupOptions: { input } } }
    },

    // Clean up the generated entries once the build is done.
    closeBundle() {
      fs.rmSync(path.join(root, 'products'), { recursive: true, force: true })
    },

    // Dev: serve the generated HTML straight from memory.
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const match = req.url?.match(/^\/products\/([^/?#]+)(\/(?:index\.html)?)?(?:[?#].*)?$/)
        const slug = match?.[1]
        if (!slug || !products.some((p) => p.slug === slug)) return next()
        if (!match![2]) {
          res.writeHead(301, { Location: `/products/${slug}/` }).end()
          return
        }
        const html = await server.transformIndexHtml(req.url!, renderPage(template(), slug))
        res.setHeader('Content-Type', 'text/html').end(html)
      })
    },
  }
}
