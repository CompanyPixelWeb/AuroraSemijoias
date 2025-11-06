"use client"

import type React from "react"

import { useState } from "react"
import { MessageCircle } from "lucide-react"

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // WhatsApp redirect
    const phoneNumber = "5511999999999" // Replace with actual number
    const message = `Olá Aurora Joias! Meu nome é ${formData.name}. ${formData.message}`
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

    window.open(whatsappUrl, "_blank")
  }

  return (
    <section id="contact" className="py-16 sm:py-24 bg-black">
      <div className="container mx-auto px-4 sm:px-6 max-w-2xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-playfair text-white mb-4">Entre em Contato</h2>
          <p className="text-gray-300 font-poppins text-lg">
            Fale conosco sobre sua joia de sonho. Estamos aqui para ajudar.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-white font-poppins font-medium mb-2">Seu Nome</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-white bg-opacity-10 border border-gold text-white placeholder-gray-400 font-poppins focus:outline-none focus:ring-2 focus:ring-gold"
              placeholder="Marina Silva"
            />
          </div>

          <div>
            <label className="block text-white font-poppins font-medium mb-2">Email</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 bg-white bg-opacity-10 border border-gold text-white placeholder-gray-400 font-poppins focus:outline-none focus:ring-2 focus:ring-gold"
              placeholder="você@exemplo.com"
            />
          </div>

          <div>
            <label className="block text-white font-poppins font-medium mb-2">Mensagem</label>
            <textarea
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 bg-white bg-opacity-10 border border-gold text-white placeholder-gray-400 font-poppins focus:outline-none focus:ring-2 focus:ring-gold resize-none h-32"
              placeholder="Conte-nos sobre a joia que você imagina..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-gold text-black font-poppins font-semibold hover:bg-white transition-all flex items-center justify-center gap-2"
          >
            <MessageCircle size={20} />
            Enviar via WhatsApp
          </button>
        </form>
      </div>
    </section>
  )
}
