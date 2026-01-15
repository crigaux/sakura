import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { HomeHighlights } from "@/components/home-highlights"
import { Footer } from "@/components/footer"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sakura - Restaurant Asiatique Moderne",
  description: "Découvrez la cuisine asiatique contemporaine dans un cadre minimaliste. Réservez votre table chez Sakura pour un voyage culinaire inoubliable.",
  openGraph: {
    title: "Sakura - Restaurant Asiatique Moderne",
    description: "Cuisine asiatique contemporaine dans un cadre minimaliste",
    type: "website",
    locale: "fr_FR",
  },
}

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <HomeHighlights />
      <Footer />
    </main>
  )
}
