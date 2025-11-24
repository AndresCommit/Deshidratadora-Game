export default function Products() {
  const products = [
    {
      name: 'Alfalfa Deshidratada',
      description: 'Alfalfa de fibra larga, con óptimos niveles proteicos',
      icon: '🌾'
    },
    {
      name: 'Veza Deshidratada',
      description: 'Forraje leguminoso de alta calidad nutricional',
      icon: '🌱'
    },
    {
      name: 'Forrajes Variados',
      description: 'Combinaciones de forrajes para alimentación óptima',
      icon: '🥗'
    },
    {
      name: 'Paja de Calidad',
      description: 'Paja seleccionada para rumiantes',
      icon: '🌾'
    }
  ]

  return (
    <section id="products" className="py-20 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-primary mb-12">Nuestros Productos</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-xl border border-gray-700 hover:border-primary transition group"
            >
              <div className="text-4xl mb-4">{product.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition">
                {product.name}
              </h3>
              <p className="text-gray-400">{product.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-primary/20 to-primaryLight/20 p-8 rounded-xl border border-primary/30">
          <h3 className="text-2xl font-bold text-primary mb-4">Fibra Larga para Rumiantes</h3>
          <p className="text-gray-300 leading-relaxed">
            Nuestros productos son de fibra larga, ideales para la alimentación de rumiantes ya que estimula la rumia y aumenta la salivación, ayudando a realizar el tránsito de los alimentos en el rumen y consiguiendo así un mayor rendimiento y aporte de energías.
          </p>
        </div>
      </div>
    </section>
  )
}
