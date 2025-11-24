import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Products from './components/Products'
import Quality from './components/Quality'
import Production from './components/Production'
import Values from './components/Values'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="bg-black text-white">
      <Header />
      <Hero />
      <About />
      <Production />
      <Products />
      <Quality />
      <Values />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
