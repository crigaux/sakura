"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center bg-[#F5F5F0]">
      {/* Image de fond sobre */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1579027989536-b7b1f875659b?q=80&w=2070')"
        }}
      />
      
      {/* Texture papier japonais */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM4QjQ1MTMiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PHBhdGggZD0iTTM2IDE4YzMuMzEgMCA2IDIuNjkgNiA2cy0yLjY5IDYtNiA2LTYtMi42OS02LTYgMi42OS02IDYtNiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Caractère japonais sobre */}
        <div className="mb-8">
          <span className="text-8xl md:text-9xl font-light text-[#8B4513] opacity-80">桜</span>
        </div>
        
        {/* Titre principal épuré */}
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-light text-[#2B2B2B] mb-6 tracking-[0.2em] letter-spacing-wide">
          SAKURA
        </h1>
        
        {/* Trait délicat */}
        <div className="w-32 h-px bg-[#8B4513] mx-auto mb-8 opacity-40"></div>
        
        {/* Sous-titre minimaliste */}
        <p className="text-base md:text-lg text-[#5A5A5A] mb-12 tracking-[0.3em] uppercase font-light">
          Cuisine Japonaise Authentique
        </p>
        
        {/* Description sobre */}
        <p className="text-sm md:text-base text-[#5A5A5A] max-w-xl mx-auto mb-12 leading-relaxed font-light">
          L'essence de la tradition japonaise dans une atmosphère zen.<br/>
          Simplicité, fraîcheur et harmonie.
        </p>
        
        {/* Boutons minimalistes */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/reservation">
            <Button className="bg-[#8B4513] text-[#FAFAF8] hover:bg-[#6D3410] px-10 py-6 text-sm font-normal uppercase tracking-[0.2em] transition-colors">
              Réserver
            </Button>
          </Link>
          <Link href="/menu">
            <Button 
              variant="outline" 
              className="border-2 border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-[#FAFAF8] px-10 py-6 text-sm font-normal uppercase tracking-[0.2em] bg-transparent transition-colors"
            >
              Voir le Menu
            </Button>
          </Link>
        </div>
      </div>
      
      {/* Indicateur de scroll sobre */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-[#8B4513] opacity-40" />
      </div>
    </section>
  )
}
