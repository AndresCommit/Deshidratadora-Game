export default function Quality() {
  return (
    <section id="quality" className="py-20 px-4 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-primary mb-12">Control de Calidad</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Main Feature Card */}
          <div className="lg:row-span-2 bg-gradient-to-br from-primary/20 to-primaryLight/20 p-8 rounded-xl border border-primary/50">
            <h3 className="text-3xl font-bold text-primary mb-6">Rigurosos Controles</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <span className="text-primary text-2xl">✓</span>
                <span className="text-gray-300">Personal experto y cualificado en nuestros laboratorios</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-primary text-2xl">✓</span>
                <span className="text-gray-300">Análisis internos rigurosos de cada lote</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-primary text-2xl">✓</span>
                <span className="text-gray-300">Contraste con análisis externos independientes</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-primary text-2xl">✓</span>
                <span className="text-gray-300">Garantía de calidad en cada etapa</span>
              </li>
            </ul>
          </div>

          {/* Side Cards */}
          <div className="bg-gray-900 p-8 rounded-xl border border-gray-700 hover:border-primary transition">
            <h4 className="text-xl font-bold text-primary mb-3">Laboratorio Interno</h4>
            <p className="text-gray-400">
              Disponemos de laboratorio propio con equipamiento de última generación para análisis inmediatos.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-xl border border-gray-700 hover:border-primary transition">
            <h4 className="text-xl font-bold text-primary mb-3">Análisis Externos</h4>
            <p className="text-gray-400">
              Contrastamos todos nuestros resultados con laboratorios especializados independientes.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
