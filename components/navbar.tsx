"use client"

import { useState } from "react"
import { Menu, X, ShoppingBag, Phone } from "lucide-react"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const links = [
    { label: "Início", href: "#inicio" },
    { label: "Coleção", href: "#colecao" },
    { label: "Sobre", href: "#sobre" },
    { label: "Avaliações", href: "#avaliacoes" },
    { label: "Contato", href: "#contato" },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-2 group">
          <ShoppingBag className="w-5 h-5 text-primary" />
          <span className="font-serif text-xl font-bold text-primary leading-tight tracking-wide">
            Stylle&apos;S Modas
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-sans text-foreground/70 hover:text-primary transition-colors duration-200 tracking-wide"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="tel:+5518997958802"
          className="hidden md:flex items-center gap-2 bg-primary text-primary-foreground text-sm font-sans font-semibold px-4 py-2 rounded-full hover:opacity-90 transition-opacity"
        >
          <Phone className="w-4 h-4" />
          Fale Conosco
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-md text-foreground hover:text-primary transition-colors"
          aria-label="Menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-background border-t border-border px-4 pb-4 pt-2 flex flex-col gap-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm font-sans text-foreground/80 hover:text-primary py-1 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+5518997958802"
            className="mt-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground text-sm font-sans font-semibold px-4 py-2 rounded-full"
          >
            <Phone className="w-4 h-4" />
            (18) 99795-8802
          </a>
        </div>
      )}
    </header>
  )
}
