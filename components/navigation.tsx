"use client"

import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHomePage = pathname === "/"

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "/menu", label: "Menu" },
    { href: "/about", label: "À Propos" },
    { href: "/gallery", label: "Galerie" },
    { href: "/reservation", label: "Réserver" },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FAFAF8]/95 backdrop-blur-md border-b border-[#E8E8E8] transition-all duration-200">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <span className="text-2xl font-light tracking-[0.2em] text-[#8B4513] transition-colors hover:text-[#6D3410]">
              SAKURA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-12">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-light uppercase tracking-[0.2em] text-[#5A5A5A] hover:text-[#8B4513] transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <Link href="/reservation">
              <Button 
                className="bg-[#8B4513] text-[#FAFAF8] hover:bg-[#6D3410] font-normal uppercase tracking-[0.2em] text-xs px-8 py-6 transition-colors"
              >
                Réserver une Table
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-[#8B4513] transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-6 bg-[#FAFAF8] border-t border-[#E8E8E8]">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-4 text-sm font-light uppercase tracking-[0.2em] text-[#5A5A5A] hover:text-[#8B4513] transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-6">
              <Link href="/reservation" className="block" onClick={() => setIsMobileMenuOpen(false)}>
                <Button className="w-full bg-[#8B4513] text-[#FAFAF8] hover:bg-[#6D3410] font-normal uppercase tracking-[0.2em]">
                  Réserver une Table
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
