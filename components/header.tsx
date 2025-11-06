"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col items-center gap-1">
            <span className="text-2xl font-playfair font-black text-black tracking-widest">AURORA</span>
            <span className="text-xs font-poppins text-gray-600 tracking-widest">JOIAS</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#collections" className="font-poppins text-sm text-black hover:text-gold transition-colors">
              Coleções
            </Link>
            <Link href="#about" className="font-poppins text-sm text-black hover:text-gold transition-colors">
              Sobre
            </Link>
            <Link href="#testimonials" className="font-poppins text-sm text-black hover:text-gold transition-colors">
              Depoimentos
            </Link>
            <Link
              href="#contact"
              className="font-poppins text-sm font-semibold px-6 py-2 bg-gold text-black hover:bg-gray-800 hover:text-white transition-all"
            >
              Contato
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-black hover:text-gold transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-4">
            <Link href="#collections" className="font-poppins text-sm text-black hover:text-gold transition-colors">
              Coleções
            </Link>
            <Link href="#about" className="font-poppins text-sm text-black hover:text-gold transition-colors">
              Sobre
            </Link>
            <Link href="#testimonials" className="font-poppins text-sm text-black hover:text-gold transition-colors">
              Depoimentos
            </Link>
            <Link
              href="#contact"
              className="font-poppins text-sm font-semibold px-6 py-2 bg-gold text-black hover:bg-gray-800 hover:text-white transition-all inline-block"
            >
              Contato
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
