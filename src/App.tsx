import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Products } from './components/Products'
import { Vision } from './components/Vision'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Products />
        <Vision />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
