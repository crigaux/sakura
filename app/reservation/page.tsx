import { Navigation } from "@/components/navigation"
import { Reservation } from "@/components/reservation"
import { Footer } from "@/components/footer"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Reservation - Sakura | Book Your Table",
  description: "Reserve your table at Sakura. Modern Asian restaurant in New York.",
  openGraph: {
    title: "Reservation - Sakura",
    description: "Reserve your table at our modern Asian restaurant in New York",
    type: "website",
    locale: "en_US",
  },
}

export default function ReservationPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <div className="pt-20">
        <Reservation />
      </div>
      <Footer />
    </main>
  )
}
