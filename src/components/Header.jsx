import { useState } from 'react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
    setIsOpen(false)
  }

  return (
    <header className="fixed w-full top-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="text-2xl font-bold text-primary">MESTA</div>
          
          <nav className="hidden md:flex gap-8">
            <button onClick={() => scrollToSection('about')} className="text-gray-300 hover:text-primary transition">Sobre nosotros</button>
            <button onClick={() => scrollToSection('products')} className="text-gray-300 hover:text-primary transition">Productos</button>
            <button onClick={() => scrollToSection('production')} className="text-gray-300 hover:text-primary transition">Producción</button>
            <button onClick={() => scrollToSection('quality')} className="text-gray-300 hover:text-primary transition">Calidad</button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-300 hover:text-primary transition">Contacto</button>
          </nav>

          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-4">
            <button onClick={() => scrollToSection('about')} className="text-gray-300 hover:text-primary transition text-left">Sobre nosotros</button>
            <button onClick={() => scrollToSection('products')} className="text-gray-300 hover:text-primary transition text-left">Productos</button>
            <button onClick={() => scrollToSection('production')} className="text-gray-300 hover:text-primary transition text-left">Producción</button>
            <button onClick={() => scrollToSection('quality')} className="text-gray-300 hover:text-primary transition text-left">Calidad</button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-300 hover:text-primary transition text-left">Contacto</button>
          </nav>
        )}
      </div>
    </header>
  )
}
