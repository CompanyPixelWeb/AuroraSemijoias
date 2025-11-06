import Link from "next/link"
import { Heart } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-playfair mb-4">Aurora Joias</h3>
            <p className="text-gray-400 font-poppins text-sm leading-relaxed">
              Elegância que transcende o tempo. Cada joia é uma obra de arte em ouro puro.
            </p>
          </div>

          <div>
            <h4 className="font-playfair font-semibold mb-4">Navegação</h4>
            <nav className="flex flex-col gap-2">
              <Link
                href="#collections"
                className="text-gray-400 hover:text-gold font-poppins text-sm transition-colors"
              >
                Coleções
              </Link>
              <Link href="#about" className="text-gray-400 hover:text-gold font-poppins text-sm transition-colors">
                Sobre
              </Link>
              <Link
                href="#testimonials"
                className="text-gray-400 hover:text-gold font-poppins text-sm transition-colors"
              >
                Depoimentos
              </Link>
              <Link href="#contact" className="text-gray-400 hover:text-gold font-poppins text-sm transition-colors">
                Contato
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="font-playfair font-semibold mb-4">Contato</h4>
            <div className="space-y-2 font-poppins text-sm text-gray-400">
              <p>WhatsApp: +55 (11) 99999-9999</p>
              <p>Email: contato@aurorajoias.com.br</p>
              <p>São Paulo, SP - Brasil</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-gray-500 font-poppins text-sm">© 2025 Aurora Joias. Todos os direitos reservados.</p>
          <p className="text-gray-500 font-poppins text-sm flex items-center gap-1 mt-4 sm:mt-0">
            Feito com <Heart size={16} className="text-gold" /> por Aurora
          </p>
        </div>
      </div>
    </footer>
  )
}
