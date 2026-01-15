"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HomeHighlights() {
  return (
    <div className="bg-white">
      {/* Philosophy Section */}
      <section className="zen-spacing">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-widest text-muted-foreground font-medium">
                  Notre Philosophie
                </p>
                <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
                  Le Moins c'est Plus
                </h2>
              </div>
              <div className="divider-sharp"></div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Chez Sakura, nous croyons en la beauté de la simplicité. Chaque plat est élaboré avec précision, 
                en utilisant les meilleurs ingrédients pour créer une expérience qui honore à la fois la tradition et l'innovation.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Notre approche minimaliste va au-delà de l'assiette—de notre espace de restauration serein à notre 
                menu soigneusement élaboré, nous nous concentrons sur ce qui compte vraiment : des saveurs exceptionnelles et des moments inoubliables.
              </p>
              <Link href="/about" className="inline-block mt-4">
                <Button 
                  variant="outline" 
                  className="group border-2 border-black hover:bg-black hover:text-white transition-all"
                >
                  Notre Histoire
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
            <div className="relative h-[600px] bg-gray-100">
              <img
                src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1974"
                alt="Restaurant interior"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Preview */}
      <section className="zen-spacing bg-black text-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-20">
            <p className="text-sm uppercase tracking-widest text-white/60 font-medium mb-4">
              Plats Signature
            </p>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
              Excellence Culinaire
            </h2>
            <div className="w-24 h-px bg-white/40 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                name: "Omakase",
                description: "Sélection du chef de sashimi et nigiri de saison",
                price: "125"
              },
              {
                name: "Wagyu Tataki",
                description: "Wagyu A5 saisi avec ponzu et micropousses",
                price: "48"
              },
              {
                name: "Morue Noire",
                description: "Morue noire marinée au miso avec légumes marinés",
                price: "42"
              }
            ].map((dish, index) => (
              <div 
                key={index} 
                className="card-minimal p-8 bg-white/5 border border-white/10"
              >
                <h3 className="text-2xl font-bold mb-3 tracking-tight">{dish.name}</h3>
                <p className="text-white/70 mb-6 leading-relaxed">{dish.description}</p>
                <div className="flex items-baseline">
                  <span className="text-3xl font-bold text-[#CD853F]">{dish.price}€</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/menu">
              <Button className="bg-white text-black hover:bg-gray-100 px-10 py-7 text-sm font-medium uppercase tracking-widest">
                Menu Complet
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Reservation CTA */}
      <section className="zen-spacing">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <div className="space-y-8">
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
              Réservez Votre Table
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Places limitées. Réservez votre expérience chez Sakura dès aujourd'hui.
            </p>
            <Link href="/reservation">
              <Button className="bg-black text-white hover:bg-gray-900 px-12 py-8 text-base font-medium uppercase tracking-widest">
                Faire une Réservation
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
