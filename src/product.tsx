import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ProductPage } from './pages/ProductPage'

const root = document.getElementById('root')!

createRoot(root).render(
  <StrictMode>
    <ProductPage slug={root.dataset.product ?? ''} />
  </StrictMode>,
)
