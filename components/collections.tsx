export default function Collections() {
  const collections = [
    {
      id: 1,
      name: "Clássica",
      description: "Joias atemporais que definem elegância. Peças minimalistas em ouro puro.",
      image: "/elegant-gold-jewelry-bracelet.jpg",
    },
    {
      id: 2,
      name: "Noiva",
      description: "Coleção exclusiva para o seu grande dia. Brilho e sofisticação garantidos.",
      image: "/luxury-gold-wedding-ring-diamond.jpg",
    },
    {
      id: 3,
      name: "Contemporânea",
      description: "Designs modernos que combinam tradição e inovação. Arte em ouro.",
      image: "/modern-gold-necklace-design.jpg",
    },
    {
      id: 4,
      name: "Celebração",
      description: "Peças especiais para momentos inesquecíveis. Ouro que marca gerações.",
      image: "/luxury-gold-pendant-jewels.jpg",
    },
  ]

  return (
    <section id="collections" className="py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl font-playfair text-black mb-4">Nossas Coleções</h2>
          <p className="text-gray-600 font-poppins text-lg max-w-2xl mx-auto">
            Cada coleção é cuidadosamente criada para celebrar os momentos mais importantes da sua vida.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {collections.map((collection) => (
            <div key={collection.id} className="group cursor-pointer">
              <div className="overflow-hidden bg-gray-100 mb-4 aspect-square">
                <img
                  src={collection.image || "/placeholder.svg"}
                  alt={collection.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="text-2xl font-playfair text-black mb-2">{collection.name}</h3>
              <p className="text-gray-600 font-poppins text-sm leading-relaxed">{collection.description}</p>
              <div className="mt-4 flex items-center gap-2 text-gold font-poppins font-semibold group-hover:gap-3 transition-all">
                Descobrir
                <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
