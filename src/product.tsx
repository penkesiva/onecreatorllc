import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { LegalPage } from './pages/LegalPage'
import { ProductPage } from './pages/ProductPage'

const root = document.getElementById('root')!
const product = root.dataset.product ?? ''
const legal = root.dataset.legal

createRoot(root).render(
  <StrictMode>
    {legal ? <LegalPage product={product} page={legal} /> : <ProductPage slug={product} />}
  </StrictMode>,
)
