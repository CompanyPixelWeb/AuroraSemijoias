import { Sparkles, Shield, Truck } from "lucide-react"

export default function Benefits() {
  const benefits = [
    {
      icon: Sparkles,
      title: "Ouro de Qualidade",
      description: "Apenas ouro 18K certificado em cada criação. Pureza garantida.",
    },
    {
      icon: Shield,
      title: "Garantia Vitalícia",
      description: "Sua joia é para a vida toda. Reparo e manutenção gratuita sempre.",
    },
    {
      icon: Truck,
      title: "Entrega Segura",
      description: "Embalagem luxuosa e envio rastreado. Chegará perfeita até você.",
    },
  ]

  return (
    <section id="about" className="py-16 sm:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-6">
                  <div className="p-4 bg-gold rounded-lg">
                    <Icon className="w-8 h-8 text-black" />
                  </div>
                </div>
                <h3 className="text-2xl font-playfair text-black mb-3">{benefit.title}</h3>
                <p className="text-gray-600 font-poppins leading-relaxed">{benefit.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
