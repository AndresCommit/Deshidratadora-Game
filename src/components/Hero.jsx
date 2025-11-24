export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold">
            <span className="text-primary">MESTA</span>
            <br />
            <span className="text-gray-300">Green Leafs Spain</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto">
            Deshidratación, transformación y comercialización de forrajes premium para la alimentación animal
          </p>
          <div className="pt-8">
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 bg-primary hover:bg-primaryLight text-white font-semibold rounded-lg transition transform hover:scale-105"
            >
              Contáctanos
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
