"use client"

import { useEffect } from "react"

export function Reservation() {
  useEffect(() => {
    // Auto-resize iframe based on content height
    const handleMessage = (event: MessageEvent) => {
      const iframe = document.getElementById('tablepost-widget') as HTMLIFrameElement
      if (!iframe) return

      if (event.data.type === 'resize') {
        iframe.style.height = event.data.height + 'px'
      }

      // Handle reservation success
      if (event.data.type === 'reservation_success') {
        console.log('Reservation created:', event.data.reservationId)
        // Scroll to top of page on successful reservation
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }

      // Handle errors
      if (event.data.type === 'reservation_error') {
        console.error('Reservation error:', event.data.error)
      }
    }

    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [])

  return (
    <section id="reservation" className="zen-spacing">
      <div className="container mx-auto max-w-4xl px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-muted-foreground font-medium mb-4">
            Book Your Experience
          </p>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
            Reservation
          </h2>
          <div className="w-24 h-px bg-black mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Limited seating available. Reserve your table for an unforgettable culinary journey.
          </p>
        </div>

        {/* TablePost Widget */}
        <div id="tablepost-widget-wrapper" className="relative">
          {/* Loader */}
          <div 
            id="tablepost-loader" 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
          >
            <div className="border-4 border-gray-200 border-t-black rounded-full w-10 h-10 animate-spin mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading reservation form...</p>
          </div>

          {/* Widget iframe */}
          <iframe
            id="tablepost-widget"
            src="https://tablepost-khaki.vercel.app/widget/reservation/sakura?theme=light&primary=DC143C&radius=0&shadow=md"
            width="100%"
            frameBorder="0"
            allow="clipboard-write"
            className="border-none min-h-[600px] opacity-0 transition-opacity duration-300"
            onLoad={(e) => {
              const iframe = e.currentTarget
              iframe.style.opacity = '1'
              const loader = document.getElementById('tablepost-loader')
              if (loader) loader.style.display = 'none'
            }}
          />
        </div>

        {/* Contact Info Below Widget */}
        <div className="mt-20 pt-16 border-t border-gray-200">
          <div className="grid md:grid-cols-2 gap-12 text-center md:text-left">
            {/* Contact Details */}
            <div className="space-y-8">
              <div>
                <h3 className="text-sm uppercase tracking-widest text-muted-foreground font-medium mb-2">Phone</h3>
                <a href="tel:+12125551234" className="text-lg text-foreground hover:text-primary transition-colors">
                  (212) 555-1234
                </a>
              </div>

              <div>
                <h3 className="text-sm uppercase tracking-widest text-muted-foreground font-medium mb-2">Email</h3>
                <a href="mailto:info@sakura.com" className="text-lg text-foreground hover:text-primary transition-colors">
                  info@sakura.com
                </a>
              </div>

              <div>
                <h3 className="text-sm uppercase tracking-widest text-muted-foreground font-medium mb-2">Address</h3>
                <p className="text-lg text-foreground">123 Zen Street</p>
                <p className="text-sm text-muted-foreground">New York, NY 10001</p>
              </div>
            </div>

            {/* Hours */}
            <div className="space-y-8">
              <div>
                <h3 className="text-sm uppercase tracking-widest text-muted-foreground font-medium mb-4">Hours</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-lg text-foreground font-medium">Tuesday - Saturday</p>
                    <p className="text-sm text-muted-foreground">5:00 PM - 10:00 PM</p>
                  </div>
                  <div>
                    <p className="text-lg text-foreground font-medium">Sunday</p>
                    <p className="text-sm text-muted-foreground">5:00 PM - 9:00 PM</p>
                  </div>
                  <div>
                    <p className="text-sm text-primary font-medium uppercase tracking-wider">Closed Monday</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
