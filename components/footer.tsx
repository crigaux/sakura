import Link from "next/link"
import { Instagram, Facebook } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/10">
      <div className="container mx-auto px-6 max-w-7xl py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold tracking-tight">SAKURA</h3>
            <p className="text-white/60 text-sm leading-relaxed">
              Cuisine asiatique moderne dans un sanctuaire minimaliste.
            </p>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h4 className="text-sm uppercase tracking-widest font-medium">Horaires</h4>
            <div className="space-y-2 text-sm text-white/60">
              <p>Mardi - Samedi</p>
              <p>17h00 - 22h00</p>
              <p className="pt-2">Dimanche</p>
              <p>17h00 - 21h00</p>
              <p className="pt-2 text-white/80">Fermé le Lundi</p>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-sm uppercase tracking-widest font-medium">Contact</h4>
            <div className="space-y-2 text-sm text-white/60">
              <p>123 Rue Zen</p>
              <p>Paris, 75001</p>
              <p className="pt-2">
                <a href="tel:+33142345678" className="hover:text-white transition-colors">
                  01 42 34 56 78
                </a>
              </p>
              <p>
                <a href="mailto:info@sakura.fr" className="hover:text-white transition-colors">
                  info@sakura.fr
                </a>
              </p>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="text-sm uppercase tracking-widest font-medium">Liens</h4>
            <nav className="flex flex-col space-y-2 text-sm">
              <Link href="/menu" className="text-white/60 hover:text-white transition-colors">
                Menu
              </Link>
              <Link href="/about" className="text-white/60 hover:text-white transition-colors">
                À Propos
              </Link>
              <Link href="/gallery" className="text-white/60 hover:text-white transition-colors">
                Galerie
              </Link>
              <Link href="/reservation" className="text-white/60 hover:text-white transition-colors">
                Réservations
              </Link>
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/40">
            © 2024 Restaurant Sakura. Tous droits réservés.
          </p>
          
          {/* Social Links */}
          <div className="flex items-center space-x-6">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-colors"
            >
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
