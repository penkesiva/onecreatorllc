import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { productPages } from './scripts/product-pages'

export default defineConfig({
  plugins: [react(), tailwindcss(), productPages()],
})
