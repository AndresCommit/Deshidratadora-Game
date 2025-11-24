export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Introducción */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-xl border border-gray-700 hover:border-primary transition">
            <h2 className="text-3xl font-bold text-primary mb-4">Quiénes Somos</h2>
            <p className="text-gray-300 leading-relaxed">
              <span className="text-primary font-semibold">Mesta Green Leafs Spain S.L.</span> es una empresa creada en 2018, dedicada a la deshidratación, transformación, comercialización y venta de forrajes para la alimentación animal, situada en Becerril de Campos, Palencia, España.
            </p>
          </div>

          {/* Card 2: Ubicación */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-xl border border-gray-700 hover:border-primary transition">
            <h3 className="text-2xl font-bold text-primary mb-4">Tierra de Campos</h3>
            <p className="text-gray-300 leading-relaxed">
              Nuestra empresa y el origen de nuestra materia prima está enclavada en una de las zonas más adecuadas tanto por su suelo como por su clima. Nuestros productos alcanzan un mayor nivel proteico que en el resto de la geografía española.
            </p>
          </div>

          {/* Card 3: Compromiso */}
          <div className="md:col-span-2 bg-gradient-to-r from-primary/20 to-primaryLight/20 p-8 rounded-xl border border-primary/30">
            <h3 className="text-2xl font-bold text-primary mb-4">Nuestro Compromiso</h3>
            <p className="text-gray-300 leading-relaxed">
              Fabricamos <span className="text-primary font-semibold">alfalfa, veza, todo tipo de forrajes y paja de la mejor calidad</span>. Para ello mantenemos un seguimiento del ciclo de producción de los cultivos, consiguiendo mayor calidad y rentabilidad, siempre con el máximo compromiso con el medio ambiente.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
