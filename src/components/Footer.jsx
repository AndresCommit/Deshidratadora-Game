export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-primary font-bold text-xl mb-4">MESTA</h3>
            <p className="text-gray-400">
              Forrajes de calidad para la alimentación animal desde 2018.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-400 hover:text-primary transition">Sobre nosotros</a></li>
              <li><a href="#products" className="text-gray-400 hover:text-primary transition">Productos</a></li>
              <li><a href="#quality" className="text-gray-400 hover:text-primary transition">Calidad</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-primary transition">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Ubicación</h4>
            <p className="text-gray-400">
              Becerril de Campos<br />
              Palencia, España<br />
              <br />
              <span className="text-primary">Mesta Green Leafs Spain S.L.</span>
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
          <p>&copy; 2024 Mesta Green Leafs Spain S.L. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
