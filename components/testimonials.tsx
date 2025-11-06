"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Marina Silva",
      role: "Cliente Aurora",
      text: "As joias da Aurora superaram minhas expectativas. Cada detalhe é perfeito, e o atendimento foi excepcional. Recomendo para todas as mulheres que apreciam luxo verdadeiro.",
      rating: 5,
    },
    {
      id: 2,
      name: "Isabella Santos",
      role: "Noiva Aurora",
      text: "Escolhi a Aurora para meu anel de noivado e não me arrependo. A qualidade do ouro é incomparável, e a criação é exatamente como sonhei.",
      rating: 5,
    },
    {
      id: 3,
      name: "Camila Oliveira",
      role: "Colecionadora",
      text: "Tenho três peças da Aurora. Cada uma marca um momento especial da minha vida. É mais que joias, é arte que carrego comigo.",
      rating: 5,
    },
  ]

  const [current, setCurrent] = useState(0)

  const next = () => {
    setCurrent((current + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrent((current - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-playfair text-black mb-4">O Que Nossas Clientes Dizem</h2>
        </div>

        <div className="relative">
          <div className="bg-gray-50 p-8 sm:p-12 border border-gray-200">
            <div className="flex gap-1 mb-6">
              {[...Array(testimonials[current].rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-gold text-gold" />
              ))}
            </div>

            <p className="text-lg sm:text-xl font-poppins text-gray-700 mb-6 leading-relaxed text-pretty">
              "{testimonials[current].text}"
            </p>

            <div>
              <p className="font-playfair text-lg text-black">{testimonials[current].name}</p>
              <p className="text-sm text-gray-600 font-poppins">{testimonials[current].role}</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-2 border border-gray-300 hover:border-gold hover:text-gold transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={next}
              className="p-2 border border-gray-300 hover:border-gold hover:text-gold transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-2 h-2 rounded-full transition-all ${index === current ? "bg-gold w-8" : "bg-gray-300"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
