export default function Hero() {
  return (
    <section className="relative w-full h-screen bg-black flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 border border-gold rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-60 h-60 border border-gold rounded-full"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-playfair text-white mb-4 leading-tight">
          Elegância que
          <br />
          <span className="text-gold">Transcende</span> o Tempo
        </h1>

        <p className="text-lg sm:text-xl text-gray-300 font-poppins mb-8 max-w-2xl mx-auto leading-relaxed">
          Cada peça de Aurora é uma obra de arte em ouro, criada para mulheres que entendem que verdadeira beleza nunca
          sai de moda.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#collections"
            className="px-8 py-3 bg-gold text-black font-poppins font-semibold hover:bg-white transition-all"
          >
            Explorar Coleções
          </a>
          <a
            href="#contact"
            className="px-8 py-3 bg-transparent border-2 border-gold text-gold font-poppins font-semibold hover:bg-gold hover:text-black transition-all"
          >
            Fale Conosco
          </a>
        </div>
      </div>
    </section>
  )
}
