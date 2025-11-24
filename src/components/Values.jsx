export default function Values() {
  const values = [
    {
      title: 'Innovación',
      description: 'Incorporamos las últimas tecnologías en deshidratación y transformación de forrajes',
      icon: '💡'
    },
    {
      title: 'Dedicación',
      description: 'Comprometidos con la excelencia en cada proceso y en la satisfacción del cliente',
      icon: '🎯'
    },
    {
      title: 'Excelencia',
      description: 'Garantizamos productos de la más alta calidad en toda nuestra línea de producción',
      icon: '⭐'
    },
    {
      title: 'Sustentabilidad',
      description: 'Máximo compromiso con el medio ambiente en todas nuestras operaciones',
      icon: '🌍'
    }
  ]

  return (
    <section className="py-20 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-primary mb-12">Nuestros Valores</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-gray-900 p-8 rounded-xl border border-gray-700 hover:border-primary transition"
            >
              <div className="text-4xl mb-4">{value.icon}</div>
              <h3 className="text-2xl font-bold text-primary mb-3">{value.title}</h3>
              <p className="text-gray-400">{value.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-xl text-gray-300">
            <span className="text-primary font-semibold">Nuestro objetivo</span> es aportar valor a la industria agrícola, gracias a nuestros valores de innovación, dedicación y excelencia.
          </p>
        </div>
      </div>
    </section>
  )
}
