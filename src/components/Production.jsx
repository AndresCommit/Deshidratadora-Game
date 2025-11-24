export default function Production() {
  return (
    <section id="production" className="py-20 px-4 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-primary mb-12">Capacidad Productiva</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-gray-900 p-8 rounded-xl border border-gray-700 hover:border-primary transition">
            <div className="text-5xl font-bold text-primary mb-4">2</div>
            <h3 className="text-xl font-semibold text-white mb-2">Líneas de Deshidratación</h3>
            <p className="text-gray-400">
              Contamos con dos líneas de deshidratación independientes de última generación.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-gray-900 p-8 rounded-xl border border-gray-700 hover:border-primary transition">
            <div className="text-5xl font-bold text-primary mb-4">400</div>
            <h3 className="text-xl font-semibold text-white mb-2">Tm/día</h3>
            <p className="text-gray-400">
              Capacidad productiva diaria de nuestras instalaciones.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-gray-900 p-8 rounded-xl border border-gray-700 hover:border-primary transition">
            <div className="text-5xl font-bold text-primary mb-4">60,000</div>
            <h3 className="text-xl font-semibold text-white mb-2">Tm/año</h3>
            <p className="text-gray-400">
              Producción anual aproximada de forrajes de calidad.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
